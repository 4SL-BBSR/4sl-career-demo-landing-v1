import { Container, Text, ThemeIcon, Title } from '@mantine/core';
import { IconQuote } from '@tabler/icons-react';
import { journey } from '../data/content';
import { SectionHeader, Hl } from './shared';

export default function Solution() {
  return (
    <section id="programme" className="section">
      <Container>
        <SectionHeader
          eyebrow="Introducing Career 360°"
          title={<>One Programme. 25 Practical Chapters. A Complete Career Learning <Hl>Journey</Hl>.</>}
          description="A practical learning programme developed by 4SL Academy, inspired by professional experience in recruitment, background verification, HR and corporate career challenges."
        />

        {/* Story */}
        <div className="mx-auto mb-16 grid max-w-4xl items-center gap-6 rounded-3xl bg-brand-50 p-6 md:grid-cols-[auto_1fr] md:p-10">
          <ThemeIcon size={64} radius="xl" color="brand.8">
            <IconQuote size={32} />
          </ThemeIcon>
          <div>
            <Title order={3} className="text-xl text-brand-950 md:text-xl">
              Learn through a <Hl>story</Hl> you’ll relate to
            </Title>
            <Text mt="sm" className="text-slate-700">
              Follow <b>Rahul Kumar</b>, a young job seeker, and his mentor <b>Mr. Arjun Verma</b>. Through practical
              examples, checklists, activities and action plans, you’ll move with Rahul from career confusion to
              professional development.
            </Text>
          </div>
        </div>

        {/* Journey */}
        <Text ta="center" tt="uppercase" fw={500} fz="xs" className="mb-2 tracking-[0.18em] text-brand-600">
          The Career 360° Journey
        </Text>
        <Title order={3} ta="center" className="mb-8 text-xl text-brand-950 md:text-[1.5rem]">
          Not just your first job — your whole <Hl>career</Hl>
        </Title>

        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-[12%] right-[12%] top-8 hidden h-0.5 bg-gradient-to-r from-brand-200 via-brand-500 to-brand-800 lg:block" />
          {journey.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="relative text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-800 text-white shadow-lg ring-8 ring-white">
                <Icon size={30} />
              </div>
              <Text fz="xs" fw={500} className="text-brand-500">
                STEP {i + 1}
              </Text>
              <Title order={4} className="text-xl text-brand-950">
                {title}
              </Title>
              <Text mt={6} size="sm" className="text-slate-600">
                {text}
              </Text>
            </div>
          ))}
        </div>

        <Text ta="center" mt={40} size="md" className="mx-auto max-w-2xl text-slate-600">
          It’s about developing skills, professional credibility, confidence and a long-term career roadmap.
        </Text>
      </Container>
    </section>
  );
}
