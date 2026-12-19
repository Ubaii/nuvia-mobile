import { useEffect, useRef, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, Share, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useRouter } from 'expo-router';
import { Check, Copy, Share2 } from 'lucide-react-native';

import { AmountInput } from '@/components/ui/amount-input';
import { AppText } from '@/components/ui/app-text';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { FlowHeader } from '@/components/ui/flow-header';
import { IconTile } from '@/components/ui/icon-tile';
import { QrCode } from '@/components/ui/qr-code';
import { Screen } from '@/components/ui/screen';
import { TextField } from '@/components/ui/text-field';
import { palette } from '@/constants/theme';
import { useWallet } from '@/features/wallet/provider';
import { formatPhone, formatRupiah } from '@/lib/format';

const MIN_AMOUNT = 1_000;

type MoneyRequest = {
  amount: number;
  note: string;
  code: string;
  link: string;
};

export default function MintaScreen() {
  const router = useRouter();
  const { state } = useWallet();
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState('');
  const [request, setRequest] = useState<MoneyRequest | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleCreate = () => {
    if (amount < MIN_AMOUNT) return;
    Keyboard.dismiss();
    const trimmedNote = note.trim();
    const code = `DANA-REQ|${state.user.danaNumber}|${amount}|${trimmedNote}`;
    const link = `https://dana.demo/request/${state.user.danaNumber}?amount=${amount}${
      trimmedNote ? `&note=${encodeURIComponent(trimmedNote)}` : ''
    }`;
    setCopied(false);
    setRequest({ amount, note: trimmedNote, code, link });
  };

  const handleCopy = async () => {
    if (!request) return;
    try {
      await Clipboard.setStringAsync(request.link);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard tidak tersedia di sebagian browser; abaikan.
    }
  };

  const handleShare = async () => {
    if (!request) return;
    try {
      await Share.share({
        message: `Hai! Aku minta ${formatRupiah(request.amount)} lewat DANA.${
          request.note ? ` Catatan: ${request.note}.` : ''
        }\n\nScan QR atau buka tautan berikut:\n${request.link}`,
      });
    } catch {
      // Pengguna menutup dialog berbagi atau fitur tidak tersedia.
    }
  };

  const handleAmountChange = (value: number) => {
    setAmount(value);
    if (request) setRequest(null);
    setCopied(false);
  };

  const handleNoteChange = (value: string) => {
    setNote(value);
    if (request) setRequest(null);
    setCopied(false);
  };

  return (
    <Screen>
      <FlowHeader title="Minta Uang" subtitle="Bagikan kode ke teman atau keluarga" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1">
        {request ? (
          <ScrollView
            className="flex-1"
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32 }}
            showsVerticalScrollIndicator={false}>
            <View className="mt-2 items-center rounded-4xl border border-line bg-white px-5 pb-6 pt-5">
              <View className="flex-row items-center gap-2.5">
                <Avatar name={state.user.name} tone="blue" size={38} />
                <View>
                  <AppText weight="bold" className="text-[14px] text-ink">
                    {state.user.name}
                  </AppText>
                  <AppText className="text-[11px] text-ink-muted">
                    Meminta lewat DANA · {formatPhone(state.user.danaNumber)}
                  </AppText>
                </View>
              </View>

              <AppText weight="extrabold" className="mt-4 text-[30px] text-ink">
                {formatRupiah(request.amount)}
              </AppText>
              {request.note ? (
                <AppText className="mt-1 text-center text-[13px] text-ink-soft">{request.note}</AppText>
              ) : null}

              <View className="mt-4 rounded-3xl border border-line bg-white p-3">
                <QrCode value={request.code} size={192} />
              </View>
              <AppText className="mt-3 text-center text-[11px] text-ink-faint">
                Berlaku 24 jam · Hanya untuk demo
              </AppText>
            </View>

            <View className="mt-4 flex-row gap-3">
              <Button
                variant="secondary"
                className="flex-1"
                label={copied ? 'Tersalin' : 'Salin Link'}
                icon={
                  copied ? (
                    <Check color={palette.positive} size={17} />
                  ) : (
                    <Copy color={palette.brand600} size={17} />
                  )
                }
                onPress={() => {
                  void handleCopy();
                }}
              />
              <Button
                className="flex-1"
                label="Bagikan"
                icon={<Share2 color="#FFFFFF" size={17} />}
                onPress={() => {
                  void handleShare();
                }}
              />
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ubah nominal permintaan"
              onPress={() => setRequest(null)}
              className="mt-4 self-center py-2">
              <AppText weight="semibold" className="text-[13px] text-brand-600">
                Ubah nominal
              </AppText>
            </Pressable>

            <Button variant="secondary" className="mt-2" label="Selesai" onPress={() => router.back()} />
          </ScrollView>
        ) : (
          <>
            <ScrollView
              className="flex-1"
              contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}>
              <View className="mt-1 flex-row items-center gap-3 rounded-3xl bg-canvas p-4">
                <IconTile icon="request" tone="blue" size="lg" />
                <View className="flex-1">
                  <AppText weight="bold" className="text-[14px] text-ink">
                    Minta uang lewat kode QR
                  </AppText>
                  <AppText className="mt-0.5 text-[12px] leading-4 text-ink-muted">
                    Tentukan nominal, lalu bagikan kode ke teman atau keluarga.
                  </AppText>
                </View>
              </View>

              <AppText weight="bold" className="mb-4 mt-7 text-center text-[14px] text-ink">
                Nominal yang diminta
              </AppText>
              <AmountInput value={amount} onChange={handleAmountChange} />
              <AppText className="mt-3 text-center text-[12px] text-ink-muted">
                Minimal {formatRupiah(MIN_AMOUNT)}
              </AppText>

              <TextField
                containerClassName="mt-6"
                label="Catatan (opsional)"
                placeholder="Contoh: patungan tiket konser"
                value={note}
                onChangeText={handleNoteChange}
                maxLength={60}
              />
            </ScrollView>

            <View className="border-t border-line px-5 pb-4 pt-3">
              <Button label="Buat Kode Permintaan" size="lg" disabled={amount < MIN_AMOUNT} onPress={handleCreate} />
            </View>
          </>
        )}
      </KeyboardAvoidingView>
    </Screen>
  );
}
