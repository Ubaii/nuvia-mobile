import { Pressable, View } from 'react-native';
import { LayoutGrid, type LucideIcon } from 'lucide-react-native';

import { tonePalette, type Tone } from '@/constants/theme';
import type { IconKey } from '@/features/wallet/types';
import { cx } from '@/lib/cx';
import { hapticTap } from '@/lib/haptics';

import { AppText } from './app-text';
import { ICONS } from './icon';

type ServiceTileProps = {
  name: string;
  onPress: () => void;
  icon?: IconKey;
  customIcon?: LucideIcon;
  tone: Tone;
  className?: string;
};

export function ServiceTile({ name, onPress, icon, customIcon: CustomIcon, tone, className }: ServiceTileProps) {
  const Icon = CustomIcon ?? (icon ? ICONS[icon] : undefined);
  const colors = tonePalette[tone];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={name}
      onPress={() => {
        hapticTap();
        onPress();
      }}
      style={({ pressed }) => (pressed ? { opacity: 0.65 } : undefined)}
      className={cx('items-center px-1', className)}>
      <View
        style={{ backgroundColor: colors.bg }}
        className="mb-1.5 h-12 w-12 items-center justify-center rounded-2xl">
        {Icon ? <Icon color={colors.solid} size={22} strokeWidth={2} /> : null}
      </View>
      <AppText weight="medium" className="text-center text-[11px] leading-4 text-ink-soft" numberOfLines={2}>
        {name}
      </AppText>
    </Pressable>
  );
}

export function AllServicesTile({ name = 'Semua', onPress }: { name?: string; onPress: () => void }) {
  return <ServiceTile name={name} onPress={onPress} customIcon={LayoutGrid} tone="slate" />;
}
