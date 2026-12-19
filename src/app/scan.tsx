import { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChevronRight, Flashlight, Image as ImageIcon, X } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { IconTile } from '@/components/ui/icon-tile';
import { QrCode } from '@/components/ui/qr-code';
import { Sheet } from '@/components/ui/sheet';
import { palette } from '@/constants/theme';
import { MERCHANTS, type Merchant } from '@/data/catalog';
import { USE_NATIVE_DRIVER } from '@/lib/animation';
import { cx } from '@/lib/cx';
import { hapticTap } from '@/lib/haptics';

export default function ScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [scanLine] = useState(() => new Animated.Value(0));
  const [flashOn, setFlashOn] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanLine, {
          toValue: 1,
          duration: 1900,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
        Animated.timing(scanLine, {
          toValue: 0,
          duration: 1900,
          easing: Easing.inOut(Easing.cubic),
          useNativeDriver: USE_NATIVE_DRIVER,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [scanLine]);

  const translateY = scanLine.interpolate({ inputRange: [0, 1], outputRange: [-104, 104] });

  const openMerchant = (merchant: Merchant) => {
    router.push({ pathname: '/bayar-qris', params: { merchant: merchant.id } });
  };

  const galleryMerchant = MERCHANTS[0];

  return (
    <View className="flex-1" style={{ backgroundColor: palette.dark }}>
      <StatusBar style="light" />

      <View
        className="flex-row items-center justify-between px-5"
        style={{ paddingTop: insets.top + 8 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Tutup scan"
          hitSlop={8}
          onPress={() => {
            hapticTap();
            router.back();
          }}
          className="h-10 w-10 items-center justify-center rounded-full bg-white/10">
          <X color="#FFFFFF" size={22} />
        </Pressable>
        <AppText weight="bold" className="text-[16px] text-white">
          Scan QRIS
        </AppText>
        <View className="flex-row gap-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={flashOn ? 'Matikan lampu' : 'Nyalakan lampu'}
            accessibilityState={{ selected: flashOn }}
            onPress={() => {
              hapticTap();
              setFlashOn((value) => !value);
            }}
            className={cx(
              'h-10 w-10 items-center justify-center rounded-full',
              flashOn ? 'bg-brand-500' : 'bg-white/10',
            )}>
            <Flashlight color="#FFFFFF" size={19} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Pilih QR dari galeri"
            onPress={() => {
              hapticTap();
              setGalleryOpen(true);
            }}
            className="h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <ImageIcon color="#FFFFFF" size={19} />
          </Pressable>
        </View>
      </View>

      <View className="flex-1 items-center justify-center px-8">
        <View
          className={cx('h-64 w-64 items-center justify-center rounded-3xl', flashOn && 'bg-white/10')}>
          <View className="absolute left-0 top-0 h-10 w-10 rounded-tl-2xl border-l-4 border-t-4 border-brand-400" />
          <View className="absolute right-0 top-0 h-10 w-10 rounded-tr-2xl border-r-4 border-t-4 border-brand-400" />
          <View className="absolute bottom-0 left-0 h-10 w-10 rounded-bl-2xl border-b-4 border-l-4 border-brand-400" />
          <View className="absolute bottom-0 right-0 h-10 w-10 rounded-br-2xl border-b-4 border-r-4 border-brand-400" />
          <Animated.View
            style={{
              transform: [{ translateY }],
              backgroundColor: palette.brand400,
              height: 2,
              width: 208,
              borderRadius: 999,
            }}
          />
        </View>
        <AppText className="mt-6 text-center text-[13px] leading-5 text-white/70">
          Arahkan kamera ke kode QR merchant{'\n'}Scan hanya disimulasikan di demo ini
        </AppText>
      </View>

      <View
        className="rounded-t-4xl bg-white px-5 pt-5"
        style={{ paddingBottom: Math.max(insets.bottom, 16) + 10 }}>
        <AppText weight="bold" className="text-[15px] text-ink">
          Pilih merchant demo
        </AppText>
        <AppText className="mb-2 mt-0.5 text-[12px] text-ink-muted">
          Tap merchant untuk mensimulasikan hasil scan.
        </AppText>
        <ScrollView style={{ maxHeight: 226 }} showsVerticalScrollIndicator={false}>
          {MERCHANTS.map((merchant, index) => (
            <Pressable
              key={merchant.id}
              accessibilityRole="button"
              accessibilityLabel={`Scan QR ${merchant.name}`}
              onPress={() => {
                hapticTap();
                openMerchant(merchant);
              }}
              style={({ pressed }) => (pressed ? { opacity: 0.65 } : undefined)}
              className={cx(
                'flex-row items-center gap-3 py-3',
                index < MERCHANTS.length - 1 && 'border-b border-line',
              )}>
              <IconTile icon="qris" tone={merchant.tone} size="md" />
              <View className="flex-1">
                <AppText weight="semibold" className="text-[14px] text-ink">
                  {merchant.name}
                </AppText>
                <AppText className="mt-0.5 text-[12px] text-ink-muted">{merchant.category}</AppText>
              </View>
              <ChevronRight color={palette.inkFaint} size={18} />
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <Sheet visible={galleryOpen} onClose={() => setGalleryOpen(false)}>
        <AppText weight="bold" className="text-[16px] text-ink">
          QR dari Galeri
        </AppText>
        <AppText className="mt-1 text-[12px] leading-4 text-ink-muted">
          Kami menemukan satu kode QRIS di galeri kamu.
        </AppText>
        <View className="mt-4 items-center">
          <View className="rounded-3xl border border-line bg-white p-4">
            <QrCode value={`merchant:${galleryMerchant.id}`} size={164} />
          </View>
          <AppText weight="bold" className="mt-3 text-[15px] text-ink">
            {galleryMerchant.name}
          </AppText>
          <AppText className="text-[12px] text-ink-muted">{galleryMerchant.category}</AppText>
        </View>
        <Button
          label={`Bayar ke ${galleryMerchant.name}`}
          size="lg"
          className="mt-5"
          onPress={() => {
            setGalleryOpen(false);
            openMerchant(galleryMerchant);
          }}
        />
      </Sheet>
    </View>
  );
}
