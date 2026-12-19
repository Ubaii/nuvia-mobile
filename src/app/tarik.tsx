import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AmountInput } from '@/components/ui/amount-input';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { DetailRow } from '@/components/ui/detail-row';
import { FlowHeader } from '@/components/ui/flow-header';
import { IconTile } from '@/components/ui/icon-tile';
import { OptionRow } from '@/components/ui/option-row';
import { PinSheet } from '@/components/ui/pin-sheet';
import { Screen } from '@/components/ui/screen';
import { Sheet } from '@/components/ui/sheet';
import { SAVED_BANK_ACCOUNTS } from '@/data/catalog';
import { useWallet } from '@/features/wallet/provider';
import { formatRupiah, maskTail } from '@/lib/format';
import { createId } from '@/lib/id';

const MIN_AMOUNT = 10_000;

export default function TarikScreen() {
  const router = useRouter();
  const { state, dispatch } = useWallet();
  const [accountId, setAccountId] = useState(SAVED_BANK_ACCOUNTS[0].id);
  const [amount, setAmount] = useState(0);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pinVisible, setPinVisible] = useState(false);

  const account = SAVED_BANK_ACCOUNTS.find((item) => item.id === accountId) ?? SAVED_BANK_ACCOUNTS[0];
  const insufficient = amount > state.balance;
  const canContinue = amount >= MIN_AMOUNT && !insufficient;

  const handleVerified = () => {
    setPinVisible(false);
    const id = createId('tr');
    dispatch({
      type: 'withdraw',
      id,
      createdAt: new Date().toISOString(),
      amount,
      bankName: account.bank,
      accountNumber: account.accountNumber,
    });
    router.replace({ pathname: '/transaksi/[id]', params: { id, baru: '1' } });
  };

  return (
    <Screen>
      <FlowHeader title="Tarik Saldo" subtitle="Kirim saldo ke rekening bank" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <AppText weight="bold" className="mb-2 mt-1 text-[14px] text-ink">
            Rekening tujuan
          </AppText>
          <View className="gap-2">
            {SAVED_BANK_ACCOUNTS.map((item) => (
              <OptionRow
                key={item.id}
                selected={item.id === accountId}
                onPress={() => setAccountId(item.id)}
                title={`Bank ${item.bank}`}
                description={`${item.holder} · ${maskTail(item.accountNumber)}`}
                icon={<IconTile icon="withdraw" tone={item.tone} size="sm" />}
              />
            ))}
          </View>

          <AppText weight="bold" className="mb-4 mt-7 text-center text-[14px] text-ink">
            Nominal yang ditarik
          </AppText>
          <AmountInput
            value={amount}
            onChange={setAmount}
            error={insufficient ? 'Saldo tidak cukup untuk penarikan ini.' : null}
          />
          <AppText className="mt-3 text-center text-[12px] text-ink-muted">
            Minimal Rp10.000 · Saldo DANA {formatRupiah(state.balance)}
          </AppText>

          {canContinue ? (
            <View className="mt-4 flex-row items-center justify-between rounded-2xl bg-brand-50 px-4 py-3">
              <AppText className="text-[12px] text-ink-soft">Sisa saldo setelah penarikan</AppText>
              <AppText weight="bold" className="text-[13px] text-brand-700">
                {formatRupiah(state.balance - amount)}
              </AppText>
            </View>
          ) : null}

          <AppText className="mt-4 text-[11px] leading-4 text-ink-faint">
            Penarikan ke rekening bank tidak dikenakan biaya admin. Di demo ini dana tidak benar-benar
            dikirim ke bank.
          </AppText>
        </ScrollView>

        <View className="border-t border-line px-5 pb-4 pt-3">
          <Button
            label="Lanjutkan"
            size="lg"
            disabled={!canContinue}
            onPress={() => {
              Keyboard.dismiss();
              setConfirmOpen(true);
            }}
          />
        </View>
      </KeyboardAvoidingView>

      <Sheet visible={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <AppText weight="bold" className="text-center text-[17px] text-ink">
          Konfirmasi Penarikan
        </AppText>
        <View className="mt-4 rounded-3xl bg-canvas p-4">
          <DetailRow label="Bank Tujuan" value={`Bank ${account.bank}`} />
          <DetailRow label="Nomor Rekening" value={maskTail(account.accountNumber)} />
          <DetailRow label="Nama Pemilik" value={account.holder} />
          <DetailRow label="Nominal" value={formatRupiah(amount)} />
          <DetailRow label="Biaya" value="Gratis" valueClassName="text-positive" />
          <View className="my-2 h-px bg-line" />
          <DetailRow label="Total" value={formatRupiah(amount)} emphasize />
        </View>

        <View className="mt-5 flex-row gap-3">
          <Button label="Ubah" variant="secondary" className="flex-1" onPress={() => setConfirmOpen(false)} />
          <Button
            label="Konfirmasi"
            className="flex-1"
            onPress={() => {
              setConfirmOpen(false);
              setPinVisible(true);
            }}
          />
        </View>
      </Sheet>

      <PinSheet
        visible={pinVisible}
        onClose={() => setPinVisible(false)}
        onVerified={handleVerified}
        amountLabel={formatRupiah(amount)}
        subtitle={`Tarik ke Bank ${account.bank}`}
      />
    </Screen>
  );
}
