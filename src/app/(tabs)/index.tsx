import { Pressable, ScrollView, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  Banknote,
  Bell,
  ChevronRight,
  Eye,
  EyeOff,
  HandCoins,
  Plus,
  QrCode,
  Search,
  Send,
  Star,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/app-text';
import { EmptyState } from '@/components/ui/empty-state';
import { IconButton } from '@/components/ui/icon-button';
import { SectionHeader } from '@/components/ui/section-header';
import { AllServicesTile, ServiceTile } from '@/components/ui/service-tile';
import { PromoCarousel } from '@/components/wallet/promo-carousel';
import { TransactionRow } from '@/components/wallet/transaction-row';
import { gradients, palette } from '@/constants/theme';
import { HOME_SERVICE_SLUGS, getService } from '@/data/catalog';
import { useWallet } from '@/features/wallet/provider';
import { formatNumber, formatRupiah, initialsOf } from '@/lib/format';
import { useTabBarSpace } from '@/lib/layout';

const QUICK_ACTIONS = [
  { label: 'Isi Saldo', icon: Plus, href: '/top-up' },
  { label: 'Kirim', icon: Send, href: '/transfer' },
  { label: 'Minta', icon: HandCoins, href: '/minta' },
  { label: 'Tarik', icon: Banknote, href: '/tarik' },
] as const;

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const tabSpace = useTabBarSpace();
  const { state, dispatch, unreadCount } = useWallet();

  const hidden = state.balanceHidden;
  const recent = state.transactions.slice(0, 3);

  return (
    <View className="flex-1 bg-canvas">
      <StatusBar style="light" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: tabSpace }}
        showsVerticalScrollIndicator={false}
        bounces={false}>
        <LinearGradient
          colors={gradients.brand}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: insets.top + 12,
            paddingBottom: 24,
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
          }}>
          <View className="px-5">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <View className="h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/20">
                  <AppText weight="bold" className="text-[14px] text-white">
                    {initialsOf(state.user.name)}
                  </AppText>
                </View>
                <View>
                  <AppText className="text-[12px] text-white/80">Selamat datang,</AppText>
                  <AppText weight="bold" className="text-[15px] text-white">
                    {state.user.name}
                  </AppText>
                </View>
              </View>
              <View className="flex-row items-center gap-2">
                <IconButton
                  icon={QrCode}
                  label="Kode saya"
                  variant="glass"
                  onPress={() => router.push('/minta')}
                />
                <IconButton
                  icon={Bell}
                  label="Notifikasi"
                  variant="glass"
                  badge={unreadCount}
                  onPress={() => router.push('/notifikasi')}
                />
              </View>
            </View>

            <View className="mt-4 flex-row items-center justify-between">
              <AppText weight="extrabold" className="text-[22px] text-white">
                dana
              </AppText>
              <View className="rounded-full bg-white/15 px-3 py-1">
                <AppText weight="semibold" className="text-[10px] text-white">
                  {state.user.tier}
                </AppText>
              </View>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Cari layanan"
              onPress={() => router.push('/layanan')}
              style={({ pressed }) => (pressed ? { opacity: 0.75 } : undefined)}
              className="mt-4 h-11 flex-row items-center rounded-full bg-white/15 px-4">
              <Search color={palette.white} size={17} />
              <AppText className="ml-2 text-[13px] text-white/85">Mau bayar apa hari ini?</AppText>
            </Pressable>

            <View
              className="mt-4 rounded-3xl bg-white p-5"
              style={{ boxShadow: '0 10px 24px rgba(8, 47, 82, 0.16)' }}>
              <View className="flex-row items-start justify-between">
                <View>
                  <View className="flex-row items-center gap-1.5">
                    <AppText weight="medium" className="text-[13px] text-ink-muted">
                      Saldo DANA
                    </AppText>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={hidden ? 'Tampilkan saldo' : 'Sembunyikan saldo'}
                      hitSlop={10}
                      onPress={() => dispatch({ type: 'toggleBalance' })}
                      className="p-0.5">
                      {hidden ? (
                        <EyeOff color={palette.inkMuted} size={16} />
                      ) : (
                        <Eye color={palette.inkMuted} size={16} />
                      )}
                    </Pressable>
                  </View>
                  <AppText weight="extrabold" className="mt-1 text-[28px] leading-9 text-ink">
                    {hidden ? 'Rp••••••••' : formatRupiah(state.balance)}
                  </AppText>
                </View>
                <View className="flex-row items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1.5">
                  <Star color={palette.brand500} fill={palette.brand500} size={12} />
                  <AppText weight="semibold" className="text-[11px] text-brand-700">
                    {formatNumber(state.points)} poin
                  </AppText>
                </View>
              </View>
              <View className="mt-4 h-px bg-line" />
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Lihat riwayat transaksi"
                onPress={() => router.push('/riwayat')}
                className="mt-3 flex-row items-center justify-between py-0.5">
                <AppText weight="medium" className="text-[13px] text-ink-soft">
                  Lihat riwayat transaksi
                </AppText>
                <ChevronRight color={palette.inkFaint} size={18} />
              </Pressable>
            </View>

            <View className="mt-5 flex-row justify-between">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <Pressable
                    key={action.label}
                    accessibilityRole="button"
                    accessibilityLabel={action.label}
                    onPress={() => router.push(action.href)}
                    style={({ pressed }) => (pressed ? { opacity: 0.7 } : undefined)}
                    className="w-[23%] items-center">
                    <View className="h-12 w-12 items-center justify-center rounded-full bg-white">
                      <Icon color={palette.brand600} size={22} strokeWidth={2.2} />
                    </View>
                    <AppText weight="semibold" className="mt-1.5 text-[11px] text-white">
                      {action.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </LinearGradient>

        <View className="px-5 pt-5">
          <SectionHeader title="Layanan" actionLabel="Semua layanan" onAction={() => router.push('/layanan')} />
          <View className="mt-3 flex-row flex-wrap rounded-3xl bg-white px-1 pb-1 pt-4">
            {HOME_SERVICE_SLUGS.map((slug) => {
              const service = getService(slug);
              if (!service) return null;
              return (
                <View key={slug} className="mb-3 w-1/4 items-center">
                  <ServiceTile
                    name={service.tileName}
                    icon={service.icon}
                    tone={service.tone}
                    onPress={() => router.push({ pathname: '/layanan/[slug]', params: { slug: service.slug } })}
                  />
                </View>
              );
            })}
            <View className="mb-3 w-1/4 items-center">
              <AllServicesTile onPress={() => router.push('/layanan')} />
            </View>
          </View>
        </View>

        <View className="mt-6">
          <View className="px-5">
            <SectionHeader title="Promo pilihan" actionLabel="Lihat semua" onAction={() => router.push('/promo')} />
          </View>
          <View className="mt-3">
            <PromoCarousel onPressPromo={() => router.push('/promo')} />
          </View>
        </View>

        <View className="mt-6 px-5">
          <SectionHeader title="Transaksi terakhir" actionLabel="Lihat semua" onAction={() => router.push('/riwayat')} />
          <View className="mt-3 rounded-3xl bg-white px-4">
            {recent.length > 0 ? (
              recent.map((transaction, index) => (
                <TransactionRow
                  key={transaction.id}
                  transaction={transaction}
                  divider={index < recent.length - 1}
                />
              ))
            ) : (
              <EmptyState
                title="Belum ada transaksi"
                description="Transaksi yang kamu lakukan akan muncul di sini."
              />
            )}
          </View>
        </View>

        <AppText className="mt-6 px-8 text-center text-[11px] leading-4 text-ink-faint">
          Aplikasi demo pembelajaran. Semua transaksi adalah simulasi lokal.
        </AppText>
      </ScrollView>
    </View>
  );
}
