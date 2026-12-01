import { Container, Text, Title } from '@mantine/core';
import { IconMail, IconPhone, IconWorld, IconBuilding } from '@tabler/icons-react';
import { policies, POLICY_SLUGS } from '../data/policies';
import PageLayout from './PageLayout';

const CONTACT_ICON = { email: IconMail, phone: IconPhone, website: IconWorld };

function contactIcon(label) {
  const l = label.toLowerCase();
  if (l.includes('email')) return CONTACT_ICON.email;
  if (l.includes('phone')) return CONTACT_ICON.phone;
  if (l.includes('website')) return CONTACT_ICON.website;
  return IconBuilding;
}

function contactValue(label, value) {
  const l = label.toLowerCase();
  if (l.includes('email')) return <a href={`mailto:${value}`} className="text-brand-800">{value}</a>;
  if (l.includes('phone')) return <a href={`tel:${value.replace(/\s/g, '')}`} className="text-brand-800">{value}</a>;
  if (l.includes('website')) return <a href={value} target="_blank" rel="noopener noreferrer" className="text-brand-800">{value}</a>;
  return value;
}

/** Privacy Policy / Terms & Conditions / Refund Policy — one layout, content from data/policies.js */
export default function PolicyPage({ slug }) {
  const p = policies[slug];
  const id = (i) => `section-${i + 1}`;

  return (
    <PageLayout title={p.title}>
      {/* Page heading */}
      <section className="border-b border-slate-200 bg-white">
        <Container className="py-10 md:py-14">
          <Text tt="uppercase" fw={500} fz={12} className="mb-2 tracking-[0.14em] text-brand-600">
            Career 360° · 4SL Academy
          </Text>
          <Title order={1} className="text-[1.75rem] font-semibold text-slate-900 md:text-[2.25rem]">
            {p.title}
          </Title>
          <Text mt="sm" className="max-w-3xl text-slate-600">{p.intro}</Text>
          <Text mt="xs" size="sm" className="text-slate-500">Operated by: {p.operator}</Text>

          {/* Switch between the three policies */}
          <nav className="mt-6 flex flex-wrap gap-2" aria-label="Policies">
            {POLICY_SLUGS.map((s) => (
              <a
                key={s}
                href={`/${s}`}
                aria-current={s === slug ? 'page' : undefined}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium no-underline transition ${
                  s === slug
                    ? 'border-brand-800 bg-brand-800 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-800'
                }`}
              >
                {policies[s].label}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <Container className="py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5">
              <Text tt="uppercase" fw={600} fz={11} className="mb-3 tracking-[0.12em] text-slate-500">
                On this page
              </Text>
              <ol className="m-0 list-none space-y-1.5 p-0 text-sm">
                {p.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#${id(i)}`} className="text-slate-600 no-underline hover:text-brand-800">
                      {i + 1}. {s.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contact" className="text-slate-600 no-underline hover:text-brand-800">{p.contactTitle}</a>
                </li>
              </ol>
            </div>
          </aside>

          <div className="space-y-4">
            {p.overview && (
              <div className="rounded-2xl border border-brand-100 bg-brand-50 p-5 md:p-6">
                <Text fw={600} className="text-brand-900">Overview</Text>
                <Text mt={6} className="text-slate-700">{p.overview}</Text>
              </div>
            )}

            {p.sections.map((s, i) => (
              <section key={s.heading} id={id(i)} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
                <Title order={2} className="text-lg font-semibold text-slate-900 md:text-xl">
                  <span className="mr-2 text-brand-800">{i + 1}.</span>
                  {s.heading}
                </Title>
                {s.paragraphs?.map((t) => (
                  <Text key={t} mt="sm" className="text-slate-700">{t}</Text>
                ))}
                {s.list && (
                  <>
                    {s.listTitle && <Text mt="sm" fw={600} className="text-slate-800">{s.listTitle}</Text>}
                    <ul className="m-0 mt-3 space-y-2 pl-5 text-slate-700 marker:text-brand-800">
                      {s.list.map((li) => <li key={li}>{li}</li>)}
                    </ul>
                  </>
                )}
                {s.after?.map((t) => (
                  <Text key={t} mt="sm" fw={500} className="text-slate-800">{t}</Text>
                ))}
              </section>
            ))}

            <section id="contact" className="scroll-mt-24 rounded-2xl bg-brand-800 p-5 text-white md:p-6">
              <Title order={2} className="text-lg font-semibold text-white md:text-xl">{p.contactTitle}</Title>
              <ul className="m-0 mt-4 list-none space-y-3 p-0">
                {p.contact.map(([label, value]) => {
                  const Icon = contactIcon(label);
                  return (
                    <li key={label} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                        <Icon size={16} />
                      </span>
                      <span>
                        <span className="block text-xs text-brand-200">{label}</span>
                        <span className="font-medium [&_a]:text-white">{contactValue(label, value)}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </div>
      </Container>
    </PageLayout>
  );
}
