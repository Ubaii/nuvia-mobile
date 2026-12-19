import { View } from 'react-native';

import { cx } from '@/lib/cx';

import { AppText } from './app-text';

type DetailRowProps = {
  label: string;
  value: string;
  emphasize?: boolean;
  valueClassName?: string;
  className?: string;
};

export function DetailRow({ label, value, emphasize = false, valueClassName, className }: DetailRowProps) {
  return (
    <View className={cx('flex-row items-start justify-between gap-4 py-1.5', className)}>
      <AppText className="text-[13px] leading-5 text-ink-muted">{label}</AppText>
      <AppText
        weight={emphasize ? 'bold' : 'semibold'}
        className={cx('flex-1 text-right text-[13px] leading-5', emphasize ? 'text-ink' : 'text-ink-soft', valueClassName)}>
        {value}
      </AppText>
    </View>
  );
}
