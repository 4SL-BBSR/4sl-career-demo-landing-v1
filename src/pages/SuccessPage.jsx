import { useEffect, useMemo, useState } from 'react';
import { Button, Container, Text, Title } from '@mantine/core';
import {
  IconCircleCheckFilled,
  IconAlertTriangleFilled,
  IconLogin2,
  IconHome,
  IconCopy,
  IconCheck,
  IconPlayerPlay,
  IconBook2,
  IconUsersGroup,
  IconCertificate,
  IconMail,
  IconPhone,
} from '@tabler/icons-react';
import { ACCESS_URL_HOSTS, LINKS, PRICE_VALUE, SUPPORT } from '../config';
import { CONTENT_NAME, track } from '../lib/pixel';
import PageLayout from './PageLayout';

const PAID_STATUSES = ['paid', 'success', 'successful', 'completed', 'captured'];

/** Accept the auto-login link only if it is https and points to an allowed host (blocks tampered links). */
function safeAccessUrl(raw) {
  if (!raw) return null;
  try {
    const u = new URL(raw);
    const okHost = ACCESS_URL_HOSTS.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`));
    return u.protocol === 'https:' && okHost ? u.toString() : null;
  } catch {
    return null;
  }
}

const NEXT_STEPS = [
  {
    icon: IconLogin2,
    title: 'Log in to your customer panel',
    text: 'Use the button above. It signs you in automatically, so you don’t need a password this time.',
  },
  {
    icon: IconPlayerPlay,
    title: 'Start Chapter 1',
    text: 'Begin with the Career 360° Blueprint and watch the recorded lessons at your own pace, in your preferred language.',
  },
  {
    icon: IconBook2,
    title: 'Read the e-book',
    text: 'Open your digital copy of “From Village Boy to CEO” for reading and revision alongside the chapters.',
  },
  {
    icon: IconUsersGroup,
    title: 'Join live classes',
    text: 'Check the published schedule for expert-led live classes and doubt-clearance sessions.',
  },
  {
    icon: IconCertificate,
    title: 'Earn your certificate',
    text: 'Complete the programme requirements to receive your course completion certificate.',
  },
];

export default function SuccessPage() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const purchaseId = params.get('purchase_id') || '';
  const status = (params.get('status') || '').toLowerCase();
  const accessUrl = safeAccessUrl(params.get('access_url'));
  const paid = PAID_STATUSES.includes(status);
  const [copied, setCopied] = useState(false);

  // Meta Pixel Purchase — once per purchase (a page refresh won't count it again).
  // eventID = purchase_id lets Meta de-duplicate it with the same event sent via Conversions API.
  useEffect(() => {
    if (!paid) return;
    const key = `c360_purchase_tracked_${purchaseId || 'unknown'}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      /* storage unavailable — still track */
    }
    track(
      'Purchase',
      { value: PRICE_VALUE, currency: 'INR', content_name: CONTENT_NAME, content_type: 'product', content_ids: purchaseId ? [purchaseId] : undefined },
      purchaseId ? { eventID: purchaseId } : undefined,
    );
  }, [paid, purchaseId]);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(purchaseId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <PageLayout title={paid ? 'Thank You' : 'Payment Status'}>
      <Container className="py-10 md:py-16">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-brand-900/10 ring-1 ring-slate-200">
          {/* Status header */}
          <div
            className={`px-6 py-10 text-center text-white md:px-12 md:py-12 ${
              paid ? 'bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700' : 'bg-gradient-to-br from-slate-800 to-slate-700'
            }`}
          >
            <span
              className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ring-8 ${
                paid ? 'bg-emerald-400/15 ring-emerald-400/10' : 'bg-amber-400/15 ring-amber-400/10'
              }`}
            >
              {paid ? (
                <IconCircleCheckFilled size={48} className="text-emerald-400" />
              ) : (
                <IconAlertTriangleFilled size={44} className="text-amber-400" />
              )}
            </span>
            <Title order={1} mt="lg" className="text-[1.75rem] font-semibold text-white md:text-[2.25rem]">
              {paid ? 'Thank You for Your Purchase!' : 'Payment Not Confirmed'}
            </Title>
            <Text mt="sm" className="mx-auto max-w-xl text-brand-100">
              {paid
                ? 'Your payment was successful and you’re now enrolled in Career 360°. You can log in to your customer panel and start learning right away.'
                : 'We could not confirm your payment status. Please check your payment details or try again. If your payment was deducted, please allow some time for the payment status to update.'}
            </Text>

            {purchaseId && (
              <button
                type="button"
                onClick={copyId}
                className="mx-auto mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs text-white backdrop-blur hover:bg-white/15"
                title="Copy purchase ID"
              >
                <span className="text-brand-200">Purchase ID</span>
                <span className="font-mono font-medium">{purchaseId}</span>
                {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="px-6 py-8 md:px-12">
            {paid ? (
              <>
                <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row">
                  {accessUrl ? (
                    <Button
                      component="a"
                      href={accessUrl}
                      size="lg"
                      color="brand.8"
                      leftSection={<IconLogin2 size={18} />}
                      className="font-medium"
                    >
                      Login to Customer Panel
                    </Button>
                  ) : null}
                  <Button component="a" href={LINKS.home} size="lg" variant="default" leftSection={<IconHome size={18} />} className="font-medium">
                    Home
                  </Button>
                </div>
                {!accessUrl && (
                  <Text size="sm" ta="center" mt="md" className="text-slate-500">
                    Your login link isn’t included in this page’s address. Please contact support with your purchase ID and
                    we’ll help you access your programme.
                  </Text>
                )}

                {/* What's next */}
                <div className="mt-10">
                  <Title order={2} ta="center" className="text-xl font-semibold text-slate-900 md:text-2xl">
                    What’s <span className="text-brand-800">Next</span>?
                  </Title>
                  <Text ta="center" mt={6} size="sm" className="text-slate-500">
                    Five simple steps to get the most out of Career 360°.
                  </Text>
                  <ol className="m-0 mt-6 list-none space-y-3 p-0">
                    {NEXT_STEPS.map(({ icon: Icon, title, text }, i) => (
                      <li key={title} className="flex items-start gap-4 rounded-2xl border border-slate-200 p-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-800">
                          <Icon size={20} />
                        </span>
                        <div>
                          <Text fw={600} className="text-slate-900">
                            <span className="mr-1.5 text-brand-800">{i + 1}.</span>
                            {title}
                          </Text>
                          <Text size="sm" mt={2} className="text-slate-600">{text}</Text>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row">
                <Button component="a" href={`${LINKS.home}#pricing`} size="lg" color="brand.8" className="font-medium">
                  Try again
                </Button>
                <Button component="a" href={LINKS.home} size="lg" variant="default" leftSection={<IconHome size={18} />} className="font-medium">
                  Home
                </Button>
              </div>
            )}

            {/* Support */}
            <div className="mt-8 rounded-2xl bg-slate-50 p-5 text-center">
              <Text size="sm" fw={500} className="text-slate-700">Need help? Contact support{purchaseId ? ' with your purchase ID' : ''}.</Text>
              <div className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm">
                <a href={`mailto:${SUPPORT.email}`} className="inline-flex items-center gap-1.5 text-brand-800">
                  <IconMail size={15} /> {SUPPORT.email}
                </a>
                <a href={`tel:${SUPPORT.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 text-brand-800">
                  <IconPhone size={15} /> {SUPPORT.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </PageLayout>
  );
}
