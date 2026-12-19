import { useEffect, useState, type ReactNode } from 'react';
import { Animated, Easing, Modal, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { USE_NATIVE_DRIVER } from '@/lib/animation';
import { cx } from '@/lib/cx';

type SheetProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  dismissable?: boolean;
  className?: string;
};

export function Sheet({ visible, onClose, children, dismissable = true, className }: SheetProps) {
  const insets = useSafeAreaInsets();
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!visible) {
      progress.setValue(0);
      return;
    }
    Animated.timing(progress, {
      toValue: 1,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: USE_NATIVE_DRIVER,
    }).start();
  }, [visible, progress]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [56, 0] });

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View className="flex-1 justify-end">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Tutup panel"
          onPress={dismissable ? onClose : undefined}
          className="absolute inset-0 bg-black/45"
        />
        <Animated.View style={{ transform: [{ translateY }] }}>
          <View
            className={cx('rounded-t-4xl bg-white px-5 pt-3', className)}
            style={{ paddingBottom: Math.max(insets.bottom, 14) + 14 }}>
            <View className="mb-3 h-1.5 w-10 self-center rounded-full bg-line" />
            {children}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
