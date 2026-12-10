import type { ReactNode } from 'react';
import { View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';
import { PaperCard } from './PaperCard';

interface Props {
  title: string; // e.g. CREW ACCESS FORM
  code: string; // e.g. FORM 27-B
  children: ReactNode;
}

// A paper form: coloured title strip, form code, then the fields.
export function FormSheet({ title, code, children }: Props) {
  const { colors, spacing } = useTheme();

  return (
    <PaperCard>
      <View
        style={{
          backgroundColor: colors.secondary,
          padding: spacing.md,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <AppText variant="heading" color={colors.background} style={{ fontSize: 17 }}>
          {title}
        </AppText>
        <AppText variant="label" color={colors.background}>
          {code}
        </AppText>
      </View>
      <View style={{ padding: spacing.lg }}>{children}</View>
    </PaperCard>
  );
}
