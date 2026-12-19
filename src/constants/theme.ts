export const palette = {
  brand50: '#EAF6FF',
  brand100: '#D5EDFF',
  brand200: '#A9DCFF',
  brand300: '#72C6FF',
  brand400: '#38ABFF',
  brand500: '#118EEA',
  brand600: '#0B7ED8',
  brand700: '#0966B4',
  brand800: '#0B528E',
  brand900: '#0D4573',
  canvas: '#F4F8FB',
  white: '#FFFFFF',
  ink: '#0B1B2B',
  inkSoft: '#44566C',
  inkMuted: '#74869A',
  inkFaint: '#A3B1C0',
  line: '#E6EDF3',
  positive: '#0E9F6E',
  negative: '#E5484D',
  warning: '#F59E0B',
  dark: '#07131F',
} as const;

export const tonePalette = {
  blue: { bg: '#EAF6FF', soft: '#D5EDFF', solid: '#118EEA', text: '#0B6BB8' },
  green: { bg: '#E4F6EF', soft: '#C6EFDF', solid: '#0E9F6E', text: '#0B7A55' },
  amber: { bg: '#FFF4E0', soft: '#FFE5BC', solid: '#E8930C', text: '#A85F06' },
  violet: { bg: '#F1ECFF', soft: '#E2D9FF', solid: '#7C5CFC', text: '#5A3ED1' },
  rose: { bg: '#FFECEF', soft: '#FFD6DD', solid: '#F43F5E', text: '#BE123C' },
  cyan: { bg: '#E4F7FB', soft: '#C5EFF7', solid: '#06A6C4', text: '#0E7490' },
  orange: { bg: '#FFF0E3', soft: '#FFDEC5', solid: '#F97316', text: '#C2410C' },
  slate: { bg: '#EEF2F6', soft: '#E2E8F0', solid: '#64748B', text: '#475569' },
} as const;

export type Tone = keyof typeof tonePalette;

export const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

export type TextWeight = keyof typeof fontFamily;

export const gradients = {
  brand: ['#1EA3F8', '#0C82DE', '#0A6FC4'] as const,
  brandShort: ['#149DF5', '#0B7ED8'] as const,
};
