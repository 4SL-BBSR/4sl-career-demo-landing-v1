import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Chip, Group, Modal, Select, Text, Textarea, TextInput, Title } from '@mantine/core';
import { IconAlertCircle, IconCircleCheckFilled, IconMail, IconMapPin, IconPhone, IconUser } from '@tabler/icons-react';
import { EXIT_INTENT_DELAY_MS } from '../config';
import { usePayment } from './PaymentProvider';
import { allowLeave, isLeaveAllowed } from '../lib/leaveGuard';
import { toMobileDigits } from '../lib/mobile';
import { sendEnquiry } from '../lib/enquiry';
import { INDIAN_STATES } from '../data/states';
import { CONTENT_NAME, track } from '../lib/pixel';

const SHOWN_KEY = 'c360_exit_popup_shown';
const REASONS = ['Need more details', 'Price / payment', 'Will join later', 'Talk to a counsellor', 'Language query'];

const wasShown = () => {
  try {
    return sessionStorage.getItem(SHOWN_KEY) === '1';
  } catch {
    return false;
  }
};
const markShown = () => {
  try {
    sessionStorage.setItem(SHOWN_KEY, '1');
  } catch {
    /* storage unavailable */
  }
};

const EMPTY_FORM = { name: '', mobile: '', email: '', state: '', note: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Field errors for a lead. Name, a 10-digit mobile and a valid email are required. */
function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name';
  if (!/^[6-9]\d{9}$/.test(form.mobile)) errors.mobile = 'Enter a valid 10-digit mobile number';
  if (!form.email.trim()) errors.email = 'Please enter your email';
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Enter a valid email address';
  return errors;
}

/**
 * "Leaving already?" popup.
 * Browsers don't allow custom popups when a tab is actually closing, so this uses exit intent:
 *  - desktop: the mouse leaves through the top of the window (towards the tab bar / close button)
 *  - touch devices: a fast scroll back up after reading part of the page
 * Shown at most once per browser session, never while the checkout form is open.
 */
