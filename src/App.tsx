import { DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { persistor, store } from '@/app/store';
import { NetworkEffects } from '@/features/offline/components/NetworkEffects';
import RootNavigator from '@/navigation/RootNavigator';
import { fontAssets } from '@/theme/fonts';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { dayTheme } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync();

// Map our tokens onto React Navigation's theme (headers, tab bar, backgrounds)
const c = dayTheme.colors;
const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: c.background,
    card: c.surface,
    text: c.text,
    border: c.border,
    primary: c.primary,
  },
};

export default function App() {
  const [fontsLoaded] = useFonts(fontAssets);

  useEffect(() => {
    if (fontsLoaded) SplashScreen.hideAsync();
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <Provider store={store}>
      {/* PersistGate waits until saved state is loaded from AsyncStorage */}
      <PersistGate loading={null} persistor={persistor}>
        <NetworkEffects />
        <SafeAreaProvider>
          <ThemeProvider mode="day">
            <NavigationContainer theme={navTheme}>
              <RootNavigator />
            </NavigationContainer>
            <StatusBar style="dark" />
          </ThemeProvider>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}
