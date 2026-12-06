import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface User {
  id: number;
  username: string;
  firstName: string;
}

interface AuthState {
  user: User | null; // in memory only; the token lives in SecureStore (Step 7)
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
