import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAppSelector } from '@/app/hooks';
import { LoadingState } from '@/components/LoadingState';
import { Screen } from '@/components/Screen';
import { useRestoreSession } from '@/features/auth/useRestoreSession';
import AuthStack from './AuthStack';
import MainTabs from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const isSignedIn = useAppSelector((state) => state.auth.user !== null);
  const isRestoring = useRestoreSession();

  // Don't flash the login form while we check for a saved session
  if (isRestoring) {
    return (
      <Screen>
        <LoadingState />
      </Screen>
    );
  }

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
