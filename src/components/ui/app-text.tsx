import { Text, type TextProps } from 'react-native';

import { fontFamily, type TextWeight } from '@/constants/theme';

export type AppTextProps = TextProps & {
  weight?: TextWeight;
};

/**
 * Satu-satunya komponen teks aplikasi. Bobot huruf dipetakan langsung ke
 * berkas font Plus Jakarta Sans, bukan lewat `fontWeight`, supaya hasil di
 * Android tidak jatuh ke font sintetis.
 */
export function AppText({ weight = 'regular', style, ...rest }: AppTextProps) {
  return <Text style={[{ fontFamily: fontFamily[weight] }, style]} {...rest} />;
}
