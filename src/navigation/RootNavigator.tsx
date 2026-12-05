import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAppSelector } from '@/app/hooks';
import AuthStack from './AuthStack';
import MainTabs from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Only ONE of these exists at a time: signing in swaps the whole flow */}
      {isSignedIn ? (
        <Stack.Screen name="Main" component={MainTabs} />
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
