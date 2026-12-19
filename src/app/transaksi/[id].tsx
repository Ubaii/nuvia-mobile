import { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Share, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Check, CircleCheck, Copy, ReceiptText, Share2, X } from 'lucide-react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { DetailRow } from '@/components/ui/detail-row';
import { EmptyState } from '@/components/ui/empty-state';
import { FlowHeader } from '@/components/ui/flow-header';
import { IconTile } from '@/components/ui/icon-tile';
import { Screen } from '@/components/ui/screen';
import { SuccessBadge } from '@/components/ui/success-badge';
import { palette } from '@/constants/theme';
import { useWallet } from '@/features/wallet/provider';
import { findTransaction } from '@/features/wallet/selectors';
import type { TransactionKind } from '@/features/wallet/types';
import { formatDateTime, formatRupiah, formatSignedRupiah } from '@/lib/format';
import { hapticTap } from '@/lib/haptics';

const KIND_LABEL: Record<TransactionKind, string> = {
  topup: 'Isi Saldo',
  transfer: 'Transfer Keluar',
  receive: 'Transfer Masuk',
  withdraw: 'Tarik Saldo',
  payment: 'Pembayaran Tagihan',
  qris: 'Pembayaran QRIS',
};

export default function TransaksiScreen() {
  const router = useRouter();
  const { id, baru } = useLocalSearchParams<{ id?: string; baru?: string }>();
  const { state } = useWallet();
  const transaction = findTransaction(state.transactions, id);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const goHome = () => {
    if (router.canGoBack()) {
      router.dismissTo('/');
    } else {
      router.replace('/');
    }
  };

  if (!transaction) {
    return (
      <Screen>
        <FlowHeader title="Detail Transaksi" />
        <EmptyState
          icon={ReceiptText}
          title="Transaksi tidak ditemukan"
          description="Transaksi ini mungkin sudah tidak tersedia."
          actionLabel="Kembali ke Beranda"
          onAction={goHome}
        />
      </Screen>
    );
  }

  const isNew = baru === '1';
  const isIncome = transaction.direction === 'in';
  const total = isIncome ? transaction.amount : transaction.amount + transaction.fee;

  const handleCopy = async () => {
    hapticTap();
    try {
      await Clipboard.setStringAsync(transaction.reference);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard tidak tersedia di sebagian browser; abaikan.
    }
  };

  const handleShare = async () => {
    hapticTap();
    try {
      await Share.share({
        message: `${transaction.title}\n${formatSignedRupiah(transaction.amount, transaction.direction)}\nStatus: Berhasil\nWaktu: ${formatDateTime(transaction.createdAt)}\nNo. Referensi: ${transaction.reference}`,
      });
    } catch {
      // Dialog berbagi ditutup atau tidak tersedia.
    }
  };

  return (
    <Screen>
      {isNew ? (
        <View className="flex-row items-center px-4 pb-2 pt-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Tutup"
            hitSlop={8}
            onPress={goHome}
            className="h-10 w-10 items-center justify-center rounded-full bg-canvas">
            <X color={palette.ink} size={21} />
          </Pressable>
        </View>
      ) : (
        <FlowHeader title="Detail Transaksi" />
      )}

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}>
        {isNew ? (
          <View className="items-center pt-3">
            <SuccessBadge />
            <AppText weight="bold" className="mt-4 text-[17px] text-ink">
              Transaksi Berhasil
            </AppText>
            <AppText
              weight="extrabold"
              className={isIncome ? 'mt-1 text-[30px] text-positive' : 'mt-1 text-[30px] text-ink'}>
              {formatSignedRupiah(transaction.amount, transaction.direction)}
            </AppText>
            <AppText className="mt-1 text-[13px] text-ink-muted">{transaction.title}</AppText>
          </View>
        ) : (
          <View className="items-center rounded-3xl bg-canvas px-4 py-5">
            <IconTile icon={transaction.icon} tone={transaction.tone} size="lg" shape="circle" />
            <AppText weight="bold" className="mt-3 text-[16px] text-ink">
              {transaction.title}
            </AppText>
            <AppText weight="extrabold" className="mt-1 text-[26px] text-ink">
              {formatSignedRupiah(transaction.amount, transaction.direction)}
            </AppText>
            <View
              style={{ backgroundColor: 'rgba(14, 159, 110, 0.1)' }}
              className="mt-2 flex-row items-center gap-1 rounded-full px-2.5 py-1">
              <CircleCheck color={palette.positive} size={13} />
              <AppText weight="semibold" className="text-[11px] text-positive">
                Berhasil
              </AppText>
            </View>
          </View>
        )}

        <View className="mt-5 rounded-3xl border border-line bg-white p-4">
          <DetailRow label="Waktu" value={formatDateTime(transaction.createdAt)} />
          <DetailRow label="Jenis" value={KIND_LABEL[transaction.kind]} />
          {transaction.method ? <DetailRow label="Metode" value={transaction.method} /> : null}
          {transaction.details.map((item) => (
            <DetailRow key={item.label} label={item.label} value={item.value} />
          ))}
          {transaction.note ? <DetailRow label="Catatan" value={transaction.note} /> : null}
          <DetailRow
            label="Biaya"
            value={transaction.fee > 0 ? formatRupiah(transaction.fee) : 'Gratis'}
            valueClassName={transaction.fee === 0 ? 'text-positive' : undefined}
          />
          <View className="my-2 h-px bg-line" />
          <DetailRow label="Total" value={formatRupiah(total)} emphasize />
        </View>

        <View className="mt-4 flex-row items-center justify-between rounded-2xl bg-canvas px-4 py-3">
          <View className="flex-1 pr-3">
            <AppText className="text-[11px] text-ink-muted">Nomor Referensi</AppText>
            <AppText weight="semibold" className="mt-0.5 text-[13px] text-ink">
              {transaction.reference}
            </AppText>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Salin nomor referensi"
            hitSlop={6}
            onPress={() => {
              void handleCopy();
            }}
            className="h-9 w-9 items-center justify-center rounded-full bg-white">
            {copied ? (
              <Check color={palette.positive} size={17} />
            ) : (
              <Copy color={palette.inkSoft} size={16} />
            )}
          </Pressable>
        </View>

        <View className="mt-5 gap-3">
          {isNew ? (
            <Button label="Selesai" size="lg" onPress={goHome} />
          ) : null}
          <Button
            label="Bagikan Bukti Transaksi"
            variant="secondary"
            size={isNew ? 'md' : 'lg'}
            icon={<Share2 color={palette.brand600} size={17} />}
            onPress={() => {
              void handleShare();
            }}
          />
        </View>
      </ScrollView>
    </Screen>
  );
}
