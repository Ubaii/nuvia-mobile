import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Bell,
  ChevronRight,
  CircleHelp,
  History,
  Info,
  LayoutGrid,
  Lock,
  QrCode,
  RotateCcw,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { gradients, palette, tonePalette, type Tone } from '@/constants/theme';
import { useWallet } from '@/features/wallet/provider';
import { cx } from '@/lib/cx';
import { formatNumber, formatPhone, formatRupiah, initialsOf } from '@/lib/format';
import { hapticTap } from '@/lib/haptics';
import { useTabBarSpace } from '@/lib/layout';

type MenuRowProps = {
  icon: LucideIcon;
  label: string;
  onPress: () => void;
  tone?: Tone;
  badge?: number;
  danger?: boolean;
  last?: boolean;
};

function MenuRow({ icon: Icon, label, onPress, tone = 'blue', badge = 0, danger = false, last = false }: MenuRowProps) {
  const colors = tonePalette[tone];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => {
        hapticTap();
        onPress();
      }}
      style={({ pressed }) => (pressed ? { opacity: 0.65 } : undefined)}
      className={cx('flex-row items-center gap-3 py-3', !last && 'border-b border-line')}>
      <View
        style={{ backgroundColor: colors.bg }}
        className="h-9 w-9 items-center justify-center rounded-xl">
        <Icon color={colors.solid} size={18} />
      </View>
      <AppText weight="medium" className={cx('flex-1 text-[14px]', danger ? 'text-negative' : 'text-ink')}>
        {label}
      </AppText>
      {badge > 0 ? (
        <View className="rounded-full bg-negative px-2 py-0.5">
          <AppText weight="bold" className="text-[10px] text-white">
            {badge}
          </AppText>
        </View>
      ) : null}
      <ChevronRight color={palette.inkFaint} size={18} />
    </Pressable>
  );
}

