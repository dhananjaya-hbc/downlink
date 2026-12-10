import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { PaperCard } from './PaperCard';
import { AppText } from './AppText';

// "RECEIVING▌" with a blinking cursor + 3 skeleton slips
export function LoadingState() {
  const { colors, spacing } = useTheme();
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
        // Blank slip: header band + three "ink" bars
        <PaperCard key={i} style={{ marginBottom: spacing.lg }}>
          <View style={{ height: 28, backgroundColor: colors.secondary, opacity: 0.5 }} />
          <View style={{ padding: spacing.md, gap: spacing.sm }}>
            <View
              style={{
                height: 14,
                width: '80%',
                backgroundColor: colors.textMuted,
                opacity: 0.35,
              }}
            />
            <View
              style={{
                height: 14,
                width: '95%',
                backgroundColor: colors.textMuted,
                opacity: 0.25,
              }}
            />
            <View
              style={{
                height: 14,
                width: '60%',
                backgroundColor: colors.textMuted,
                opacity: 0.25,
              }}
            />
          </View>
        </PaperCard>
      ))}
    </View>
  );
}
