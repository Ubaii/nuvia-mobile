import { Pressable, TextInput, View } from 'react-native';
import { Search, X } from 'lucide-react-native';

import { fontFamily, palette } from '@/constants/theme';
import { cx } from '@/lib/cx';

type SearchInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  className?: string;
};

export function SearchInput({ value, onChangeText, placeholder = 'Cari', className }: SearchInputProps) {
  return (
    <View className={cx('h-11 flex-row items-center gap-2 rounded-full border border-line bg-white px-4', className)}>
      <Search color={palette.inkMuted} size={17} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={palette.inkFaint}
        selectionColor={palette.brand500}
        returnKeyType="search"
        accessibilityLabel={placeholder}
        className="flex-1 py-0 text-[14px] text-ink"
        style={{ fontFamily: fontFamily.medium, outlineWidth: 0 }}
      />
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Hapus pencarian"
          hitSlop={8}
          onPress={() => onChangeText('')}
          className="h-6 w-6 items-center justify-center rounded-full bg-canvas">
          <X color={palette.inkMuted} size={14} />
        </Pressable>
      ) : null}
    </View>
  );
}
