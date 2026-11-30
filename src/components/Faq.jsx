import { Accordion, Container } from '@mantine/core';
import { faqs } from '../data/content';
import { SectionHeader, Hl } from './shared';

export default function Faq() {
  return (
    <section id="faq" className="section">
      <Container>
        <SectionHeader
          eyebrow="Have Questions?"
          title={<>Frequently Asked <Hl>Questions</Hl></>}
          description="Answers about programme access, certificates, live classes and SkillTrustAI."
        />

        <div className="mx-auto max-w-3xl">
        <Accordion
          variant="separated"
          radius="lg"
          defaultValue={faqs[0].q}
          styles={{
            control: { fontWeight: 500, color: 'var(--mantine-color-brand-9)' },
            panel: { color: 'var(--mantine-color-gray-7)', lineHeight: 1.65 },
          }}
        >
          {faqs.map((f) => (
            <Accordion.Item key={f.q} value={f.q}>
              <Accordion.Control>{f.q}</Accordion.Control>
              <Accordion.Panel>{f.a}</Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
        </div>
      </Container>
    </section>
  );
}
