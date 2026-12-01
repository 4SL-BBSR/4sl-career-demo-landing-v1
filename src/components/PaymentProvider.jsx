import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Alert, Button, Modal, Stack, Text, TextInput } from '@mantine/core';
import { IconAlertCircle, IconLock, IconMail, IconPhone, IconUser } from '@tabler/icons-react';
import { PRICE, PRICE_NOTE, PRICE_VALUE } from '../config';
import { fetchProgram, startPurchase } from '../lib/payment';
import { allowLeave } from '../lib/leaveGuard';
import { toMobileDigits } from '../lib/mobile';
import { featureLabels, formatPrice, validityLabel } from '../lib/program';
import ErrorBoundary from './ErrorBoundary';
import { CONTENT_NAME, track } from '../lib/pixel';

const PaymentContext = createContext({ openCheckout: () => {}, isCheckoutOpen: false, program: null });
export const usePayment = () => useContext(PaymentContext);

/**
 * Programme details from the API (code 4SL_CAREER_360): name, price, validity and features.
 * Until the API answers (or if it fails), the price falls back to PRICE in config.js.
 */
export function useProgram() {
  const { program } = usePayment();
  return programDetails(program);
}

function programDetails(program) {
  return {
    loaded: Boolean(program),
    name: program?.name || 'Career 360° Programme',
    price: (program && formatPrice(program.price, program.currency)) || PRICE,
    validity: validityLabel(program?.validity_days),
    features: featureLabels(program),
  };
}

const EMPTY = { name: '', email: '', mobile: '' };

export default function PaymentProvider({ children }) {
  const [opened, setOpened] = useState(false);
  const [program, setProgram] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProgram()
      .then((p) => {
        if (import.meta.env.DEV) console.debug('[Career 360°] programme from API:', JSON.stringify(p));
        setProgram(p);
      })
      .catch((e) => console.error('Could not load programme:', e));
  }, []);

  const details = programDetails(program);

  // Meta Pixel: amount for checkout events (API price, falls back to the configured ₹999).
  const programRef = useRef(program);
  programRef.current = program;
  const checkoutTracked = useRef(false);
  const pixelValue = () => ({
    value: Number(programRef.current?.price ?? PRICE_VALUE),
    currency: programRef.current?.currency || 'INR',
    content_name: CONTENT_NAME,
    content_type: 'product',
  });

  const openCheckout = useCallback(() => {
    setError('');
    setOpened(true);
    if (!checkoutTracked.current) {
      checkoutTracked.current = true; // once per page load, so reopening the form doesn't double count
      track('InitiateCheckout', pixelValue());
    }
  }, []);

  const close = () => {
    if (!loading) setOpened(false);
  };

  // Read the value right away: React clears e.currentTarget before the state updater runs.
  const set = (key) => (e) => {
    const raw = e.currentTarget.value;
    const value = key === 'mobile' ? toMobileDigits(raw) : raw; // digits only, max 10
    setForm((f) => ({ ...f, [key]: value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!/^[6-9]\d{9}$/.test(form.mobile.trim())) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      let programId = program?.program_id;
      if (!programId) {
        const p = await fetchProgram();
        setProgram(p);
        programId = p?.program_id;
      }
      const url = await startPurchase({ programId, ...form });
      allowLeave(); // no "Leave site?" prompt when going to the payment page
      track('AddPaymentInfo', pixelValue());
      // Short pause so the pixel request can leave before the browser navigates away.
      await new Promise((r) => setTimeout(r, 300));
      window.location.href = url;
    } catch (err) {
      setError(err.message || 'Unable to start payment. Please try again.');
      setLoading(false);
    }
  };

  return (
    <PaymentContext.Provider value={{ openCheckout, isCheckoutOpen: opened, program }}>
      {children}

      <ErrorBoundary name="Checkout form" resetKey={opened}>
      <Modal
        opened={opened}
        onClose={close}
        centered
        radius="lg"
        size="md"
        title={<Text fw={600} size="lg">Complete your registration</Text>}
        closeOnClickOutside={!loading}
        closeOnEscape={!loading}
      >
        <div className="mb-5 flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3">
          <div>
            <Text size="sm" fw={500} className="text-slate-800">{details.name}</Text>
            <Text size="xs" className="text-slate-500">
              {PRICE_NOTE}
              {details.validity ? ` · ${details.validity}` : ''}
            </Text>
          </div>
          <Text fw={600} size="xl" className="text-brand-800">{details.price}</Text>
        </div>

        <form onSubmit={submit}>
          <Stack gap="sm">
            <TextInput
              label="Full name"
              placeholder="Enter your full name"
              leftSection={<IconUser size={16} />}
              value={form.name}
              onChange={set('name')}
              required
              disabled={loading}
              autoComplete="name"
              data-autofocus /* focused when the form opens (instead of the close button) */
            />
            <TextInput
              label="Email address"
              placeholder="Enter your email address"
              type="email"
              leftSection={<IconMail size={16} />}
              value={form.email}
              onChange={set('email')}
              required
              disabled={loading}
              autoComplete="email"
            />
            <TextInput
              label="Mobile number"
              placeholder="10-digit mobile number"
              type="tel"
              inputMode="numeric"
              pattern="[0-9]*"
              leftSection={<IconPhone size={16} />}
              value={form.mobile}
              onChange={set('mobile')}
              required
              disabled={loading}
              autoComplete="tel-national"
            />

            {error && (
              <Alert color="red" variant="light" radius="md" icon={<IconAlertCircle size={18} />}>
                {error}
              </Alert>
            )}

            <Button type="submit" size="md" mt="xs" color="brand.8" loading={loading} fullWidth>
              Continue to payment
            </Button>
            <Text size="xs" ta="center" className="flex items-center justify-center gap-1 text-slate-500">
              <IconLock size={13} /> You’ll be redirected to the secure payment page
            </Text>
          </Stack>
        </form>
      </Modal>
      </ErrorBoundary>
    </PaymentContext.Provider>
  );
}
