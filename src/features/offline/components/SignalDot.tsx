import { View } from 'react-native';

import { useAppSelector } from '@/app/hooks';
import { useTheme } from '@/theme/useTheme';
import { selectIsOnline } from '../selectors';

// Small status light: green = online, red = offline
export function SignalDot() {
  const isOnline = useAppSelector(selectIsOnline);
  const { colors } = useTheme();
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={isOnline ? 'Online' : 'Offline'}
      style={{
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: isOnline ? colors.success : colors.danger,
      }}
    />
  );
}
