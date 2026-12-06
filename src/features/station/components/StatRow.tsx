import type { ReactNode } from 'react';
import { View } from 'react-native';

import { AppText } from '@/components/AppText';
import { useTheme } from '@/theme/useTheme';

interface Props {
  label: string;
  value?: string;
  children?: ReactNode; // optional extra element next to the value (e.g. a SignalDot)
}

// One ruled line: LABEL ........ value
export function StatRow({ label, value, children }: Props) {
  const { colors, spacing, borderWidth } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 48,
        borderBottomWidth: borderWidth,
        borderBottomColor: colors.border,
      }}
    >
      <AppText variant="label" color={colors.textMuted}>
        {label}
      </AppText>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
        {children}
        {value ? (
          <AppText variant="heading" style={{ fontSize: 16 }}>
            {value}
          </AppText>
        ) : null}
      </View>
    </View>
  );
}
