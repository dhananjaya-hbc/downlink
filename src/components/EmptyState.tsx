import Feather from '@expo/vector-icons/Feather';
import { View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

interface Props {
  title: string;
  message: string;
}

export function EmptyState({ title, message }: Props) {
  const { colors, spacing } = useTheme();
  return (
    <View style={{ alignItems: 'center', padding: spacing.xl }}>
      <View
        style={{
          width: 80,
          height: 80,
          borderRadius: 40,
          borderWidth: 2,
          borderStyle: 'dashed',
          borderColor: colors.textMuted,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Feather name="inbox" size={36} color={colors.textMuted} />
      </View>
      <AppText variant="heading" style={{ marginTop: spacing.md }}>
        {title}
      </AppText>
      <AppText variant="body" color={colors.textMuted} style={{ textAlign: 'center' }}>
        {message}
      </AppText>
    </View>
  );
}
