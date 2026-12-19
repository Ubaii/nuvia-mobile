import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AppText } from '@/components/ui/app-text';
import { IconTile } from '@/components/ui/icon-tile';
import type { Transaction } from '@/features/wallet/types';
import { cx } from '@/lib/cx';
import { formatSignedRupiah, formatTime } from '@/lib/format';

type TransactionRowProps = {
  transaction: Transaction;
  divider?: boolean;
};

export function TransactionRow({ transaction, divider = false }: TransactionRowProps) {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${transaction.title}, ${formatSignedRupiah(transaction.amount, transaction.direction)}`}
      onPress={() =>
        router.push({ pathname: '/transaksi/[id]', params: { id: transaction.id } })
      }
      style={({ pressed }) => (pressed ? { opacity: 0.65 } : undefined)}
      className={cx('flex-row items-center gap-3 py-3', divider && 'border-b border-line')}>
      <IconTile icon={transaction.icon} tone={transaction.tone} size="md" />
      <View className="flex-1">
        <AppText weight="semibold" className="text-[14px] text-ink" numberOfLines={1}>
          {transaction.title}
        </AppText>
        <AppText className="mt-0.5 text-[12px] text-ink-muted" numberOfLines={1}>
          {transaction.subtitle}
        </AppText>
      </View>
      <View className="items-end">
        <AppText
          weight="bold"
          className={cx('text-[14px]', transaction.direction === 'in' ? 'text-positive' : 'text-ink')}>
          {formatSignedRupiah(transaction.amount, transaction.direction)}
        </AppText>
        <AppText className="mt-0.5 text-[11px] text-ink-faint">{formatTime(transaction.createdAt)}</AppText>
      </View>
    </Pressable>
  );
}
