import { Alert, Badge, Container, Text, Title } from '@mantine/core';
import { IconCircleCheckFilled, IconInfoCircle, IconSparkles } from '@tabler/icons-react';
import { skillTrustFeatures } from '../data/content';
import { Hl } from './shared';

export default function Bonus() {
  return (
    <section className="section">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-brand-100 bg-brand-50 p-6 md:p-12">
          <div className="dot-pattern pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative grid gap-10 lg:grid-cols-2">
            <div>
              <Badge size="md" color="brand.8" leftSection={<IconSparkles size={14} />}>
                Bonus Included
              </Badge>
              <Title order={2} mt="md" className="text-[1.5rem] leading-snug text-slate-900 md:text-[1.875rem]">
                Discover <Hl>SkillTrustAI</Hl> — the Future of AI-Powered Career Preparation
              </Title>
              <Text mt="md" size="md" className="text-slate-600">
                SkillTrustAI is an AI-powered career and professional trust platform concept from 4SL Background Check
                Pvt. Ltd. Its <b className="text-slate-900">60-minute awareness training</b> introduces the proposed
                capabilities.
              </Text>
            </div>

            <ul className="m-0 list-none space-y-3 p-0">
              {skillTrustFeatures.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <IconCircleCheckFilled size={20} className="mt-0.5 shrink-0 text-brand-800" />
                  <span className="font-medium text-slate-800">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <Alert
            mt="xl"
            variant="light"
            color="yellow"
            radius="lg"
            icon={<IconInfoCircle />}
            title="Important"
            className="relative border border-amber-200"
          >
            Application modules are proposed or under development. This learning benefit does not promise access to
            tools that are not live.
          </Alert>
        </div>
      </Container>
    </section>
  );
}
