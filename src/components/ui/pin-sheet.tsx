import { useEffect, useRef, useState } from 'react';
import { Animated, View } from 'react-native';
import { Lock } from 'lucide-react-native';

import { palette } from '@/constants/theme';
import { useWallet } from '@/features/wallet/provider';
import { USE_NATIVE_DRIVER } from '@/lib/animation';
import { hapticError, hapticSuccess } from '@/lib/haptics';

import { AppText } from './app-text';
import { Keypad } from './keypad';
import { PinDots } from './pin-dots';
import { Sheet } from './sheet';

type PinSheetProps = {
  visible: boolean;
  onClose: () => void;
  onVerified: () => void;
  title?: string;
  subtitle?: string;
  amountLabel?: string;
};

const PIN_LENGTH = 6;

type PinSheetBodyProps = {
  onVerified: () => void;
  title: string;
  subtitle?: string;
  amountLabel?: string;
};

function PinSheetBody({ onVerified, title, subtitle, amountLabel }: PinSheetBodyProps) {
  const { state } = useWallet();
  const [digits, setDigits] = useState('');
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

  const handleDigit = (digit: string) => {
    if (digits.length >= PIN_LENGTH) return;
    setError(null);
    const next = digits + digit;
    setDigits(next);
    if (next.length !== PIN_LENGTH) return;

    timeoutRef.current = setTimeout(() => {
      if (next === state.pin) {
        hapticSuccess();
        setDigits('');
        onVerified();
      } else {
        hapticError();
        setError('PIN salah. Coba lagi.');
        runShake();
        setDigits('');
      }
    }, 160);
  };

  const translateX = shake.interpolate({ inputRange: [-1, 1], outputRange: [-9, 9] });

  return (
    <>
      <View className="items-center">
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-brand-50">
          <Lock color={palette.brand600} size={22} />
        </View>
        <AppText weight="bold" className="mt-3 text-[17px] text-ink">
          {title}
        </AppText>
        {amountLabel ? (
          <AppText weight="extrabold" className="mt-1 text-[24px] text-ink">
            {amountLabel}
          </AppText>
        ) : null}
        {subtitle ? (
          <AppText className="mt-1 text-center text-[13px] leading-5 text-ink-muted">{subtitle}</AppText>
        ) : null}
        <View className="mt-6">
          <Animated.View style={{ transform: [{ translateX }] }}>
            <PinDots filled={digits.length} error={Boolean(error)} />
          </Animated.View>
        </View>
        <View className="mt-2 h-5 justify-center">
          {error ? (
            <AppText weight="medium" className="text-[12px] text-negative">
              {error}
            </AppText>
          ) : null}
        </View>
      </View>

      <View className="mt-2">
        <Keypad onDigit={handleDigit} onDelete={() => setDigits((current) => current.slice(0, -1))} />
      </View>
      <AppText className="mt-3 text-center text-[11px] text-ink-faint">Mode demo · PIN 123456</AppText>
    </>
  );
}

export function PinSheet({
  visible,
  onClose,
  onVerified,
  title = 'Masukkan PIN',
  subtitle,
  amountLabel,
}: PinSheetProps) {
  return (
    <Sheet visible={visible} onClose={onClose}>
      {visible ? (
        <PinSheetBody
          onVerified={onVerified}
          title={title}
          subtitle={subtitle}
          amountLabel={amountLabel}
        />
      ) : null}
    </Sheet>
  );
}
