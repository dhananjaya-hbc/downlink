import Feather from '@expo/vector-icons/Feather';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import type { ComponentProps } from 'react';

import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'outline';
  icon?: ComponentProps<typeof Feather>['name'];
  loading?: boolean;
  disabled?: boolean;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
}: Props) {
  const { colors, radius, borderWidth, touchTarget, spacing } = useTheme();
  const isPrimary = variant === 'primary';
  const fg = isPrimary ? colors.background : colors.text;
  const inactive = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={inactive}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive }}
      style={({ pressed }) => [
        styles.base,
        {
          minHeight: touchTarget, // touch target >= 48
          borderRadius: radius.sm,
          borderWidth,
          borderColor: isPrimary ? colors.primary : colors.border,
          backgroundColor: isPrimary ? colors.primary : 'transparent',
          paddingHorizontal: spacing.lg,
          opacity: inactive ? 0.5 : pressed ? 0.8 : 1,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <View style={styles.row}>
          {icon && (
            <Feather
              name={icon}
              size={18}
              color={fg}
              style={{ marginRight: spacing.sm }}
            />
          )}
          <AppText variant="label" color={fg}>
            {label}
          </AppText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
});
