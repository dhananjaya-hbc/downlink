import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

// "RECEIVING▌" with a blinking cursor + 3 skeleton slips
export function LoadingState() {
  const { colors, spacing, radius, borderWidth } = useTheme();
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setCursorOn((on) => !on), 500);
    return () => clearInterval(id); // stop the timer when the component unmounts
  }, []);

  return (
    <View accessibilityLabel="Receiving transmissions" accessibilityRole="progressbar">
      <AppText variant="label" style={{ marginBottom: spacing.lg }}>
        RECEIVING{cursorOn ? '▌' : ' '}
      </AppText>
      {[0, 1, 2].map((i) => (
        <View
          key={i}
          style={{
            height: 110,
            marginBottom: spacing.md,
            backgroundColor: colors.surface,
            borderWidth,
            borderColor: colors.border,
            borderStyle: 'dashed',
            borderRadius: radius.sm,
            opacity: 0.6,
          }}
        />
      ))}
    </View>
  );
}
