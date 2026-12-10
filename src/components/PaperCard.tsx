import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme/useTheme';

interface Props {
  children: ReactNode;
  style?: StyleProp<ViewStyle>; // outer spacing, e.g. marginBottom
  offset?: number; // how far the "stack of paper" peeks out
}

// A paper slip with a solid offset layer behind it (flat "printed" depth, no blur).
export function PaperCard({ children, style, offset = 6 }: Props) {
  const { colors, radius, borderWidth, mode } = useTheme();

  return (
    <View style={[{ marginRight: offset, marginBottom: offset }, style]}>
      <View
        style={{
          position: 'absolute',
          top: offset,
          left: offset,
          right: -offset,
          bottom: -offset,
          borderRadius: radius.sm,
          backgroundColor: mode === 'day' ? colors.text : colors.primary,
          opacity: mode === 'day' ? 1 : 0.45,
        }}
      />
      <View
        style={{
          backgroundColor: colors.surface,
          borderWidth,
          borderColor: colors.border,
          borderRadius: radius.sm,
          overflow: 'hidden',
        }}
      >
        {children}
      </View>
    </View>
  );
}
