import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store';
import type { ThemeMode } from '@/theme/tokens';

interface ThemeState {
  mode: ThemeMode; // 'day' = Day Ops, 'night' = Night Ops
}

const initialState: ThemeState = { mode: 'day' };

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
    toggleMode(state) {
      state.mode = state.mode === 'day' ? 'night' : 'day';
    },
  },
});

export const { setMode, toggleMode } = themeSlice.actions;
export default themeSlice.reducer;

export const selectThemeMode = (state: RootState) => state.theme.mode;
