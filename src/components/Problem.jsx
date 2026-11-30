import { Container, Text, ThemeIcon } from '@mantine/core';
import { painPoints } from '../data/content';
import { PayButton, SectionHeader, Hl } from './shared';

export default function Problem() {
  return (
    <section className="section bg-slate-50">
      <Container>
        <SectionHeader
          eyebrow="The Career Challenge"
          title={<>Degree Hai. Skills Hain. Lekin Career <Hl>Direction</Hl> Clear Hai?</>}
          description="Many students complete their education but still struggle to understand what employers expect. Career preparation requires more than academic qualifications."
        />

        <Text ta="center" fw={500} size="md" className="mb-6 text-brand-900">
          Are you facing any of these?
        </Text>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {painPoints.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <ThemeIcon size={44} radius="xl" variant="light" color="red" className="shrink-0">
                <Icon size={22} />
              </ThemeIcon>
              <Text fw={500} className="text-slate-800">
                {text}
              </Text>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 rounded-2xl bg-brand-800 px-6 py-6 text-center text-white shadow-lg sm:flex-row sm:text-left">
          <div className="flex-1">
            <Text fw={600} size="md">
              If you nodded even once — you’re not alone.
            </Text>
            <Text size="sm" className="text-brand-100" mt={4}>
              Career 360° helps you understand these challenges and build a structured approach to career preparation.
            </Text>
          </div>
          <PayButton inverted size="md" label="Start Now" />
        </div>
      </Container>
    </section>
  );
}