export default function SayaScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabSpace = useTabBarSpace();
  const { state, unreadCount, resetWallet } = useWallet();
  const [dialog, setDialog] = useState<'about' | 'help' | 'reset' | null>(null);

  const showAbout = () => setDialog('about');
  const showHelp = () => setDialog('help');
  const confirmReset = () => setDialog('reset');

  const handleReset = () => {
    setDialog(null);
    resetWallet();
    router.replace('/');
  };

  return (
    <View className="flex-1 bg-canvas">
      <StatusBar style="light" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: tabSpace }}
        showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={gradients.brand}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: insets.top + 16,
            paddingBottom: 40,
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
          }}>
          <View className="px-5">
            <View className="flex-row items-center justify-between">
              <AppText weight="bold" className="text-[16px] text-white">
                Profil Saya
              </AppText>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Notifikasi"
                hitSlop={8}
                onPress={() => router.push('/notifikasi')}
                className="h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <Bell color="#FFFFFF" size={19} />
              </Pressable>
            </View>

            <View className="mt-5 flex-row items-center gap-4">
              <View className="h-16 w-16 items-center justify-center rounded-full border-2 border-white/35 bg-white/20">
                <AppText weight="extrabold" className="text-[20px] text-white">
                  {initialsOf(state.user.name)}
                </AppText>
              </View>
              <View className="flex-1">
                <AppText weight="bold" className="text-[18px] text-white">
                  {state.user.name}
                </AppText>
                <AppText className="mt-0.5 text-[13px] text-white/80">
                  {formatPhone(state.user.phone)}
                </AppText>
                <View className="mt-1.5 flex-row items-center gap-1 self-start rounded-full bg-white/20 px-2.5 py-1">
                  <ShieldCheck color="#FFFFFF" size={12} />
                  <AppText weight="semibold" className="text-[10px] text-white">
                    {state.user.tier}
                  </AppText>
                </View>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View className="-mt-5 px-5">
          <View
            className="flex-row rounded-3xl bg-white p-4"
            style={{ boxShadow: '0 8px 20px rgba(8, 47, 82, 0.1)' }}>
            <View className="flex-1">
              <AppText className="text-[11px] text-ink-muted">Saldo DANA</AppText>
              <AppText weight="bold" className="mt-1 text-[16px] text-ink">
                {state.balanceHidden ? 'Rp••••••' : formatRupiah(state.balance)}
              </AppText>
            </View>
            <View className="mx-4 w-px bg-line" />
            <View className="flex-1">
              <AppText className="text-[11px] text-ink-muted">DANA Poin</AppText>
              <AppText weight="bold" className="mt-1 text-[16px] text-ink">
                {formatNumber(state.points)} poin
              </AppText>
            </View>
          </View>
        </View>

        <View className="mt-5 px-5">
          <AppText weight="bold" className="mb-2 ml-1 text-[12px] text-ink-muted">
            Akun
          </AppText>
          <View className="rounded-3xl bg-white px-4">
            <MenuRow icon={Lock} label="Ubah PIN" tone="blue" onPress={() => router.push('/ubah-pin')} />
            <MenuRow icon={QrCode} label="Kode Saya" tone="violet" onPress={() => router.push('/minta')} />
            <MenuRow
              icon={Bell}
              label="Notifikasi"
              tone="amber"
              badge={unreadCount}
              last
              onPress={() => router.push('/notifikasi')}
            />
          </View>
        </View>

        <View className="mt-5 px-5">
          <AppText weight="bold" className="mb-2 ml-1 text-[12px] text-ink-muted">
            Transaksi
          </AppText>
          <View className="rounded-3xl bg-white px-4">
            <MenuRow icon={History} label="Riwayat Transaksi" tone="cyan" onPress={() => router.push('/riwayat')} />
            <MenuRow icon={LayoutGrid} label="Semua Layanan" tone="slate" last onPress={() => router.push('/layanan')} />
          </View>
        </View>

        <View className="mt-5 px-5">
          <AppText weight="bold" className="mb-2 ml-1 text-[12px] text-ink-muted">
            Lainnya
          </AppText>
          <View className="rounded-3xl bg-white px-4">
            <MenuRow icon={Info} label="Tentang Aplikasi" tone="blue" onPress={showAbout} />
            <MenuRow icon={CircleHelp} label="Bantuan" tone="green" onPress={showHelp} />
            <MenuRow icon={RotateCcw} label="Reset Data Demo" tone="rose" danger last onPress={confirmReset} />
          </View>
        </View>

        <AppText className="mt-6 text-center text-[11px] text-ink-faint">
          DANA Clone v1.0.0 · Aplikasi demo pembelajaran
        </AppText>
      </ScrollView>

      <Sheet visible={dialog !== null} onClose={() => setDialog(null)}>
        {dialog === 'about' ? (
          <View>
            <View className="self-start rounded-full bg-brand-50 px-3 py-1">
              <AppText weight="bold" className="text-[11px] text-brand-700">
                Versi 1.0.0
              </AppText>
            </View>
            <AppText weight="extrabold" className="mt-2 text-[19px] text-ink">
              Tentang Aplikasi
            </AppText>
            <AppText className="mt-2 text-[13px] leading-5 text-ink-soft">
              DANA Clone adalah aplikasi demo pembelajaran yang dibuat dengan React Native, Expo, dan
              NativeWind untuk mempelajari alur dompet digital.
            </AppText>
            <AppText className="mt-2 text-[13px] leading-5 text-ink-soft">
              Aplikasi ini bukan produk resmi DANA dan tidak terafiliasi dengan PT Espay Debit Indonesia
              Koe. Semua saldo, transaksi, dan promo adalah simulasi lokal yang tersimpan di perangkat.
            </AppText>
            <Button label="Tutup" size="lg" className="mt-5" onPress={() => setDialog(null)} />
          </View>
        ) : null}

        {dialog === 'help' ? (
          <View>
            <AppText weight="extrabold" className="text-[19px] text-ink">
              Bantuan
            </AppText>
            <View className="mt-3 gap-3">
              <View className="rounded-2xl bg-canvas p-4">
                <AppText weight="semibold" className="text-[13px] text-ink">
                  PIN demo
                </AppText>
                <AppText className="mt-1 text-[13px] leading-5 text-ink-soft">
                  Gunakan PIN 123456 untuk mengonfirmasi setiap transaksi. PIN bisa diganti lewat menu Ubah
                  PIN.
                </AppText>
              </View>
              <View className="rounded-2xl bg-canvas p-4">
                <AppText weight="semibold" className="text-[13px] text-ink">
                  Penyimpanan data
                </AppText>
                <AppText className="mt-1 text-[13px] leading-5 text-ink-soft">
                  Saldo, riwayat, dan notifikasi tersimpan otomatis di perangkat. Gunakan Reset Data Demo
                  untuk mengembalikan semuanya ke kondisi awal.
                </AppText>
              </View>
            </View>
            <Button label="Tutup" size="lg" className="mt-5" onPress={() => setDialog(null)} />
          </View>
        ) : null}

        {dialog === 'reset' ? (
          <View>
            <View className="self-start rounded-full px-3 py-1" style={{ backgroundColor: '#FFECEF' }}>
              <AppText weight="bold" className="text-[11px] text-negative">
                Konfirmasi
              </AppText>
            </View>
            <AppText weight="extrabold" className="mt-2 text-[19px] text-ink">
              Reset Data Demo?
            </AppText>
            <AppText className="mt-2 text-[13px] leading-5 text-ink-soft">
              Saldo, riwayat transaksi, notifikasi, dan PIN akan dikembalikan ke kondisi awal. Tindakan ini
              tidak bisa dibatalkan.
            </AppText>
            <View className="mt-5 flex-row gap-3">
              <Button label="Batal" variant="secondary" className="flex-1" onPress={() => setDialog(null)} />
              <Button label="Reset" variant="danger" className="flex-1" onPress={handleReset} />
            </View>
          </View>
        ) : null}
      </Sheet>
    </View>
  );
}
