import { View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DetailsScreen from '@/features/articles/screens/DetailsScreen';
import TransmissionsScreen from '@/features/articles/screens/TransmissionsScreen';
import { SignalDot } from '@/features/offline/components/SignalDot';
import { CommanderBadge } from '@/features/auth/components/CommanderBadge';
import { useTheme } from '@/theme/useTheme';
import type { TransmissionsStackParamList } from './types';

const Stack = createNativeStackNavigator<TransmissionsStackParamList>();

export default function TransmissionsStack() {
  const { colors, fontFamily } = useTheme();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleStyle: { fontFamily: fontFamily.monoBold },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Transmissions"
        component={TransmissionsScreen}
        options={{
          title: 'TRANSMISSIONS',
          headerRight: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <SignalDot />
              <CommanderBadge />
            </View>
          ),
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'TRANSMISSION DECODED' }}
      />
    </Stack.Navigator>
  );
}
