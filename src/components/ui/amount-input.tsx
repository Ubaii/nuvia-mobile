import { useState } from 'react';
import { TextInput, View } from 'react-native';

import { fontFamily, palette } from '@/constants/theme';
import { cx } from '@/lib/cx';
import { formatNumber, onlyDigits } from '@/lib/format';

import { AppText } from './app-text';

type AmountInputProps = {
  value: number;
  onChange: (value: number) => void;
  autoFocus?: boolean;
  error?: string | null;
  className?: string;
};

const MAX_DIGITS = 10;

export function AmountInput({ value, onChange, autoFocus, error, className }: AmountInputProps) {
  const [focused, setFocused] = useState(false);
  const display = value > 0 ? formatNumber(value) : '';
  const inputWidth = Math.max(56, display.length * 21 + 18);

  return (
    <View className={className}>
      <View
        className={cx(
          'flex-row items-center justify-center border-b-2 pb-2',
          error ? 'border-negative' : focused ? 'border-brand-500' : 'border-line',
        )}>
        <AppText weight="bold" className="mb-1.5 mr-1.5 text-[22px] text-ink-muted">
          Rp
        </AppText>
        <TextInput
          value={display}
          onChangeText={(text) => {
            const digits = onlyDigits(text).replace(/^0+(?=\d)/, '').slice(0, MAX_DIGITS);
            onChange(digits ? Number(digits) : 0);
          }}
          keyboardType="number-pad"
          placeholder="0"
          placeholderTextColor={palette.inkFaint}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          maxLength={15}
          accessibilityLabel="Nominal dalam rupiah"
          className="py-1 text-center text-ink"
          style={{ fontFamily: fontFamily.extrabold, fontSize: 34, width: inputWidth, padding: 0, outlineWidth: 0 }}
        />
      </View>
      {error ? (
        <AppText weight="medium" className="mt-2 text-center text-[12px] text-negative">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}
