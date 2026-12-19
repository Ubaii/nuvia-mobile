import type { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { cx } from '@/lib/cx';

type ScreenProps = {
  children: ReactNode;
  className?: string;
  statusBar?: 'light' | 'dark';
  edges?: ('top' | 'bottom')[];
};

export function Screen({ children, className, statusBar = 'dark', edges = ['top'] }: ScreenProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className={cx('flex-1 bg-white', className)}
      style={{
        paddingTop: edges.includes('top') ? insets.top : 0,
        paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
      }}>
      <StatusBar style={statusBar} />
      {children}
    </View>
  );
}
