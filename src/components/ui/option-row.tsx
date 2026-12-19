import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cx } from '@/lib/cx';
import { hapticSelect } from '@/lib/haptics';

import { AppText } from './app-text';

type OptionRowProps = {
  selected: boolean;
  onPress: () => void;
  title: string;
  description?: string;
  icon?: ReactNode;
  trailing?: ReactNode;
  disabled?: boolean;
  className?: string;
};

export function OptionRow({
  selected,
  onPress,
  title,
  description,
  icon,
  trailing,
  disabled = false,
  className,
}: OptionRowProps) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={title}
      disabled={disabled}
      onPress={() => {
        hapticSelect();
        onPress();
      }}
      style={({ pressed }) => (pressed ? { opacity: 0.8 } : undefined)}
      className={cx(
        'flex-row items-center gap-3 rounded-2xl border px-3.5 py-3',
        selected ? 'border-brand-500 bg-brand-50' : 'border-line bg-white',
        disabled && 'opacity-50',
        className,
      )}>
      {icon}
      <View className="flex-1">
        <AppText weight={selected ? 'semibold' : 'medium'} className="text-[14px] text-ink">
          {title}
        </AppText>
        {description ? (
          <AppText className="mt-0.5 text-[12px] leading-4 text-ink-muted">{description}</AppText>
        ) : null}
      </View>
      {trailing}
      <View
        className={cx(
          'h-5 w-5 items-center justify-center rounded-full border-2',
          selected ? 'border-brand-500' : 'border-ink-faint',
        )}>
        {selected ? <View className="h-2.5 w-2.5 rounded-full bg-brand-500" /> : null}
      </View>
    </Pressable>
  );
}
