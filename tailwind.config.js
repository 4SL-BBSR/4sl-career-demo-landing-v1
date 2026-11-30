/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Mantine ships its own CSS reset, so Tailwind's preflight is disabled to avoid conflicts.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF2FB',
          100: '#DCE4F6',
          200: '#B6C6EC',
          300: '#8CA4DF',
          400: '#5F7FCF',
          500: '#3D5FB8',
          600: '#2C4AA0',
          700: '#243F92',
          800: '#1F3A8A',
          900: '#172C69',
          950: '#0F1D47',
        },
        accent: { 400: '#FBBF24', 500: '#F59E0B', 600: '#D97706' },
      },
      fontFamily: {
        sans: ['Figtree', 'system-ui', 'sans-serif'],
        heading: ['Figtree', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
