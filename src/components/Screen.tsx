import type { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '@/theme/useTheme';

interface Props {
  children: ReactNode;
  padded?: boolean;
}

// Page wrapper: paper background + keeps content out of the notch / status bar.
export function Screen({ children, padded = true }: Props) {
  const { colors, spacing } = useTheme();
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.background,
        padding: padded ? spacing.lg : 0,
      }}
    >
      {children}
    </SafeAreaView>
  );
}
