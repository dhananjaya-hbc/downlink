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
    // TODO (your turn): add a `clearSession` reducer that sets state.user back to null
  },
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;
