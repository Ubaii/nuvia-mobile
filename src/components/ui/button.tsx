import { ActivityIndicator, Pressable, type StyleProp, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

import { palette } from '@/constants/theme';
import { cx } from '@/lib/cx';
import { hapticTap } from '@/lib/haptics';

import { AppText } from './app-text';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  className?: string;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

const VARIANT_BOX: Record<ButtonVariant, string> = {
  primary: 'bg-brand-500',
  secondary: 'border border-brand-200 bg-white',
  ghost: 'bg-brand-50',
  danger: 'bg-negative',
};

const VARIANT_TEXT: Record<ButtonVariant, string> = {
  primary: 'text-white',
  secondary: 'text-brand-600',
  ghost: 'text-brand-600',
  danger: 'text-white',
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  className,
  accessibilityLabel,
  style,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const spinnerColor = variant === 'primary' || variant === 'danger' ? '#FFFFFF' : palette.brand600;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={() => {
        hapticTap();
        onPress();
      }}
      style={({ pressed }) => [
        style,
        pressed && !isDisabled ? { opacity: 0.88, transform: [{ scale: 0.985 }] } : null,
      ]}
      className={cx(
        'flex-row items-center justify-center gap-2 rounded-full',
        size === 'lg' ? 'h-14 px-6' : 'h-12 px-5',
        VARIANT_BOX[variant],
        isDisabled && 'opacity-45',
        className,
      )}>
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : (
        icon
      )}
      <AppText weight="semibold" className={cx(size === 'lg' ? 'text-[16px]' : 'text-[15px]', VARIANT_TEXT[variant])}>
        {label}
      </AppText>
    </Pressable>
  );
}
