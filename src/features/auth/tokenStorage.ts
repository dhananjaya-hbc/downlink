import * as SecureStore from 'expo-secure-store';

// The access token lives ONLY here (iOS Keychain / Android Keystore).
// Never put it in Redux, redux-persist or AsyncStorage.
const TOKEN_KEY = 'accessToken';

export function saveToken(token: string) {
  return SecureStore.setItemAsync(TOKEN_KEY, token);
}

export function getToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export function deleteToken() {
  return SecureStore.deleteItemAsync(TOKEN_KEY);
}
