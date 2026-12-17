import { ActivityIndicator, Pressable, Text } from 'react-native';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  loading?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const containerStyle =
    variant === 'primary'
      ? 'bg-slate-900 active:bg-slate-800'
      : 'bg-white border border-slate-300 active:bg-slate-100';

  const textStyle =
    variant === 'primary' ? 'text-white' : 'text-slate-900';

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      className={`flex-row items-center justify-center rounded-xl px-4 py-3 ${containerStyle} ${
        isDisabled ? 'opacity-50' : ''
      }`}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? '#ffffff' : '#0f172a'}
        />
      ) : (
        <Text className={`text-base font-semibold ${textStyle}`}>{label}</Text>
      )}
    </Pressable>
  );
}
