import type { ReactNode } from 'react';
import { useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HazardBanner } from '@/features/offline/components/HazardBanner';
import { useTheme } from '@/theme/useTheme';

interface Props {
  children: ReactNode;
  padded?: boolean;
}

const MAX_CONTENT_WIDTH = 720; // keeps lines readable on tablets and landscape
const WIDE_SCREEN = 600;

// Page wrapper: paper background, safe area, and the offline banner at the top.
export function Screen({ children, padded = true }: Props) {
  const { colors, spacing } = useTheme();
  const { width } = useWindowDimensions(); // updates when the phone rotates
  const padding = width >= WIDE_SCREEN ? spacing.xl : spacing.lg;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <HazardBanner />
      <View
        style={{
          flex: 1,
          width: '100%',
          maxWidth: MAX_CONTENT_WIDTH,
          alignSelf: 'center', // centre the column when the screen is wider than the max
          padding: padded ? padding : 0,
        }}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}