export default function ExitIntentModal() {
  const { isCheckoutOpen } = usePayment();
  const [opened, setOpened] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [reasons, setReasons] = useState([]);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const checkoutOpenRef = useRef(isCheckoutOpen);
  checkoutOpenRef.current = isCheckoutOpen;

  useEffect(() => {
    if (wasShown()) return undefined;
    let armed = false;
    const armTimer = setTimeout(() => {
      armed = true;
    }, EXIT_INTENT_DELAY_MS);

    const trigger = () => {
      if (!armed || checkoutOpenRef.current || wasShown()) return;
      markShown();
      setOpened(true);
      cleanup();
    };

    // Desktop: pointer leaves the viewport through the top edge.
    const onMouseOut = (e) => {
      if (!e.relatedTarget && e.clientY <= 0) trigger();
    };

    // Touch: quick upward scroll (≥ 250px within ~350ms) after scrolling past the hero.
    let lastY = window.scrollY;
    let lastT = performance.now();
    let maxY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const now = performance.now();
      maxY = Math.max(maxY, y);
      const dy = lastY - y;
      const dt = now - lastT;
      if (maxY > 900 && dy > 250 && dt < 350) trigger();
      if (dt > 350) {
        lastY = y;
        lastT = now;
      }
    };

    const isTouch = window.matchMedia('(hover: none)').matches;
    if (isTouch) window.addEventListener('scroll', onScroll, { passive: true });
    else document.addEventListener('mouseout', onMouseOut);

    function cleanup() {
      clearTimeout(armTimer);
      document.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('scroll', onScroll);
    }
    return cleanup;
  }, []);

  // Tab close / reload / leaving: show the browser's native "Leave site?" confirmation.
  // Browsers don't allow custom text there, so if the visitor clicks "Cancel" (stays),
  // the quick-note popup opens right after. (If they leave, the page unloads and the timer never runs.)
  useEffect(() => {
    const onBeforeUnload = (e) => {
      if (isLeaveAllowed()) return undefined;
      e.preventDefault();
      e.returnValue = ''; // required by Chrome/Edge to show the prompt
      setTimeout(() => {
        if (!checkoutOpenRef.current) {
          markShown();
          setOpened(true);
        }
      }, 400);
      return '';
    };

    // Clicking a real link (policy pages, company site) shouldn't trigger the prompt.
    const onLinkClick = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('#') && a.target !== '_blank') allowLeave();
    };

    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('click', onLinkClick, true);
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('click', onLinkClick, true);
    };
  }, []);

  // Read the value right away: React clears e.currentTarget before the state updater runs.
  const set = (key) => (e) => {
    const raw = e.currentTarget.value;
    const value = key === 'mobile' ? toMobileDigits(raw) : raw; // digits only, max 10
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  // Anything typed or picked? If not, the buttons just close the popup without saving a lead.
  const touched =
    reasons.length > 0 || Object.values(form).some((v) => String(v).trim() !== '');

  const finish = async (action) => {
    if (action === 'leave_for_later') allowLeave(); // they chose to leave — don't ask again on close
    if (!touched) {
      setOpened(false);
      return;
    }

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSending(true);
    setSendError('');
    try {
      // remark: selected chips + free-text note, e.g. "Price / payment, Will join later — Need EMI"
      const remark = [reasons.join(', '), form.note.trim()].filter(Boolean).join(' — ');
      await sendEnquiry({ ...form, remark });
      track('Lead', { content_name: CONTENT_NAME, content_category: 'exit-popup enquiry' });
      setDone(true);
      setTimeout(() => setOpened(false), 1600);
    } catch (e) {
      setSendError(e.message || 'Could not save your details. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={() => setOpened(false)}
      centered
      radius="lg"
      size="md"
      withCloseButton
      overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
      title={null}
    >
      {done ? (
        <div className="py-6 text-center">
          <IconCircleCheckFilled size={44} className="mx-auto text-brand-800" />
          <Title order={3} mt="sm" className="text-xl text-slate-900">Thanks — we got your note!</Title>
          <Text size="sm" mt={4} className="text-slate-500">Our team will get back to you. See you soon.</Text>
        </div>
      ) : (
        <>
          <div className="-mt-2 mb-4 text-center">
            <div className="text-3xl" aria-hidden="true">👋</div>
            <Title order={3} mt={6} className="text-xl text-slate-900">
              Hey, are you leaving us already?
            </Title>
            <Text size="sm" mt={6} className="text-slate-500">
              Fill in a quick note for us. Tell us what’s holding you back and our team will help you decide.
            </Text>
          </div>

          <Text size="xs" fw={500} mb={6} className="text-slate-600">What’s on your mind?</Text>
          <Chip.Group multiple value={reasons} onChange={setReasons}>
            <Group gap={6}>
              {REASONS.map((r) => (
                <Chip key={r} value={r} size="xs" variant="outline" color="brand.8" radius="xl">
                  {r}
                </Chip>
              ))}
            </Group>
          </Chip.Group>

          <Textarea
            mt="sm"
            placeholder="Your question or note (optional)"
            autosize
            minRows={2}
            maxRows={4}
            value={form.note}
            onChange={set('note')}
          />
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <TextInput
              placeholder="Your name *"
              aria-label="Your name"
              leftSection={<IconUser size={15} />}
              value={form.name}
              onChange={set('name')}
              error={errors.name}
              disabled={sending}
              autoComplete="name"
            />
            <TextInput
              placeholder="Mobile (for a callback) *"
              aria-label="Mobile number"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              leftSection={<IconPhone size={15} />}
              value={form.mobile}
              onChange={set('mobile')}
              error={errors.mobile}
              disabled={sending}
              autoComplete="tel-national"
            />
            <TextInput
              placeholder="Email *"
              aria-label="Email address"
              type="email"
              leftSection={<IconMail size={15} />}
              value={form.email}
              onChange={set('email')}
              error={errors.email}
              disabled={sending}
              autoComplete="email"
            />
            <Select
              placeholder="State (optional)"
              aria-label="State"
              data={INDIAN_STATES}
              searchable
              clearable
              leftSection={<IconMapPin size={15} />}
              value={form.state || null}
              onChange={(v) => setForm((f) => ({ ...f, state: v || '' }))}
              disabled={sending}
              nothingFoundMessage="No match"
              comboboxProps={{ withinPortal: true, zIndex: 400 }}
            />
          </div>

          {sendError && (
            <Alert mt="sm" color="red" variant="light" radius="md" icon={<IconAlertCircle size={18} />}>
              {sendError}
            </Alert>
          )}

          <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
            <Button fullWidth color="brand.8" loading={sending} onClick={() => finish('stay')}>
              Stay &amp; Continue
            </Button>
            <Button fullWidth variant="default" disabled={sending} onClick={() => finish('leave_for_later')}>
              Leave for Later
            </Button>
          </div>
          <Text size="xs" ta="center" mt={8} className="text-slate-400">
            Leave the fields empty to just close. Name, mobile and email are needed to save a note.
          </Text>
        </>
      )}
    </Modal>
  );
}
