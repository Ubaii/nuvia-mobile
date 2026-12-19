/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EAF6FF',
          100: '#D5EDFF',
          200: '#A9DCFF',
          300: '#72C6FF',
          400: '#38ABFF',
          500: '#118EEA',
          600: '#0B7ED8',
          700: '#0966B4',
          800: '#0B528E',
          900: '#0D4573',
        },
        canvas: '#F4F8FB',
        ink: {
          DEFAULT: '#0B1B2B',
          soft: '#44566C',
          muted: '#74869A',
          faint: '#A3B1C0',
        },
        line: '#E6EDF3',
        positive: '#0E9F6E',
        negative: '#E5484D',
        warning: '#F59E0B',
      },
      borderRadius: {
        '4xl': '28px',
      },
    },
  },
  plugins: [],
};
