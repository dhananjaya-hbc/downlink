import { View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

interface Props {
  label: string; // e.g. RECEIVED, LOGGED, ONBOARD COPY
  color?: string;
  rotate?: number; // degrees
}

// Rotated, bordered label like an ink stamp.
export function Stamp({ label, color, rotate = -6 }: Props) {
  const { colors, radius, spacing } = useTheme();
  const tint = color ?? colors.primary;

  return (
    <View
      accessibilityLabel={label}
      style={{
        alignSelf: 'flex-start',
        borderWidth: 2,
        borderColor: tint,
        borderRadius: radius.sm,
        padding: 2, // gap between the two rings, like a real rubber stamp
        opacity: 0.92,
        transform: [{ rotate: `${rotate}deg` }],
      }}
    >
      <View
        style={{
          borderWidth: 1,
          borderColor: tint,
          paddingHorizontal: spacing.sm,
          paddingVertical: 2,
        }}
      >
        <AppText variant="label" color={tint} style={{ fontWeight: 'bold' }}>
          {label}
        </AppText>
      </View>
    </View>
  );
}
