import { View } from 'react-native';

import { cx } from '@/lib/cx';

type PinDotsProps = {
  filled: number;
  length?: number;
  error?: boolean;
};

export function PinDots({ filled, length = 6, error = false }: PinDotsProps) {
  return (
    <View className="flex-row justify-center gap-4">
      {Array.from({ length }).map((_, index) => {
        const isFilled = index < filled;
        return (
          <View
            key={index}
            className={cx(
              'h-3.5 w-3.5 rounded-full border-2',
              error
                ? 'border-negative bg-negative'
                : isFilled
                  ? 'border-brand-500 bg-brand-500'
                  : 'border-ink-faint bg-transparent',
            )}
          />
        );
      })}
    </View>
  );
}
