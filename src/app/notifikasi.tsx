import { Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell } from 'lucide-react-native';

import { AppText } from '@/components/ui/app-text';
import { EmptyState } from '@/components/ui/empty-state';
import { FlowHeader } from '@/components/ui/flow-header';
import { IconTile } from '@/components/ui/icon-tile';
import { Screen } from '@/components/ui/screen';
import { useWallet } from '@/features/wallet/provider';
import type { AppNotification } from '@/features/wallet/types';
import { cx } from '@/lib/cx';
import { formatRelative } from '@/lib/format';
import { hapticTap } from '@/lib/haptics';

export default function NotifikasiScreen() {
  const router = useRouter();
  const { state, dispatch, unreadCount } = useWallet();
  const notifications = state.notifications;

  const handlePress = (item: AppNotification) => {
    hapticTap();
    if (!item.read) dispatch({ type: 'markRead', id: item.id });
    const transactionId = item.id.startsWith('ntf_') ? item.id.slice(4) : null;
    if (transactionId && state.transactions.some((transaction) => transaction.id === transactionId)) {
      router.push({ pathname: '/transaksi/[id]', params: { id: transactionId } });
    }
  };

  return (
    <Screen>
      <FlowHeader
        title="Notifikasi"
        right={
          unreadCount > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Tandai semua notifikasi sudah dibaca"
              hitSlop={8}
              onPress={() => {
                hapticTap();
                dispatch({ type: 'markAllRead' });
              }}
              className="py-2 pl-3">
              <AppText weight="semibold" className="text-[12px] text-brand-600">
                Tandai semua
              </AppText>
            </Pressable>
          ) : undefined
        }
      />

      {notifications.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="Belum ada notifikasi"
          description="Info transaksi dan promo akan muncul di sini."
        />
      ) : (
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}>
          {notifications.map((item, index) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={`${item.read ? '' : 'Belum dibaca. '}${item.title}`}
              onPress={() => handlePress(item)}
              style={({ pressed }) => (pressed ? { opacity: 0.65 } : undefined)}
              className={cx(
                'flex-row gap-3 py-3.5',
                index < notifications.length - 1 && 'border-b border-line',
              )}>
              <IconTile icon={item.icon} tone={item.tone} size="md" />
              <View className="flex-1">
                <View className="flex-row items-center gap-2">
                  <AppText
                    weight={item.read ? 'medium' : 'bold'}
                    className="flex-1 text-[14px] text-ink"
                    numberOfLines={1}>
                    {item.title}
                  </AppText>
                  {item.read ? null : <View className="h-2 w-2 rounded-full bg-brand-500" />}
                </View>
                <AppText className="mt-0.5 text-[12px] leading-5 text-ink-soft">{item.body}</AppText>
                <AppText className="mt-1 text-[11px] text-ink-faint">
                  {formatRelative(item.createdAt)}
                </AppText>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </Screen>
  );
}
