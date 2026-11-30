import { Container, Text, ThemeIcon, Title } from '@mantine/core';
import { benefits } from '../data/content';
import { SectionHeader, Hl } from './shared';

export default function Benefits() {
  return (
    <section id="benefits" className="section bg-slate-50">
      <Container>
        <SectionHeader
          eyebrow="Your Learning Benefits"
          title={<><Hl>Everything</Hl> Included in One Enrolment</>}
          description="Recorded lessons, reading material, live support and certificates — all in a single programme."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="card-hover flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <ThemeIcon size={48} radius="lg" color="brand.8">
                <Icon size={24} />
              </ThemeIcon>
              <Title order={4} mt="md" className="text-base text-brand-950">
                {title}
              </Title>
              <Text mt={6} size="sm" className="text-slate-600">
                {text}
              </Text>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
