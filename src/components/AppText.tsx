import { Text, type TextProps } from 'react-native';

import { useTheme } from '@/theme/useTheme';

type Variant = 'title' | 'heading' | 'label' | 'body' | 'caption';

interface Props extends TextProps {
  variant?: Variant;
  color?: string; // overrides the default text colour
}

export function AppText({ variant = 'body', color, style, ...rest }: Props) {
  const { colors, fontFamily } = useTheme();

  const variants = {
    title: { fontFamily: fontFamily.monoBold, fontSize: 28 },
    heading: { fontFamily: fontFamily.monoBold, fontSize: 20 },
    // Labels are UPPERCASE with letter-spacing, like telex codes (TX-24813)
    label: {
      fontFamily: fontFamily.mono,
      fontSize: 13,
      letterSpacing: 1.5,
      textTransform: 'uppercase' as const,
    },
    body: { fontFamily: fontFamily.body, fontSize: 16, lineHeight: 22 },
    caption: { fontFamily: fontFamily.body, fontSize: 13, color: colors.textMuted },
  };

  // Titles and headings are announced as headings by screen readers
  const isHeading = variant === 'title' || variant === 'heading';

  return (
    <Text
      accessibilityRole={isHeading ? 'header' : undefined}
      maxFontSizeMultiplier={1.4} // a huge system font must not break stamps and banners
      {...rest}
      style={[{ color: color ?? colors.text }, variants[variant], style]}
    />
  );
}
