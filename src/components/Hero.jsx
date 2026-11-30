import { useRef } from 'react';
import { Button, Container, Text, Title } from '@mantine/core';
import { IconPlayerPlayFilled, IconShieldLock, IconCircleCheckFilled } from '@tabler/icons-react';
import { PRICE, PRICE_NOTE } from '../config';
import { highlights } from '../data/content';
import { PayButton } from './shared';
import InlineVideo from './InlineVideo';

const TAGLINE = ['Plan', 'Learn', 'Verify', 'Grow'];

/**
 * Hero section.
 *  - v1 (default): clean white background
 *  - v2 (`dark`):   brand navy gradient background
 */
export default function Hero({ dark = false }) {
  const videoRef = useRef(null);
  const videoWrapRef = useRef(null);

  const t = dark
    ? {
        section: 'hero-dark text-white',
        pattern: 'grid-pattern-light inset-0 opacity-60',
        badge: 'border-white/20 bg-white/10 text-white',
        dot: 'bg-amber-400',
        h1: 'text-white',
        accent: 'text-brand-200',
        sub: 'text-brand-100',
        chip: 'border-white/20 bg-white/10 text-white',
        arrow: 'text-brand-300',
        body: 'text-brand-100',
        trust: 'text-brand-100',
        icon: 'text-brand-200',
        video: 'ring-1 ring-white/20 shadow-2xl shadow-black/30',
        tile: 'bg-white/10 ring-1 ring-white/15',
        tileValue: 'text-white',
        tileLabel: 'text-brand-100',
      }
    : {
        section: 'hero-bg border-b border-slate-100',
        pattern: 'dot-pattern inset-y-0 right-0 hidden w-1/2 opacity-70 lg:block',
        badge: 'border-brand-100 bg-brand-50 text-brand-800',
        dot: 'bg-brand-800',
        h1: 'text-slate-900',
        accent: 'text-brand-800',
        sub: 'text-slate-700',
        chip: 'border-slate-200 bg-white text-brand-800',
        arrow: 'text-slate-400',
        body: 'text-slate-600',
        trust: 'text-slate-500',
        icon: 'text-brand-700',
        video: 'border border-slate-200 shadow-xl shadow-brand-900/10',
        tile: 'border border-slate-200 bg-white',
        tileValue: 'text-brand-800',
        tileLabel: 'text-slate-500',
      };

  const watch = () => {
    videoWrapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    videoRef.current?.play();
  };

  return (
    <section id="top" className={`relative overflow-hidden ${t.section}`}>
      <div className={`pointer-events-none absolute ${t.pattern}`} />
      <Container className="relative py-12 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          {/* Left — the promise */}
          <div>
            <span className={`mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium ${t.badge}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} />
              Career Development Programme by 4SL Academy
            </span>

            <Title order={1} className={`text-[1.75rem] font-semibold leading-[1.2] tracking-tight sm:text-[2.25rem] lg:text-[2.5rem] ${t.h1}`}>
              Don’t Just Search for a Job.{' '}
              <span className={t.accent}>Prepare for Your Entire Career.</span>
            </Title>

            <Text mt="md" fw={500} className={`text-base md:text-lg ${t.sub}`}>
              Career 360° — From Village Boy to CEO
            </Text>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-medium">
              {TAGLINE.map((tag, i) => (
                <span key={tag} className="flex items-center gap-2">
                  <span className={`rounded-full border px-3 py-0.5 ${t.chip}`}>{tag}</span>
                  {i < TAGLINE.length - 1 && <span className={t.arrow}>→</span>}
                </span>
              ))}
            </div>

            <Text mt="md" size="md" className={`max-w-xl ${t.body}`}>
              A practical career roadmap for students, freshers, job seekers and working professionals who want
              to prepare for real-world career challenges.
            </Text>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PayButton size="lg" inverted={dark} />
              <Button
                size="lg"
                variant={dark ? 'subtle' : 'default'}
                color={dark ? 'gray.0' : undefined}
                leftSection={<IconPlayerPlayFilled size={14} className={dark ? 'text-white' : 'text-brand-800'} />}
                onClick={watch}
                className={`font-medium ${dark ? 'text-white hover:bg-white/10' : 'text-slate-800'}`}
              >
                Watch the video
              </Button>
            </div>

            <div className={`mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] ${t.trust}`}>
              <span className="flex items-center gap-1.5">
                <IconShieldLock size={15} className={t.icon} /> Secure checkout
              </span>
              <span className="flex items-center gap-1.5">
                <IconCircleCheckFilled size={15} className={t.icon} /> {PRICE} ({PRICE_NOTE})
              </span>
            </div>
          </div>

          {/* Right — programme video + key facts */}
          <div id="video" ref={videoWrapRef} className="scroll-mt-24">
            <InlineVideo ref={videoRef} className={t.video} />

            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
              {highlights.map((h) => (
                <div key={h.label} className={`rounded-2xl px-2 py-3 text-center ${t.tile}`}>
                  <div className={`text-lg font-semibold sm:text-xl ${t.tileValue}`}>{h.value}</div>
                  <div className={`mt-0.5 text-[11px] leading-snug sm:text-xs ${t.tileLabel}`}>{h.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
