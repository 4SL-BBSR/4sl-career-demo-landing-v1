import { createTheme } from '@mantine/core';

// 10-shade scale built around the brand colour #1F3A8A (index 8).
const brand = [
  '#EEF2FB',
  '#DCE4F6',
  '#B6C6EC',
  '#8CA4DF',
  '#5F7FCF',
  '#3D5FB8',
  '#2C4AA0',
  '#243F92',
  '#1F3A8A',
  '#172C69',
];

// Warm accent reserved for purchase actions so they stand out against the navy.
const accent = [
  '#FFF8E6',
  '#FEEFC3',
  '#FDE38F',
  '#FCD45A',
  '#FBC531',
  '#F8B514',
  '#F59E0B',
  '#D98A06',
  '#B47104',
  '#8F5903',
];

export const theme = createTheme({
  primaryColor: 'brand',
  primaryShade: 8,
  colors: { brand, accent },
  fontFamily: 'Figtree, system-ui, sans-serif',
  headings: {
    fontFamily: 'Figtree, system-ui, sans-serif',
    fontWeight: '600',
  },
  defaultRadius: 'md',
  radius: { xl: '1.25rem' },
  components: {
    Button: { defaultProps: { radius: 'xl' } },
    Card: { defaultProps: { radius: 'lg' } },
    // One shared page width so the navbar and every section line up on the same edges.
    Container: { defaultProps: { size: 1200 } },
  },
});
