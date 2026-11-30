import { Anchor, Container, Text } from '@mantine/core';
import { LINKS, LOGO_URL } from '../config';

export default function Footer() {
  return (
    <footer className="bg-brand-950 pb-24 pt-12 text-brand-200 md:pb-12">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-white p-1.5">
              <img src={LOGO_URL} alt="4SL" className="block h-8 w-auto" />
            </span>
            <span className="font-semibold text-white">Career 360°</span>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <Anchor href={LINKS.privacy} c="brand.1" fz="sm">Privacy Policy</Anchor>
            <Anchor href={LINKS.terms} c="brand.1" fz="sm">Terms &amp; Conditions</Anchor>
            <Anchor href={LINKS.refund} c="brand.1" fz="sm">Refund Policy</Anchor>
          </div>
        </div>

        <Text size="xs" mt="xl" className="leading-relaxed text-brand-300">
          <b className="text-brand-100">Disclaimer:</b> Career 360° is an educational and professional development
          programme. It does not guarantee employment, interviews, selection, salary increases or specific career
          outcomes. Certificate eligibility, verification scope, SkillTrustAI availability, live classes and lifetime
          learning access are subject to published programme terms.
        </Text>

        <Text size="xs" mt="md" className="text-brand-300">
          © 2026{' '}
          <Anchor href={LINKS.company} c="brand.1" fz="xs" target="_blank" rel="noopener noreferrer">
            4SL Background Check Pvt. Ltd.
          </Anchor>{' '}
          All Rights Reserved.
        </Text>
      </Container>
    </footer>
  );
}
