import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';

import { AmountInput } from '@/components/ui/amount-input';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DetailRow } from '@/components/ui/detail-row';
import { FlowHeader } from '@/components/ui/flow-header';
import { PinSheet } from '@/components/ui/pin-sheet';
import { Screen } from '@/components/ui/screen';
import { Sheet } from '@/components/ui/sheet';
import { TextField } from '@/components/ui/text-field';
import { CONTACTS } from '@/data/catalog';
import { useWallet } from '@/features/wallet/provider';
import { cx } from '@/lib/cx';
import { formatPhone, formatRupiah, onlyDigits } from '@/lib/format';
import { hapticSelect } from '@/lib/haptics';
import { createId } from '@/lib/id';

const MIN_AMOUNT = 1_000;

export default function TransferScreen() {
  const router = useRouter();
  const { state, dispatch } = useWallet();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [manualPhone, setManualPhone] = useState('');
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pinVisible, setPinVisible] = useState(false);

  const selectedContact = CONTACTS.find((contact) => contact.id === selectedId) ?? null;
  const normalizedManual = onlyDigits(manualPhone).startsWith('62')
    ? `0${onlyDigits(manualPhone).slice(2)}`
    : onlyDigits(manualPhone);
  const manualValid = /^08\d{8,11}$/.test(normalizedManual);
  const manualError =
    manualPhone.length > 0 && !manualValid
      ? 'Gunakan 10–13 digit nomor DANA, contoh 081234567890.'
      : null;

  const recipient = selectedContact
    ? {
        name: selectedContact.name,
        detail: `DANA · ${formatPhone(selectedContact.phone)}`,
      }
    : manualValid
      ? {
          name: formatPhone(normalizedManual),
          detail: `DANA · ${formatPhone(normalizedManual)}`,
        }
      : null;

  const insufficient = amount > state.balance;
  const canContinue = recipient !== null && amount >= MIN_AMOUNT && !insufficient;

  const handleVerified = () => {
    if (!recipient) return;
    setPinVisible(false);
    const id = createId('tr');
    dispatch({
      type: 'transfer',
      id,
      createdAt: new Date().toISOString(),
      amount,
      recipientName: recipient.name,
      recipientDetail: recipient.detail,
      note,
    });
    router.replace({ pathname: '/transaksi/[id]', params: { id, baru: '1' } });
  };

  return (
    <Screen>
      <FlowHeader title="Kirim Uang" subtitle="Transfer ke sesama pengguna DANA" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 24 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View className="px-5">
            <AppText weight="bold" className="mb-3 text-[14px] text-ink">
              Pilih penerima
            </AppText>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 14, paddingHorizontal: 20, paddingBottom: 4 }}>
            {CONTACTS.map((contact) => {
              const active = selectedId === contact.id;
              return (
                <Pressable
                  key={contact.id}
                  accessibilityRole="button"
                  accessibilityLabel={`Kirim ke ${contact.name}`}
                  accessibilityState={{ selected: active }}
                  onPress={() => {
                    hapticSelect();
                    setSelectedId(contact.id);
                    setManualPhone('');
                  }}
                  className="w-[68px] items-center">
                  <View
                    className={cx(
                      'rounded-full border-2 p-0.5',
                      active ? 'border-brand-500' : 'border-transparent',
                    )}>
                    <Avatar name={contact.name} tone={contact.tone} size={50} />
                  </View>
                  <AppText
                    weight={active ? 'semibold' : 'medium'}
                    className={cx('mt-1 text-center text-[11px]', active ? 'text-brand-700' : 'text-ink-soft')}
                    numberOfLines={1}>
                    {contact.name.split(' ')[0]}
                  </AppText>
                </Pressable>
              );
            })}
          </ScrollView>

          <View className="px-5">
            <TextField
              containerClassName="mt-4"
              label="Atau kirim ke nomor baru"
              placeholder="0812xxxxxxxx"
              keyboardType="phone-pad"
              value={manualPhone}
              onChangeText={(text) => {
                setManualPhone(onlyDigits(text).slice(0, 15));
                if (selectedId) setSelectedId(null);
              }}
              error={manualError}
              hint={selectedId ? undefined : 'Masukkan nomor HP pengguna DANA.'}
            />

            {recipient ? (
              <View className="mt-3 flex-row items-center gap-2 rounded-2xl bg-brand-50 px-3.5 py-2.5">
                <AppText className="text-[12px] text-ink-muted">Penerima:</AppText>
                <AppText weight="semibold" className="flex-1 text-[13px] text-brand-700" numberOfLines={1}>
                  {recipient.name}
                </AppText>
              </View>
            ) : null}

            <AppText weight="bold" className="mb-4 mt-7 text-center text-[14px] text-ink">
              Nominal transfer
            </AppText>
            <AmountInput
              value={amount}
              onChange={setAmount}
              error={insufficient ? 'Saldo tidak cukup untuk transfer ini.' : null}
            />
            <AppText className="mt-3 text-center text-[12px] text-ink-muted">
              Minimal Rp1.000 · Saldo DANA {formatRupiah(state.balance)}
            </AppText>

            <TextField
              containerClassName="mt-6"
              label="Catatan (opsional)"
              placeholder="Contoh: patungan makan siang"
              value={note}
              onChangeText={setNote}
              maxLength={40}
            />
          </View>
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
          Konfirmasi Transfer
        </AppText>
        {recipient ? (
          <View className="mt-4 rounded-3xl bg-canvas p-4">
            <View className="mb-2 flex-row items-center gap-3 border-b border-line pb-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-100">
                <AppText weight="bold" className="text-[13px] text-brand-700">
                  {recipient.name.slice(0, 2).toUpperCase()}
                </AppText>
              </View>
              <View className="flex-1">
                <AppText weight="semibold" className="text-[14px] text-ink">
                  {recipient.name}
                </AppText>
                <AppText className="text-[12px] text-ink-muted">{recipient.detail}</AppText>
              </View>
            </View>
            <DetailRow label="Nominal" value={formatRupiah(amount)} />
            <DetailRow label="Biaya" value="Gratis" valueClassName="text-positive" />
            {note.trim() ? <DetailRow label="Catatan" value={note.trim()} /> : null}
            <View className="my-2 h-px bg-line" />
            <DetailRow label="Total" value={formatRupiah(amount)} emphasize />
          </View>
        ) : null}

        <View className="mt-5 flex-row gap-3">
          <Button
            label="Ubah"
            variant="secondary"
            className="flex-1"
            onPress={() => setConfirmOpen(false)}
          />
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
        subtitle={recipient ? `Kirim ke ${recipient.name}` : undefined}
      />
    </Screen>
  );
}
