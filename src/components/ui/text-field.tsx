import { useState, type ReactNode } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { fontFamily, palette } from '@/constants/theme';
import { cx } from '@/lib/cx';

import { AppText } from './app-text';

type TextFieldProps = TextInputProps & {
  label?: string;
  error?: string | null;
  hint?: string;
  right?: ReactNode;
  containerClassName?: string;
};

export function TextField({
  label,
  error,
  hint,
  right,
  containerClassName,
  onFocus,
  onBlur,
  editable = true,
  ...rest
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View className={containerClassName}>
      {label ? (
        <AppText weight="medium" className="mb-1.5 text-[13px] text-ink-soft">
          {label}
        </AppText>
      ) : null}
      <View
        className={cx(
          'min-h-[52px] flex-row items-center gap-2 rounded-2xl border bg-white px-4',
          focused ? 'border-brand-500' : error ? 'border-negative' : 'border-line',
          !editable && 'bg-canvas',
        )}>
        <TextInput
          {...rest}
          editable={editable}
          placeholderTextColor={palette.inkFaint}
          selectionColor={palette.brand500}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          className="flex-1 py-3.5 text-[15px] text-ink"
          style={{ fontFamily: fontFamily.medium, outlineWidth: 0 }}
        />
        {right}
      </View>
      {error ? (
        <AppText weight="medium" className="mt-1.5 text-[12px] leading-4 text-negative">
          {error}
        </AppText>
      ) : hint ? (
        <AppText className="mt-1.5 text-[12px] leading-4 text-ink-muted">{hint}</AppText>
      ) : null}
    </View>
  );
}
