import { Pressable, View } from 'react-native';

import { palette } from '@/constants/theme';
import { cx } from '@/lib/cx';
import { hapticTap } from '@/lib/haptics';

import { AppText } from './app-text';
import type { LucideIcon } from './icon';

type IconButtonProps = {
  icon: LucideIcon;
  onPress: () => void;
  label: string;
  variant?: 'glass' | 'soft' | 'plain';
  iconSize?: number;
  badge?: number;
  disabled?: boolean;
  className?: string;
};

const VARIANT_BOX = {
  glass: 'bg-white/15',
  soft: 'bg-canvas',
  plain: '',
} as const;

export function IconButton({
  icon: Icon,
  onPress,
  label,
  variant = 'soft',
  iconSize = 20,
  badge = 0,
  disabled = false,
  className,
}: IconButtonProps) {
  const color = variant === 'glass' ? palette.white : palette.brand600;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      hitSlop={6}
      onPress={() => {
        hapticTap();
        onPress();
      }}
      style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
      className={cx('h-10 w-10 items-center justify-center rounded-full', VARIANT_BOX[variant], className)}>
      <Icon color={color} size={iconSize} strokeWidth={2.1} />
      {badge > 0 ? (
        <View className="absolute -right-0.5 -top-0.5 h-[18px] min-w-[18px] items-center justify-center rounded-full border-2 border-brand-500 bg-negative px-1">
          <AppText weight="bold" className="text-[9px] leading-3 text-white">
            {badge > 9 ? '9+' : badge}
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
}
