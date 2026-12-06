import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PersistConfig } from 'redux-persist';

// Only these slices are saved to AsyncStorage and restored on launch.
// `auth` is deliberately NOT here: the token must never touch AsyncStorage.
// (Slices are added to the store in later steps: favourites 13, cache 16, theme 19.)
export const PERSISTED_KEYS = ['favourites', 'cache', 'theme'];

export function createPersistConfig<S>(): PersistConfig<S> {
  return {
    key: 'root',
    storage: AsyncStorage,
    whitelist: PERSISTED_KEYS,
  };
}

// The signed-in user's profile (id, username, first name) is saved so the app can open
// offline. It is NOT the token: the token stays in SecureStore only.
export function createAuthPersistConfig<S>(): PersistConfig<S> {
  return {
    key: 'auth',
    storage: AsyncStorage,
    whitelist: ['user'],
  };
}
