import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  type Theme as NavTheme,
} from '@react-navigation/native';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { useAppSelector } from '@/app/hooks';
import { persistor, store } from '@/app/store';
import { NetworkEffects } from '@/features/offline/components/NetworkEffects';
import { selectThemeMode } from '@/features/station/themeSlice';
import RootNavigator from '@/navigation/RootNavigator';
import { fontAssets } from '@/theme/fonts';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { dayTheme, nightTheme } from '@/theme/tokens';

SplashScreen.preventAutoHideAsync();

// Map our tokens onto React Navigation's theme (headers, tab bar, backgrounds)
function buildNavTheme(mode: 'day' | 'night'): NavTheme {
  const base = mode === 'night' ? DarkTheme : DefaultTheme;
  const { colors } = mode === 'night' ? nightTheme : dayTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      primary: colors.primary,
    },
  };
}

// Lives inside the Redux Provider so it can read the saved Day/Night choice
function ThemedApp() {
  const mode = useAppSelector(selectThemeMode);
  return (
    <SafeAreaProvider>
      <ThemeProvider mode={mode}>
        <NavigationContainer theme={buildNavTheme(mode)}>
          <RootNavigator />
        </NavigationContainer>
        <StatusBar style={mode === 'night' ? 'light' : 'dark'} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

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
        <ThemedApp />
      </PersistGate>
    </Provider>
  );
}
