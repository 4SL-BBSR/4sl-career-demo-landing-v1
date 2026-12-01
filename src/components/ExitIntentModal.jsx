import { useEffect, useRef, useState } from 'react';
import { Button, Chip, Group, Modal, Text, Textarea, TextInput, Title } from '@mantine/core';
import { IconCircleCheckFilled, IconPhone, IconUser } from '@tabler/icons-react';
import { EXIT_INTENT_DELAY_MS, EXIT_NOTE_ENDPOINT } from '../config';
import { usePayment } from './PaymentProvider';
import { allowLeave, isLeaveAllowed } from '../lib/leaveGuard';
import { toMobileDigits } from '../lib/mobile';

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

async function sendNote(payload) {
  if (!EXIT_NOTE_ENDPOINT) {
    console.info('[Career 360°] Exit note (no EXIT_NOTE_ENDPOINT configured, not sent):', payload);
    return;
  }
  try {
    await fetch(EXIT_NOTE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true, // lets the request finish even if the visitor leaves right after
    });
  } catch (e) {
    console.error('Could not send exit note:', e);
  }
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
  const [form, setForm] = useState({ name: '', mobile: '', note: '' });
  const [reasons, setReasons] = useState([]);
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
  };
  const hasNote = form.note.trim() || reasons.length || form.mobile.trim();

  const finish = async (action) => {
    if (hasNote) {
      await sendNote({
        name: form.name.trim(),
        mobile: form.mobile.trim(),
        reasons,
        note: form.note.trim(),
        action, // 'stay' | 'leave_for_later'
        page: window.location.href,
        created_at: new Date().toISOString(),
      });
    }
    if (action === 'leave_for_later') allowLeave(); // they chose to leave — don't ask again on close
    if (action === 'leave_for_later' && hasNote) {
      setDone(true);
      setTimeout(() => setOpened(false), 1600);
    } else {
      setOpened(false);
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
              placeholder="Your name"
              leftSection={<IconUser size={15} />}
              value={form.name}
              onChange={set('name')}
              autoComplete="name"
            />
            <TextInput
              placeholder="Mobile (for a callback)"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              leftSection={<IconPhone size={15} />}
              value={form.mobile}
              onChange={set('mobile')}
              autoComplete="tel-national"
            />
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row-reverse">
            <Button fullWidth color="brand.8" onClick={() => finish('stay')}>
              Stay &amp; Continue
            </Button>
            <Button fullWidth variant="default" onClick={() => finish('leave_for_later')}>
              Leave for Later
            </Button>
          </div>
        </>
      )}
    </Modal>
  );
}
