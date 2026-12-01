import { Button, Text, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { LOGO_FALLBACK_URL, LOGO_URL } from '../config';
import { usePayment, useProgram } from './PaymentProvider';

/**
 * Primary purchase button in the brand navy (#1F3A8A). Opens the registration → payment flow.
 * Use `inverted` on dark backgrounds (white button, navy text).
 */
export function PayButton({
  size = 'lg',
  withPrice = true,
  fullWidth = false,
  inverted = false,
  label = 'Enroll Now',
  onClick,
  ...rest
}) {
  const { openCheckout } = usePayment();
  const { price } = useProgram();
  return (
    <Button
      type="button"
      size={size}
      color={inverted ? 'gray.0' : 'brand.8'}
      c={inverted ? 'brand.8' : undefined}
      fullWidth={fullWidth}
      rightSection={<IconArrowRight size={16} stroke={2.25} />}
      className={`font-medium ${inverted ? 'shadow-lg' : 'shadow-md shadow-brand-800/20'}`}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        openCheckout();
      }}
    >
      {label}
      {withPrice ? ` — ${price}` : ''}
    </Button>
  );
}

/** 4SL Academy logo; falls back to the old logo if the new file is missing. */
export function Logo({ className = '' }) {
  return (
    <img
      src={LOGO_URL}
      alt="4SL Academy"
      className={className}
      onError={(e) => {
        if (e.currentTarget.src !== LOGO_FALLBACK_URL) e.currentTarget.src = LOGO_FALLBACK_URL;
      }}
    />
  );
}

/** Highlights one key word of a headline in the theme colour (#1F3A8A). Use `light` on navy backgrounds. */
export function Hl({ children, light = false }) {
  return <span className={light ? 'text-brand-200' : 'text-brand-800'}>{children}</span>;
}

/** Consistent heading block used at the top of every section. */
export function SectionHeader({ eyebrow, title, description, light = false, align = 'center' }) {
  const centered = align === 'center';
  return (
    <div className={`mb-8 md:mb-10 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}>
      {eyebrow && (
        <Text
          tt="uppercase"
          fw={500}
          fz={12}
          className={`mb-2 tracking-[0.14em] ${light ? 'text-brand-200' : 'text-brand-600'}`}
        >
          {eyebrow}
        </Text>
      )}
      <Title order={2} className={`text-[1.5rem] leading-snug md:text-[1.875rem] ${light ? 'text-white' : 'text-slate-900'}`}>
        {title}
      </Title>
      {description && (
        <Text size="md" mt="sm" className={light ? 'text-brand-100' : 'text-slate-600'}>
          {description}
        </Text>
      )}
    </div>
  );
}
