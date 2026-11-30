import { useEffect, useState } from 'react';
import { Anchor, Burger, Container, Drawer, Group, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { LOGO_URL } from '../config';
import { PayButton } from './shared';

const NAV = [
  { label: 'Programme', href: '#programme' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: "What's Included", href: '#benefits' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-white'
      }`}
    >
      <Container className="flex h-16 items-center justify-between md:h-[72px]">
        <a href="#top" className="flex items-center gap-2 no-underline" aria-label="Career 360° home">
          <img src={LOGO_URL} alt="4SL" className="h-9 w-auto md:h-10" />
          <span className="hidden border-l border-slate-200 pl-2 text-sm font-semibold text-brand-800 sm:inline">
            Career 360°
          </span>
        </a>

        <Group gap={28} visibleFrom="md">
          {NAV.map((n) => (
            <Anchor key={n.href} href={n.href} underline="never" fw={500} fz="sm" className="text-slate-600 hover:text-brand-800">
              {n.label}
            </Anchor>
          ))}
        </Group>

        <Group gap="sm">
          <PayButton size="sm" visibleFrom="xs" />
          <Burger opened={opened} onClick={toggle} hiddenFrom="md" aria-label="Open menu" />
        </Group>
      </Container>

      <Drawer opened={opened} onClose={close} position="right" size="80%" title="Career 360°">
        <Stack gap="lg" mt="md">
          {NAV.map((n) => (
            <Anchor key={n.href} href={n.href} onClick={close} underline="never" fw={500} fz="lg" c="brand.8">
              {n.label}
            </Anchor>
          ))}
          <PayButton fullWidth onClick={close} />
        </Stack>
      </Drawer>
    </header>
  );
}
