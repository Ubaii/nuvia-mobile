import { Pressable, View } from 'react-native';

import { cx } from '@/lib/cx';

import { AppText } from './app-text';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function SectionHeader({ title, actionLabel, onAction, className }: SectionHeaderProps) {
  return (
    <View className={cx('flex-row items-center justify-between', className)}>
      <AppText weight="bold" className="text-[15px] text-ink">
        {title}
      </AppText>
      {actionLabel && onAction ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          hitSlop={8}
          onPress={onAction}
          className="py-1 pl-3">
          <AppText weight="semibold" className="text-[13px] text-brand-600">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}
