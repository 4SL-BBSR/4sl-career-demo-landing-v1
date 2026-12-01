import { useEffect, useState } from 'react';
import { Text } from '@mantine/core';
import { PRICE_NOTE } from '../config';
import { useProgram } from './PaymentProvider';
import { PayButton } from './shared';

/** Sticky purchase bar on small screens, shown once the hero has scrolled away. */
export default function MobilePayBar() {
  const { price } = useProgram();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(15,29,71,0.12)] backdrop-blur transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xl font-semibold leading-none text-brand-900">{price}</div>
          <Text size="xs" className="text-slate-500">{PRICE_NOTE}</Text>
        </div>
        <PayButton size="md" withPrice={false} label="Enroll Now" />
      </div>
    </div>
  );
}
