import type { NavigatorScreenParams } from '@react-navigation/native';

// One param list per navigator. `undefined` = the screen takes no params.

export type AuthStackParamList = {
  // registered: true after a successful Enlist, so Login can show a message
  Login: { registered?: boolean } | undefined;
  Register: undefined;
};

export type TransmissionsStackParamList = {
  Transmissions: undefined;
  // Details receives ONLY an id; it loads its own data (assignment rule).
  Details: { id: number };
};

export type MainTabParamList = {
  TransmissionsTab: NavigatorScreenParams<TransmissionsStackParamList>;
  Logbook: undefined;
  Station: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
