import { createContext, type ReactNode } from 'react';

import { dayTheme, nightTheme, type Theme, type ThemeMode } from './tokens';

export const ThemeContext = createContext<Theme>(dayTheme);

interface Props {
  mode?: ThemeMode; // later (Step 19) this comes from Redux
  children: ReactNode;
}

export function ThemeProvider({ mode = 'day', children }: Props) {
  const theme = mode === 'night' ? nightTheme : dayTheme;
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}
