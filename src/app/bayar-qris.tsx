import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { QrCode, ShieldCheck } from 'lucide-react-native';

import { AmountInput } from '@/components/ui/amount-input';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { FlowHeader } from '@/components/ui/flow-header';
import { IconTile } from '@/components/ui/icon-tile';
import { PinSheet } from '@/components/ui/pin-sheet';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { palette } from '@/constants/theme';
import { getMerchant } from '@/data/catalog';
import { useWallet } from '@/features/wallet/provider';
import { formatRupiah } from '@/lib/format';
import { createId } from '@/lib/id';

export default function BayarQrisScreen() {
  const router = useRouter();
  const { merchant: merchantParam } = useLocalSearchParams<{ merchant?: string }>();
  const merchant = getMerchant(merchantParam);
  const { state, dispatch } = useWallet();
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState('');
  const [pinVisible, setPinVisible] = useState(false);

  if (!merchant) {
    return (
      <Screen>
        <FlowHeader title="Bayar QRIS" />
        <EmptyState
          icon={QrCode}
          title="Merchant tidak ditemukan"
          description="Kode QR mungkin sudah tidak berlaku."
          actionLabel="Kembali"
          onAction={() => router.back()}
        />
      </Screen>
    );
  }

  const insufficient = amount > state.balance;
  const amountError =
    amount > 0 && amount < 1000
      ? 'Minimal pembayaran Rp1.000.'
      : insufficient
        ? 'Saldo tidak cukup untuk pembayaran ini.'
        : null;
  const canPay = amount >= 1000 && !insufficient;

  const handleVerified = () => {
    setPinVisible(false);
    const id = createId('tr');
    dispatch({
      type: 'qris',
      id,
      createdAt: new Date().toISOString(),
      amount,
      merchantName: merchant.name,
      merchantCategory: merchant.category,
      note,
    });
    router.replace({ pathname: '/transaksi/[id]', params: { id, baru: '1' } });
  };

  return (
    <Screen>
      <FlowHeader title="Bayar QRIS" subtitle="Konfirmasi pembayaran merchant" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View className="mt-1 items-center rounded-3xl bg-canvas px-4 py-5">
            <IconTile icon="qris" tone={merchant.tone} size="lg" shape="circle" />
            <AppText weight="bold" className="mt-3 text-[17px] text-ink">
              {merchant.name}
            </AppText>
            <AppText className="mt-0.5 text-[12px] text-ink-muted">{merchant.category}</AppText>
            <View
              style={{ backgroundColor: 'rgba(14, 159, 110, 0.1)' }}
              className="mt-2.5 flex-row items-center gap-1 rounded-full px-2.5 py-1">
              <ShieldCheck color={palette.positive} size={12} />
              <AppText weight="semibold" className="text-[10px] text-positive">
                Merchant QRIS terdaftar
              </AppText>
            </View>
          </View>

          <AppText weight="semibold" className="mb-3 mt-6 text-center text-[13px] text-ink-soft">
            Masukkan nominal pembayaran
          </AppText>
          <AmountInput value={amount} onChange={setAmount} autoFocus error={amountError} />
          <AppText className="mt-3 text-center text-[12px] text-ink-muted">
            Saldo DANA: {formatRupiah(state.balance)}
          </AppText>

          <TextField
            containerClassName="mt-6"
            label="Catatan (opsional)"
            placeholder="Contoh: makan siang"
            value={note}
            onChangeText={setNote}
            maxLength={40}
          />
        </ScrollView>

        <View className="border-t border-line px-5 pb-4 pt-3">
          <Button
            label="Bayar Sekarang"
            size="lg"
            disabled={!canPay}
            onPress={() => {
              Keyboard.dismiss();
              setPinVisible(true);
            }}
          />
        </View>
      </KeyboardAvoidingView>

      <PinSheet
        visible={pinVisible}
        onClose={() => setPinVisible(false)}
        onVerified={handleVerified}
        amountLabel={formatRupiah(amount)}
        subtitle={`Bayar di ${merchant.name}`}
      />
    </Screen>
  );
}
