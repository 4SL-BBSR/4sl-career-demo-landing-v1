import { Container, Text, ThemeIcon, Title } from '@mantine/core';
import { audience } from '../data/content';
import { SectionHeader, PayButton, Hl } from './shared';

export default function Audience() {
  return (
    <section className="section bg-slate-50">
      <Container>
        <SectionHeader
          eyebrow="Find Your Path"
          title={<>Who Is <Hl>Career 360°</Hl> For?</>}
          description="Designed for learners at every stage — from college preparation to career advancement and leadership."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {audience.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-hover rounded-2xl border border-slate-200 bg-white p-6">
              <ThemeIcon size={52} radius="lg" variant="light" color="brand">
                <Icon size={26} />
              </ThemeIcon>
              <Title order={4} mt="md" className="text-lg text-brand-950">
                {title}
              </Title>
              <Text mt={4} className="text-slate-600">
                {text}
              </Text>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <PayButton label="Yes, this is for me" />
        </div>
      </Container>
    </section>
  );
}
