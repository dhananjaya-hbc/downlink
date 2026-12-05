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
      <Feather name="inbox" size={40} color={colors.textMuted} />
      <AppText variant="heading" style={{ marginTop: spacing.md }}>
        {title}
      </AppText>
      <AppText variant="body" color={colors.textMuted} style={{ textAlign: 'center' }}>
        {message}
      </AppText>
    </View>
  );
}
