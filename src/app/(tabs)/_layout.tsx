import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  TabList,
  TabSlot,
  TabTrigger,
  Tabs,
  type TabListProps,
  type TabTriggerSlotProps,
} from 'expo-router/ui';
import { BadgePercent, History, House, QrCode, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import type { LucideIcon } from '@/components/ui/icon';
import { palette } from '@/constants/theme';
import { cx } from '@/lib/cx';
import { hapticTap } from '@/lib/haptics';
import { TAB_BAR_HEIGHT } from '@/lib/layout';

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  icon: LucideIcon;
  label: string;
};

function TabButton({ icon: Icon, label, isFocused, ...rest }: TabButtonProps) {
  return (
    <Pressable
      {...rest}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: Boolean(isFocused) }}
      style={({ pressed }) => [styles.tabButton, pressed ? { opacity: 0.65 } : null]}>
      <Icon
        color={isFocused ? palette.brand500 : palette.inkFaint}
        size={22}
        strokeWidth={isFocused ? 2.4 : 2}
      />
      <AppText
        weight={isFocused ? 'bold' : 'medium'}
        className={cx('mt-1 text-[10px]', isFocused ? 'text-brand-600' : 'text-ink-muted')}>
        {label}
      </AppText>
    </Pressable>
  );
}

function ScanTabButton() {
  const router = useRouter();
  return (
    <View style={styles.scanSlot}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Scan QRIS"
        onPress={() => {
          hapticTap();
          router.push('/scan');
        }}
        style={({ pressed }) => [styles.scanButton, pressed ? { transform: [{ scale: 0.94 }] } : null]}>
        <QrCode color="#FFFFFF" size={24} strokeWidth={2.4} />
      </Pressable>
      <AppText weight="semibold" className="mt-1 text-[10px] text-ink-muted">
        Scan
      </AppText>
    </View>
  );
}

function DanaTabBar({ children, style, ...rest }: TabListProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      {...rest}
      style={[style, styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.row}>{children as ReactNode}</View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs>
      <TabSlot style={styles.tabSlot} />
      <TabList asChild>
        <DanaTabBar>
          <TabTrigger name="index" href="/" asChild>
            <TabButton icon={House} label="Beranda" />
          </TabTrigger>
          <TabTrigger name="promo" href="/promo" asChild>
            <TabButton icon={BadgePercent} label="Promo" />
          </TabTrigger>
          <ScanTabButton />
          <TabTrigger name="riwayat" href="/riwayat" asChild>
            <TabButton icon={History} label="Riwayat" />
          </TabTrigger>
          <TabTrigger name="saya" href="/saya" asChild>
            <TabButton icon={User} label="Saya" />
          </TabTrigger>
        </DanaTabBar>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabSlot: {
    flex: 1,
    minHeight: 0,
  },
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.line,
    elevation: 16,
    shadowColor: palette.ink,
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: -4 },
    zIndex: 20,
  },
  row: {
    width: '100%',
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    height: TAB_BAR_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
  scanButton: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginTop: -26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.brand500,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    elevation: 8,
    shadowColor: palette.brand700,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
});
