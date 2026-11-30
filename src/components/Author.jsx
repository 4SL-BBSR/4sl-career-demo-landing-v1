import { Container, Text, Title } from '@mantine/core';
import { IconBriefcase, IconShieldCheck, IconUserSearch } from '@tabler/icons-react';
import { AUTHOR_PHOTO } from '../config';
import { Hl } from './shared';

const EXPERTISE = [
  { icon: IconShieldCheck, label: 'Background verification' },
  { icon: IconUserSearch, label: 'Candidate evaluation' },
  { icon: IconBriefcase, label: 'HR & recruitment processes' },
];

export default function Author() {
  return (
    <section className="section bg-slate-50">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-[280px]">
            <div className="absolute -inset-3 rotate-3 rounded-3xl bg-brand-100" />
            <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl">
              <img
                src={AUTHOR_PHOTO}
                alt="Manish Khan, founder of 4SL Background Check Pvt. Ltd."
                className="block aspect-square w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white/90 px-4 py-2.5 backdrop-blur">
                <div className="text-sm font-semibold text-slate-900">Manish Khan</div>
                <div className="text-xs text-slate-500">Founder, 4SL · Author, Career 360°</div>
              </div>
            </div>
          </div>

          <div>
            <Text tt="uppercase" fw={500} fz="xs" className="tracking-[0.18em] text-brand-600">
              Learn From Industry Experience
            </Text>
            <Title order={2} mt={8} className="text-[1.5rem] leading-snug text-brand-950 md:text-[1.875rem]">
              Practical Insights. <Hl>Real-World</Hl> Perspective.
            </Title>
            <Text mt="md" size="md" className="text-slate-700">
              Career 360° is authored by <b>Manish Khan</b>, founder of 4SL Background Check Pvt. Ltd., drawing on
              extensive experience in background verification and HR-related processes.
            </Text>
            <Text mt="sm" className="text-slate-600">
              The programme helps you see how employers evaluate candidates — so you can build professional credibility
              and prepare with confidence.
            </Text>

            <div className="mt-6 flex flex-wrap gap-3">
              {EXPERTISE.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-medium text-brand-800"
                >
                  <Icon size={16} /> {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
