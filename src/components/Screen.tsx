import type { ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HazardBanner } from '@/features/offline/components/HazardBanner';
import { useTheme } from '@/theme/useTheme';

interface Props {
  children: ReactNode;
  padded?: boolean;
}

// Page wrapper: paper background, safe area, and the offline banner at the top.
export function Screen({ children, padded = true }: Props) {
  const { colors, spacing } = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <HazardBanner />
      <View style={{ flex: 1, padding: padded ? spacing.lg : 0 }}>{children}</View>
    </SafeAreaView>
  );
}
