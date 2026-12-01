import { Container, Text, Title } from '@mantine/core';
import { IconCheck, IconShieldLock, IconCalendarTime, IconRosetteDiscountCheck } from '@tabler/icons-react';
import { PRICE_NOTE } from '../config';
import { benefits } from '../data/content';
import { PayButton, SectionHeader, Hl } from './shared';
import { useProgram } from './PaymentProvider';

export default function Pricing() {
  // Name, price, validity and features come from the programs API (code 4SL_CAREER_360).
  const { name, price, validity, features } = useProgram();

  return (
    <section id="pricing" className="section">
      <Container>
        <SectionHeader
          eyebrow="Enrol Today"
          title={<>Start Your <Hl>Career 360°</Hl> Journey</>}
          description="Everything you need to plan, learn, verify and grow — in a single enrolment."
        />

        <div className="relative mx-auto max-w-xl">
          <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-brand-200 to-brand-400 opacity-60 blur" />
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="bg-brand-800 px-6 py-8 text-center text-white md:px-10">
              <Text fw={500} className="text-brand-100">
                {name}
              </Text>
              <div className="mt-2 flex items-end justify-center gap-2">
                <span className="text-4xl font-semibold leading-none">{price}</span>
              </div>
              <Text size="sm" mt={6} className="text-brand-100">
                {PRICE_NOTE}
              </Text>
              {validity && (
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white">
                  <IconCalendarTime size={14} /> {validity}
                </span>
              )}
            </div>

            <div className="px-6 py-8 md:px-10">
              {features.length > 0 && (
                <div className="mb-6">
                  <Title order={4} className="mb-3 text-base text-brand-950">
                    Programme includes:
                  </Title>
                  <div className="flex flex-wrap gap-2">
                    {features.map((f) => (
                      <span
                        key={f}
                        className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-800"
                      >
                        <IconRosetteDiscountCheck size={15} /> {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <Title order={4} className="mb-4 text-base text-brand-950">
                What you get:
              </Title>
              <ul className="m-0 list-none space-y-3 p-0">
                {benefits.map((b) => (
                  <li key={b.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                      <IconCheck size={14} stroke={3} />
                    </span>
                    <span className="font-medium text-slate-700">{b.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <PayButton size="xl" fullWidth label="Enroll Now" />
              </div>
              <Text size="xs" ta="center" mt="sm" className="flex items-center justify-center gap-1.5 text-slate-500">
                <IconShieldLock size={14} /> Secure checkout · Access after payment confirmation
              </Text>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
