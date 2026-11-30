import { Container, Text, Title } from '@mantine/core';
import { PRICE_NOTE } from '../config';
import { PayButton } from './shared';

export default function FinalCta() {
  return (
    <section className="section">
      <Container>
        <div className="rounded-3xl bg-brand-800 px-6 py-14 text-center text-white md:px-12 md:py-20">
          <Title order={2} className="text-[1.5rem] leading-snug text-white md:text-[2rem]">
            Your Career Roadmap Starts Today.
          </Title>
          <Text mt="md" size="md" className="mx-auto max-w-2xl text-brand-100">
            25 practical chapters, 4 languages, live classes and certificates — everything you need to move from
            career confusion to a clear plan.
          </Text>
          <div className="mt-8 flex justify-center">
            <PayButton size="xl" label="Enrol Now" inverted />
          </div>
          <Text size="sm" mt="sm" className="text-brand-200">
            {PRICE_NOTE} · Secure checkout
          </Text>
        </div>
      </Container>
    </section>
  );
}
