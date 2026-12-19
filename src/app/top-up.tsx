import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Landmark } from 'lucide-react-native';

import { AmountInput } from '@/components/ui/amount-input';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { FlowHeader } from '@/components/ui/flow-header';
import { IconTile } from '@/components/ui/icon-tile';
import { OptionRow } from '@/components/ui/option-row';
import { PinSheet } from '@/components/ui/pin-sheet';
import { Screen } from '@/components/ui/screen';
import { AmountSummary } from '@/components/wallet/amount-summary';
import { palette } from '@/constants/theme';
import { TOP_UP_METHODS } from '@/data/catalog';
import { useWallet } from '@/features/wallet/provider';
import { cx } from '@/lib/cx';
import { formatRupiah } from '@/lib/format';
import { hapticSelect } from '@/lib/haptics';
import { createId } from '@/lib/id';

const QUICK_AMOUNTS = [50_000, 100_000, 250_000, 500_000, 1_000_000];
const MIN_AMOUNT = 10_000;
const MAX_AMOUNT = 10_000_000;

export default function TopUpScreen() {
  const router = useRouter();
  const { state, dispatch } = useWallet();
  const [amount, setAmount] = useState(0);
  const [methodId, setMethodId] = useState(TOP_UP_METHODS[0].id);
  const [pinVisible, setPinVisible] = useState(false);

  const method = TOP_UP_METHODS.find((item) => item.id === methodId) ?? TOP_UP_METHODS[0];
  const tooLarge = amount > MAX_AMOUNT;
  const canContinue = amount >= MIN_AMOUNT && amount <= MAX_AMOUNT;

  const handleVerified = () => {
    setPinVisible(false);
    const id = createId('tr');
    dispatch({
      type: 'topup',
      id,
      createdAt: new Date().toISOString(),
      amount,
      method: method.name,
    });
    router.replace({ pathname: '/transaksi/[id]', params: { id, baru: '1' } });
  };

  return (
    <Screen>
      <FlowHeader title="Isi Saldo" subtitle="Top up saldo DANA kamu" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View className="flex-row items-center gap-3 rounded-2xl bg-canvas p-3.5">
            <IconTile icon="topup" tone="green" size="md" />
            <View className="flex-1">
              <AppText weight="semibold" className="text-[13px] text-ink">
                Masuk ke Saldo DANA
              </AppText>
              <AppText className="mt-0.5 text-[12px] text-ink-muted">
                Saldo saat ini {formatRupiah(state.balance)}
              </AppText>
            </View>
          </View>

          <AppText weight="bold" className="mb-4 mt-6 text-center text-[14px] text-ink">
            Nominal isi saldo
          </AppText>
          <AmountInput
            value={amount}
            onChange={setAmount}
            error={tooLarge ? 'Maksimal isi saldo Rp10.000.000.' : null}
          />
          <AppText className="mt-3 text-center text-[12px] text-ink-muted">
            Minimal Rp10.000 · Maksimal Rp10.000.000
          </AppText>

          <View className="mt-4 flex-row flex-wrap justify-between gap-y-2">
            {QUICK_AMOUNTS.map((value) => {
              const active = amount === value;
              return (
                <Pressable
                  key={value}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => {
                    hapticSelect();
                    setAmount(value);
                  }}
                  className={cx(
                    'h-10 w-[31%] items-center justify-center rounded-xl border',
                    active ? 'border-brand-500 bg-brand-50' : 'border-line bg-white',
                  )}>
                  <AppText weight="semibold" className={cx('text-[12px]', active ? 'text-brand-700' : 'text-ink-soft')}>
                    {formatRupiah(value)}
                  </AppText>
                </Pressable>
              );
            })}
          </View>

          <AppText weight="bold" className="mb-2 mt-7 text-[14px] text-ink">
            Metode isi saldo
          </AppText>
          <View className="gap-2">
            {TOP_UP_METHODS.map((item) => (
              <OptionRow
                key={item.id}
                selected={item.id === methodId}
                onPress={() => setMethodId(item.id)}
                title={item.name}
                description={item.detail}
                icon={<IconTile icon="topup" tone={item.tone} size="sm" />}
              />
            ))}
          </View>

          <AmountSummary
            className="mt-6"
            rows={[
              { label: 'Nominal', value: formatRupiah(amount) },
              { label: 'Biaya admin', value: 'Gratis' },
              { label: 'Metode', value: method.name },
            ]}
            totalLabel="Total bayar"
            totalValue={formatRupiah(amount)}
          />

          <View className="mt-4 flex-row items-start gap-2">
            <Landmark color={palette.inkFaint} size={14} />
            <AppText className="flex-1 text-[11px] leading-4 text-ink-faint">
              Nomor Virtual Account dibuat otomatis setelah konfirmasi PIN. Di demo ini saldo langsung
              bertambah tanpa transfer sungguhan.
            </AppText>
          </View>
        </ScrollView>

        <View className="border-t border-line px-5 pb-4 pt-3">
          <Button
            label="Lanjutkan"
            size="lg"
            disabled={!canContinue}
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
        subtitle={`Isi saldo via ${method.name}`}
      />
    </Screen>
  );
}
