import { useState } from 'react';
import { Container, SegmentedControl, Text, Title } from '@mantine/core';
import { curriculum, languages } from '../data/content';
import { PayButton, SectionHeader, Hl } from './shared';

// Pre-compute running chapter numbers (01–25) across the stages.
let counter = 0;
const stages = curriculum.map((s) => ({
  ...s,
  chapters: s.chapters.map((title) => ({ no: String(++counter).padStart(2, '0'), title })),
}));

export default function Curriculum() {
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? stages : stages.filter((s) => s.stage === active);

  return (
    <section id="curriculum" className="section">
      <Container>
        <SectionHeader
          eyebrow="What You Will Learn"
          title={<>25 Chapters, Organised Into 4 Clear <Hl>Stages</Hl></>}
          description="Practical chapters that take you from job-ready basics to leadership — so you always know what to learn next."
        />

        <div className="mb-10 flex justify-center overflow-x-auto">
          <SegmentedControl
            value={active}
            onChange={setActive}
            radius="xl"
            size="md"
            color="brand.8"
            data={['All', ...stages.map((s) => s.stage)]}
          />
        </div>

        <div className="space-y-10">
          {visible.map((s) => {
            const idx = stages.findIndex((x) => x.stage === s.stage) + 1;
            return (
              <div key={s.stage}>
                <div className="mb-4 flex items-baseline gap-3">
                  <span className="rounded-full bg-brand-800 px-3 py-1 text-xs font-semibold text-white">Stage {idx}</span>
                  <Title order={3} className="text-xl text-brand-950">
                    {s.stage}
                  </Title>
                  <Text size="sm" className="text-slate-500">
                    — {s.subtitle} · {s.chapters.length} chapters
                  </Text>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {s.chapters.map((c) => (
                    <div
                      key={c.no}
                      className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3.5 transition hover:border-brand-300 hover:bg-brand-50"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-sm font-semibold text-brand-800">
                        {c.no}
                      </span>
                      <Text fw={500} className="text-slate-800">
                        {c.title}
                      </Text>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Languages */}
        <div className="mt-12 rounded-3xl border border-brand-100 bg-brand-50 p-6 md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_1.2fr]">
            <div>
              <Text tt="uppercase" fw={500} fz="xs" className="tracking-[0.16em] text-brand-600">
                Learn in Four Languages
              </Text>
              <Title order={3} mt={8} className="text-xl text-slate-900 md:text-[1.5rem]">
                Your Language. Your Learning. Your <Hl>Career</Hl>.
              </Title>
              <Text mt="sm" className="text-slate-600">
                Recorded learning planned in Hindi, English, Bengali and Gujarati. Learn at your own pace, revisit
                important topics and revise whenever needed.
              </Text>
              <div className="mt-6">
                <PayButton size="md" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {languages.map((l) => (
                <div key={l.name} className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                  <div className="text-xl font-semibold text-brand-800">{l.native}</div>
                  <div className="mt-1 text-sm text-slate-500">{l.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
