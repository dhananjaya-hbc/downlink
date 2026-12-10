import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: number;
  username: string;
  firstName: string;
}

interface AuthState {
  user: User | null; // profile only (persisted for offline start); the token lives in SecureStore
}

const initialState: AuthState = { user: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    clearSession(state) {
      state.user = null;
    },
  },
});

export const { setUser, clearSession } = authSlice.actions;
export default authSlice.reducer;
