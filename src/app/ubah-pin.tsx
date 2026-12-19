import { useEffect, useRef, useState } from 'react';
import { Animated, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Lock } from 'lucide-react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { FlowHeader } from '@/components/ui/flow-header';
import { Keypad } from '@/components/ui/keypad';
import { PinDots } from '@/components/ui/pin-dots';
import { Screen } from '@/components/ui/screen';
import { SuccessBadge } from '@/components/ui/success-badge';
import { palette } from '@/constants/theme';
import { useWallet } from '@/features/wallet/provider';
import { USE_NATIVE_DRIVER } from '@/lib/animation';
import { hapticError, hapticSuccess } from '@/lib/haptics';

type Step = 'current' | 'new' | 'confirm' | 'done';

const STEP_TITLE: Record<Exclude<Step, 'done'>, string> = {
  current: 'PIN Saat Ini',
  new: 'PIN Baru',
  confirm: 'Ulangi PIN Baru',
};

const STEP_DESCRIPTION: Record<Exclude<Step, 'done'>, string> = {
  current: 'Masukkan PIN saat ini untuk melanjutkan.',
  new: 'Buat PIN baru 6 digit yang mudah kamu ingat.',
  confirm: 'Masukkan ulang PIN baru kamu.',
};

const MAX_DIGITS = 6;

export default function UbahPinScreen() {
  const router = useRouter();
  const { state, dispatch } = useWallet();
  const [step, setStep] = useState<Step>('current');
  const [digits, setDigits] = useState('');
  const [firstNew, setFirstNew] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [shake] = useState(() => new Animated.Value(0));
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const runShake = () => {
    shake.setValue(0);
    Animated.sequence([
      Animated.timing(shake, { toValue: 1, duration: 55, useNativeDriver: USE_NATIVE_DRIVER }),
      Animated.timing(shake, { toValue: -1, duration: 55, useNativeDriver: USE_NATIVE_DRIVER }),
      Animated.timing(shake, { toValue: 1, duration: 55, useNativeDriver: USE_NATIVE_DRIVER }),
      Animated.timing(shake, { toValue: -1, duration: 55, useNativeDriver: USE_NATIVE_DRIVER }),
      Animated.timing(shake, { toValue: 0, duration: 55, useNativeDriver: USE_NATIVE_DRIVER }),
    ]).start();
  };

  const fail = (message: string) => {
    hapticError();
    setError(message);
    runShake();
    setDigits('');
  };

  const handleDigit = (digit: string) => {
    if (digits.length >= MAX_DIGITS || step === 'done') return;
    setError(null);
    const next = digits + digit;
    setDigits(next);
    if (next.length < MAX_DIGITS) return;

    timeoutRef.current = setTimeout(() => {
      if (step === 'current') {
        if (next === state.pin) {
          hapticSuccess();
          setStep('new');
          setDigits('');
        } else {
          fail('PIN saat ini salah. Coba lagi.');
        }
        return;
      }
      if (step === 'new') {
        if (next === state.pin) {
          fail('PIN baru tidak boleh sama dengan PIN lama.');
          return;
        }
        hapticSuccess();
        setFirstNew(next);
        setStep('confirm');
        setDigits('');
        return;
      }
      if (next === firstNew) {
        dispatch({ type: 'setPin', pin: next });
        hapticSuccess();
        setStep('done');
        setDigits('');
      } else {
        setFirstNew('');
        setStep('new');
        fail('PIN baru tidak cocok. Ulangi dari awal.');
      }
    }, 140);
  };

  const translateX = shake.interpolate({ inputRange: [-1, 1], outputRange: [-9, 9] });

  return (
    <Screen>
      <FlowHeader title="Ubah PIN" />

      {step === 'done' ? (
        <View className="flex-1 items-center justify-center px-8 pb-16">
          <SuccessBadge />
          <AppText weight="bold" className="mt-5 text-[18px] text-ink">
            PIN Berhasil Diubah
          </AppText>
          <AppText className="mt-1.5 text-center text-[13px] leading-5 text-ink-muted">
            Gunakan PIN baru saat mengonfirmasi transaksi berikutnya. PIN tersimpan di perangkat ini.
          </AppText>
          <Button label="Selesai" size="lg" className="mt-6 w-full" onPress={() => router.back()} />
        </View>
      ) : (
        <View className="flex-1 px-5 pb-4">
          <View className="items-center pt-4">
            <View className="h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
              <Lock color={palette.brand600} size={24} />
            </View>
            <AppText weight="bold" className="mt-4 text-[18px] text-ink">
              {STEP_TITLE[step]}
            </AppText>
            <AppText className="mt-1.5 px-4 text-center text-[13px] leading-5 text-ink-muted">
              {STEP_DESCRIPTION[step]}
            </AppText>
            <View className="mt-7">
              <Animated.View style={{ transform: [{ translateX }] }}>
                <PinDots filled={digits.length} error={Boolean(error)} />
              </Animated.View>
            </View>
            <View className="mt-3 h-5 justify-center">
              {error ? (
                <AppText weight="medium" className="text-[12px] text-negative">
                  {error}
                </AppText>
              ) : null}
            </View>
          </View>

          <View className="mt-auto">
            <Keypad onDigit={handleDigit} onDelete={() => setDigits((current) => current.slice(0, -1))} />
          </View>
        </View>
      )}
    </Screen>
  );
}
