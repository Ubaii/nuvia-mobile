import { View } from 'react-native';

import { tonePalette, type Tone } from '@/constants/theme';
import type { IconKey } from '@/features/wallet/types';
import { cx } from '@/lib/cx';

import { ICONS } from './icon';

const SIZES = {
  sm: { box: 38, radius: 12, icon: 18 },
  md: { box: 44, radius: 14, icon: 21 },
  lg: { box: 60, radius: 20, icon: 27 },
} as const;

export type IconTileProps = {
  icon: IconKey;
  tone: Tone;
  size?: keyof typeof SIZES;
  shape?: 'rounded' | 'circle';
  className?: string;
};

export function IconTile({ icon, tone, size = 'md', shape = 'rounded', className }: IconTileProps) {
  const Icon = ICONS[icon];
  const dimension = SIZES[size];
  const colors = tonePalette[tone];

  return (
    <View
      style={{
        width: dimension.box,
        height: dimension.box,
        borderRadius: shape === 'circle' ? dimension.box / 2 : dimension.radius,
        backgroundColor: colors.bg,
      }}
      className={cx('items-center justify-center', className)}>
      <Icon color={colors.solid} size={dimension.icon} strokeWidth={2} />
    </View>
  );
}
