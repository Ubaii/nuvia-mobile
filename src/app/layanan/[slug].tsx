import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ReceiptText } from 'lucide-react-native';

import { AmountSummary } from '@/components/wallet/amount-summary';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { FlowHeader } from '@/components/ui/flow-header';
import { IconTile } from '@/components/ui/icon-tile';
import { OptionRow } from '@/components/ui/option-row';
import { PinSheet } from '@/components/ui/pin-sheet';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { getService } from '@/data/catalog';
import { useWallet } from '@/features/wallet/provider';
import { detectOperator, formatPhone, formatRupiah, onlyDigits } from '@/lib/format';
import { createId } from '@/lib/id';

export default function LayananScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug?: string }>();
  const service = getService(slug);
  const { state, dispatch } = useWallet();
  const [number, setNumber] = useState('');
  const [productId, setProductId] = useState<string | null>(null);
  const [pinVisible, setPinVisible] = useState(false);

  if (!service) {
    return (
      <Screen>
        <FlowHeader title="Layanan" />
        <EmptyState
          icon={ReceiptText}
          title="Layanan tidak ditemukan"
          description="Layanan yang kamu cari tidak tersedia di demo ini."
          actionLabel="Lihat semua layanan"
          onAction={() => router.replace('/layanan')}
        />
      </Screen>
    );
  }

  const product = service.products.find((item) => item.id === productId) ?? null;
  const validationError = number.length > 0 ? service.validateNumber(number) : null;
  const numberValid = number.length > 0 && validationError === null;
  const operator = service.detectOperator ? detectOperator(number) : null;
  const formattedInput = service.detectOperator ? formatPhone(number) : number.trim();
  const total = (product?.price ?? 0) + service.fee;
  const insufficient = product !== null && total > state.balance;
  const canPay = numberValid && product !== null && !insufficient;

  const handleNumberChange = (text: string) => {
    if (service.numberKeyboard === 'default') {
      setNumber(text.replace(/[^A-Za-z0-9@._-]/g, '').slice(0, 40));
    } else {
      setNumber(onlyDigits(text).slice(0, 16));
    }
  };

  const handleVerified = () => {
    if (!product) return;
    setPinVisible(false);
    const id = createId('tr');
    dispatch({
      type: 'payment',
      id,
      createdAt: new Date().toISOString(),
      amount: product.price,
      fee: service.fee,
      serviceName: service.name,
      icon: service.icon,
      tone: service.tone,
      customerLabel: service.numberLabel,
      customerInput: formattedInput,
      productName: product.label,
    });
    router.replace({ pathname: '/transaksi/[id]', params: { id, baru: '1' } });
  };

  return (
    <Screen>
      <FlowHeader title={service.name} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View className="mt-1 flex-row items-center gap-3 rounded-3xl bg-canvas p-4">
            <IconTile icon={service.icon} tone={service.tone} size="lg" />
            <AppText className="flex-1 text-[12px] leading-5 text-ink-soft">{service.description}</AppText>
          </View>

          <TextField
            containerClassName="mt-5"
            label={service.numberLabel}
            placeholder={service.numberPlaceholder}
            keyboardType={service.numberKeyboard === 'default' ? 'default' : service.numberKeyboard}
            autoCapitalize="none"
            autoCorrect={false}
            value={number}
            onChangeText={handleNumberChange}
            error={validationError}
            hint={service.detectOperator && operator ? undefined : service.numberHint}
            right={
              operator ? (
                <View
                  style={{ backgroundColor: 'rgba(14, 159, 110, 0.1)' }}
                  className="rounded-full px-2.5 py-1">
                  <AppText weight="semibold" className="text-[10px] text-positive">
                    {operator}
                  </AppText>
                </View>
              ) : undefined
            }
          />

          <AppText weight="bold" className="mb-2 mt-6 text-[14px] text-ink">
            {service.productLabel}
          </AppText>
          <View className="gap-2">
            {service.products.map((item) => (
              <OptionRow
                key={item.id}
                selected={productId === item.id}
                onPress={() => setProductId(item.id)}
                title={item.label}
                description={item.detail}
                trailing={
                  <AppText weight="bold" className="text-[13px] text-ink">
                    {formatRupiah(item.price)}
                  </AppText>
                }
              />
            ))}
          </View>

          <AmountSummary
            className="mt-6"
            rows={[
              { label: 'Harga produk', value: product ? formatRupiah(product.price) : '—' },
              { label: 'Biaya admin', value: service.fee > 0 ? formatRupiah(service.fee) : 'Gratis' },
              {
                label: service.numberLabel,
                value: numberValid ? formattedInput : '—',
              },
            ]}
            totalLabel="Total bayar"
            totalValue={product ? formatRupiah(total) : '—'}
          />

          {insufficient ? (
            <View
              style={{ backgroundColor: '#FFECEF' }}
              className="mt-4 flex-row items-center justify-between gap-3 rounded-2xl px-4 py-3">
              <AppText className="flex-1 text-[12px] leading-4 text-negative">
                Saldo tidak cukup. Kurang {formatRupiah(total - state.balance)}.
              </AppText>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Isi saldo"
                hitSlop={8}
                onPress={() => router.push('/top-up')}>
                <AppText weight="bold" className="text-[12px] text-brand-600">
                  Isi Saldo
                </AppText>
              </Pressable>
            </View>
          ) : null}

          <AppText className="mt-4 text-[11px] leading-4 text-ink-faint">
            Pastikan nomor dan produk sudah benar. Transaksi demo tidak dapat dibatalkan.
          </AppText>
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
        amountLabel={formatRupiah(total)}
        subtitle={product ? `${service.name} · ${product.label}` : service.name}
      />
    </Screen>
  );
}
