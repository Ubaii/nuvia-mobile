import { View } from 'react-native';

import { palette } from '@/constants/theme';
import { cx } from '@/lib/cx';

import { AppText } from './app-text';
import { Button } from './button';
import type { LucideIcon } from './icon';

type EmptyStateProps = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
};

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction, className }: EmptyStateProps) {
  return (
    <View className={cx('items-center px-8 py-10', className)}>
      {Icon ? (
        <View className="mb-4 h-16 w-16 items-center justify-center rounded-full bg-canvas">
          <Icon color={palette.inkMuted} size={28} />
        </View>
      ) : null}
      <AppText weight="bold" className="text-center text-[15px] text-ink">
        {title}
      </AppText>
      {description ? (
        <AppText className="mt-1.5 text-center text-[13px] leading-5 text-ink-muted">{description}</AppText>
      ) : null}
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} variant="secondary" className="mt-5" />
      ) : null}
    </View>
  );
}
