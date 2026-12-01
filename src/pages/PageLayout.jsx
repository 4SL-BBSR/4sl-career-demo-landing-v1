import { useEffect } from 'react';
import { Button, Container } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { LINKS } from '../config';
import { Logo } from '../components/shared';
import Footer from '../components/Footer';

/** Shell for the inner pages (success, policies): simple header + shared footer. */
export default function PageLayout({ title, children, showBack = true }) {
  useEffect(() => {
    if (title) document.title = `${title} | Career 360° – 4SL Academy`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <Container className="flex h-16 items-center justify-between md:h-[72px]">
          <a href={LINKS.home} className="flex items-center gap-2 no-underline" aria-label="Career 360° home">
            <Logo className="block h-10 w-auto md:h-12" />
            <span className="hidden border-l border-slate-200 pl-2 text-sm font-semibold text-brand-800 sm:inline">
              Career 360°
            </span>
          </a>
          {showBack && (
            <Button
              component="a"
              href={LINKS.home}
              variant="subtle"
              color="brand.8"
              leftSection={<IconArrowLeft size={16} />}
              className="font-medium"
            >
              Back to home
            </Button>
          )}
        </Container>
      </header>
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
