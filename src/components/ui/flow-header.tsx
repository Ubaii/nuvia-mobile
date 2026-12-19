import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';

import { palette } from '@/constants/theme';
import { cx } from '@/lib/cx';
import { hapticTap } from '@/lib/haptics';

import { AppText } from './app-text';

type FlowHeaderProps = {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  className?: string;
  onBack?: () => void;
};

export function FlowHeader({ title, subtitle, right, className, onBack }: FlowHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    hapticTap();
    if (onBack) {
      onBack();
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View className={cx('flex-row items-center gap-2 px-4 pb-3 pt-2', className)}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Kembali"
        hitSlop={8}
        onPress={handleBack}
        style={({ pressed }) => (pressed ? { opacity: 0.6 } : undefined)}
        className="h-10 w-10 items-center justify-center rounded-full bg-canvas">
        <ChevronLeft color={palette.ink} size={22} strokeWidth={2.4} />
      </Pressable>
      <View className="flex-1">
        <AppText weight="bold" className="text-[17px] text-ink" numberOfLines={1}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText className="text-[12px] text-ink-muted" numberOfLines={1}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {right}
    </View>
  );
}
