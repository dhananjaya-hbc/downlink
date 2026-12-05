// Single source of truth for the "Apollo Telex" look.
// Every screen reads these through useTheme(); never hard-code colours.

export type ThemeMode = 'day' | 'night';

export interface Colors {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  primary: string;
  secondary: string;
  success: string;
  danger: string;
  border: string;
  hazardA: string; // offline stripes, colour 1
  hazardB: string; // offline stripes, colour 2
}

export const dayColors: Colors = {
  background: '#F3ECDD',
  surface: '#FBF7EE',
  text: '#1C1B19',
  textMuted: '#8C8577',
  primary: '#E4572E',
  secondary: '#1D3557',
  success: '#2F6B3B',
  danger: '#B3261E',
  border: '#1C1B19',
  hazardA: '#E4572E',
  hazardB: '#1C1B19',
};

export const nightColors: Colors = {
  background: '#16130F',
  surface: '#221D17',
  text: '#F1E6CF',
  textMuted: '#A39882',
  primary: '#FF7A4D',
  secondary: '#FFB347',
  success: '#7BC47F',
  danger: '#FF6B5E',
  border: 'rgba(241, 230, 207, 0.35)', // ink at low opacity
  hazardA: '#FFB347',
  hazardB: '#16130F',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { sm: 4 } as const;

export const borderWidth = 1.5;

// Minimum touch target (points). Use as minHeight / minWidth.
export const touchTarget = 48;

// Font family names must match the keys in fonts.ts
export const fontFamily = {
  mono: 'CourierPrime_400Regular',
  monoBold: 'CourierPrime_700Bold',
  body: 'IBMPlexSans_400Regular',
  bodyBold: 'IBMPlexSans_600SemiBold',
} as const;

export interface Theme {
  mode: ThemeMode;
  colors: Colors;
  spacing: typeof spacing;
  radius: typeof radius;
  borderWidth: number;
  touchTarget: number;
  fontFamily: typeof fontFamily;
}

export const dayTheme: Theme = {
  mode: 'day',
  colors: dayColors,
  spacing,
  radius,
  borderWidth,
  touchTarget,
  fontFamily,
};

export const nightTheme: Theme = { ...dayTheme, mode: 'night', colors: nightColors };
