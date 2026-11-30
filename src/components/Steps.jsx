import { Container, Text, Title } from '@mantine/core';
import { steps } from '../data/content';
import { SectionHeader, Hl } from './shared';

export default function Steps() {
  return (
    <section className="section bg-slate-50">
      <Container>
        <SectionHeader
          eyebrow="Simple Process"
          title={<>How to Get Started — in 5 <Hl>Easy</Hl> Steps</>}
          description="Enrolment is quick and simple, so you can start learning without any hassle."
        />

        <div className="relative">
        <div className="absolute left-[10%] right-[10%] top-7 hidden h-0.5 bg-brand-200 md:block" aria-hidden="true" />
        <ol className="relative m-0 grid list-none gap-6 p-0 md:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 md:flex-col md:items-center md:text-center">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-800 text-lg font-semibold text-white shadow-lg ring-8 ring-slate-50">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <Title order={4} className="text-lg text-brand-950 md:mt-4">
                  {s.title}
                </Title>
                <Text size="sm" mt={4} className="text-slate-600">
                  {s.text}
                </Text>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </Container>
    </section>
  );
}
