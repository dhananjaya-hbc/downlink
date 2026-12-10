import Feather from '@expo/vector-icons/Feather';
import { View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

// App wordmark for the auth screens: radio badge + DOWNLINK + tagline.
export function BrandHeader() {
  const { colors, spacing, borderWidth } = useTheme();

  return (
    <View style={{ alignItems: 'center', marginVertical: spacing.xl }}>
      <View
        accessibilityElementsHidden
        style={{
          width: 72,
          height: 72,
          borderRadius: 36,
          borderWidth,
          borderColor: colors.border,
          backgroundColor: colors.primary,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Feather name="radio" size={34} color={colors.background} />
      </View>
      <AppText variant="title" style={{ marginTop: spacing.md, letterSpacing: 6 }}>
        DOWNLINK
      </AppText>
      <AppText variant="label" color={colors.textMuted}>
        Space news, received.
      </AppText>
    </View>
  );
}
