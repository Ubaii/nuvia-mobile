import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { History } from 'lucide-react-native';

import { AppText } from '@/components/ui/app-text';
import { EmptyState } from '@/components/ui/empty-state';
import { Screen } from '@/components/ui/screen';
import { SearchInput } from '@/components/ui/search-input';
import { TransactionRow } from '@/components/wallet/transaction-row';
import { useWallet } from '@/features/wallet/provider';
import { getMonthlySummary, groupTransactionsByDay } from '@/features/wallet/selectors';
import { cx } from '@/lib/cx';
import { formatRupiah } from '@/lib/format';
import { hapticSelect } from '@/lib/haptics';
import { useTabBarSpace } from '@/lib/layout';

type Filter = 'all' | 'in' | 'out';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'in', label: 'Pemasukan' },
  { key: 'out', label: 'Pengeluaran' },
];

export default function RiwayatScreen() {
  const tabSpace = useTabBarSpace();
  const { state } = useWallet();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const summary = useMemo(() => getMonthlySummary(state.transactions), [state.transactions]);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return state.transactions.filter((transaction) => {
      if (filter !== 'all' && transaction.direction !== filter) return false;
      if (!keyword) return true;
      return `${transaction.title} ${transaction.subtitle} ${transaction.reference}`
        .toLowerCase()
        .includes(keyword);
    });
  }, [state.transactions, filter, query]);

  const groups = useMemo(() => groupTransactionsByDay(filtered), [filtered]);
  const hasActiveFilter = filter !== 'all' || query.trim().length > 0;

  return (
    <Screen className="bg-canvas">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: tabSpace }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View className="px-5 pt-4">
          <AppText weight="extrabold" className="text-[22px] text-ink">
            Riwayat Transaksi
          </AppText>

          <View className="mt-4 flex-row gap-3">
            <View className="flex-1 rounded-2xl bg-white p-4">
              <AppText className="text-[11px] text-ink-muted">Pemasukan bulan ini</AppText>
              <AppText weight="bold" className="mt-1 text-[15px] text-positive">
                +{formatRupiah(summary.income)}
              </AppText>
            </View>
            <View className="flex-1 rounded-2xl bg-white p-4">
              <AppText className="text-[11px] text-ink-muted">Pengeluaran bulan ini</AppText>
              <AppText weight="bold" className="mt-1 text-[15px] text-ink">
                -{formatRupiah(summary.expense)}
              </AppText>
            </View>
          </View>

          <SearchInput
            className="mt-4"
            value={query}
            onChangeText={setQuery}
            placeholder="Cari transaksi atau referensi"
          />

          <View className="mt-3 flex-row gap-2">
            {FILTERS.map((item) => {
              const active = filter === item.key;
              return (
                <Pressable
                  key={item.key}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => {
                    hapticSelect();
                    setFilter(item.key);
                  }}
                  className={cx(
                    'h-9 items-center justify-center rounded-full px-4',
                    active ? 'bg-brand-500' : 'border border-line bg-white',
                  )}>
                  <AppText weight="semibold" className={cx('text-[12px]', active ? 'text-white' : 'text-ink-soft')}>
                    {item.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="mt-4 gap-4 px-5">
          {groups.length === 0 ? (
            <EmptyState
              icon={History}
              title={hasActiveFilter ? 'Transaksi tidak ditemukan' : 'Belum ada transaksi'}
              description={
                hasActiveFilter
                  ? 'Coba kata kunci atau filter lain.'
                  : 'Transaksi yang kamu lakukan akan muncul di sini.'
              }
              actionLabel={hasActiveFilter ? 'Hapus filter' : undefined}
              onAction={
                hasActiveFilter
                  ? () => {
                      setQuery('');
                      setFilter('all');
                    }
                  : undefined
              }
            />
          ) : (
            groups.map((group) => (
              <View key={group.key}>
                <AppText weight="semibold" className="mb-2 ml-1 text-[12px] text-ink-muted">
                  {group.label}
                </AppText>
                <View className="rounded-3xl bg-white px-4">
                  {group.items.map((transaction, index) => (
                    <TransactionRow
                      key={transaction.id}
                      transaction={transaction}
                      divider={index < group.items.length - 1}
                    />
                  ))}
                </View>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}
