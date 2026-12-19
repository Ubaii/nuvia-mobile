import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { Delete } from 'lucide-react-native';

import { palette } from '@/constants/theme';
import { hapticTap } from '@/lib/haptics';

import { AppText } from './app-text';

type KeypadProps = {
  onDigit: (digit: string) => void;
  onDelete: () => void;
  bottomLeft?: ReactNode;
  disabled?: boolean;
};

type Key = string | 'delete' | 'slot';

const ROWS: Key[][] = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['slot', '0', 'delete'],
];

export function Keypad({ onDigit, onDelete, bottomLeft, disabled = false }: KeypadProps) {
  return (
    <View className="gap-1.5">
      {ROWS.map((row, rowIndex) => (
        <View key={rowIndex} className="flex-row gap-1.5">
          {row.map((key) => {
            if (key === 'slot') {
              return (
                <View key="slot" className="h-14 flex-1 items-center justify-center">
                  {bottomLeft ?? null}
                </View>
              );
            }
            if (key === 'delete') {
              return (
                <Pressable
                  key="delete"
                  accessibilityRole="button"
                  accessibilityLabel="Hapus digit terakhir"
                  disabled={disabled}
                  onPress={() => {
                    hapticTap();
                    onDelete();
                  }}
                  className="h-14 flex-1 items-center justify-center rounded-2xl active:bg-canvas">
                  <Delete color={palette.inkSoft} size={24} />
                </Pressable>
              );
            }
            return (
              <Pressable
                key={key}
                accessibilityRole="button"
                accessibilityLabel={`Angka ${key}`}
                disabled={disabled}
                onPress={() => {
                  hapticTap();
                  onDigit(key);
                }}
                className="h-14 flex-1 items-center justify-center rounded-2xl active:bg-canvas">
                <AppText weight="semibold" className="text-[24px] text-ink">
                  {key}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}
