import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

export interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string;
}

// Paper-form style: label above, underline instead of a box.
// Extra props (value, onChangeText, onBlur...) pass straight through,
// which is exactly what react-hook-form needs later.
export function TextField({ label, error, style, ...inputProps }: TextFieldProps) {
  const { colors, fontFamily, spacing, borderWidth, touchTarget } = useTheme();

  return (
    <View style={{ marginBottom: spacing.lg }}>
      <AppText variant="label" color={colors.textMuted}>
        {label}
      </AppText>
      <TextInput
        {...inputProps}
        accessibilityLabel={label}
        placeholderTextColor={colors.textMuted}
        style={[
          styles.input,
          {
            minHeight: touchTarget,
            color: colors.text,
            fontFamily: fontFamily.mono,
            borderBottomWidth: borderWidth,
            borderBottomColor: error ? colors.danger : colors.border,
          },
          style,
        ]}
      />
      {error ? (
        <AppText variant="caption" color={colors.danger} accessibilityRole="alert">
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  input: { fontSize: 16, paddingVertical: 8 },
});
