import { View } from 'react-native';

import { tonePalette, type Tone } from '@/constants/theme';
import { cx } from '@/lib/cx';
import { initialsOf } from '@/lib/format';

import { AppText } from './app-text';

type AvatarProps = {
  name: string;
  tone?: Tone;
  size?: number;
  className?: string;
};

export function Avatar({ name, tone = 'blue', size = 44, className }: AvatarProps) {
  const colors = tonePalette[tone];
  return (
    <View
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.bg }}
      className={cx('items-center justify-center', className)}>
      <AppText weight="bold" style={{ color: colors.text, fontSize: Math.round(size * 0.36) }}>
        {initialsOf(name)}
      </AppText>
    </View>
  );
}
