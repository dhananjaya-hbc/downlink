import Feather from '@expo/vector-icons/Feather';
import { View } from 'react-native';

import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';
import { Button } from './Button';

interface Props {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: Props) {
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
          borderColor: colors.danger,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Feather name="alert-triangle" size={36} color={colors.danger} />
      </View>
      <AppText variant="heading" style={{ marginTop: spacing.md }}>
        SIGNAL FAULT
      </AppText>
      <AppText
        variant="body"
        color={colors.textMuted}
        style={{ textAlign: 'center', marginVertical: spacing.md }}
      >
        {message}
      </AppText>
      <Button label="Retry" icon="refresh-cw" onPress={onRetry} />
    </View>
  );
}
