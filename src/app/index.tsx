// TEMPORARY test screen for Step 2: proves tokens + fonts work.
import { ScrollView, Text, View } from 'react-native';

import { useTheme } from '@/theme/useTheme';

export default function ThemePreview() {
  const t = useTheme();
  const swatches = Object.entries(t.colors);

  return (
    <ScrollView style={{ backgroundColor: t.colors.background }}>
      <View style={{ padding: t.spacing.xl, paddingTop: 64 }}>
        <Text
          style={{
            fontFamily: t.fontFamily.monoBold,
            fontSize: 28,
            color: t.colors.text,
          }}
        >
          DOWNLINK
        </Text>
        <Text style={{ fontFamily: t.fontFamily.body, color: t.colors.textMuted }}>
          Space news, received. (IBM Plex Sans body text)
        </Text>
        {swatches.map(([name, value]) => (
          <View
            key={name}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: t.spacing.sm,
            }}
          >
            <View
              style={{
                width: 48,
                height: 48,
                backgroundColor: value,
                borderWidth: t.borderWidth,
                borderColor: t.colors.border,
                borderRadius: t.radius.sm,
              }}
            />
            <Text
              style={{
                marginLeft: t.spacing.md,
                fontFamily: t.fontFamily.mono,
                color: t.colors.text,
              }}
            >
              {name.toUpperCase()}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
