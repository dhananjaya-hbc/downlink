import type { AppDispatch } from '@/app/store';
import { authApi } from './authApi';
import { clearSession } from './authSlice';
import { deleteToken } from './tokenStorage';

// "End Session": delete the token first, then clear in-memory state.
// Favourites and the cached article list are NOT touched, so they stay available.
export const endSession = () => async (dispatch: AppDispatch) => {
  await deleteToken();
  dispatch(clearSession());
  dispatch(authApi.util.resetApiState()); // forget cached /auth/me and login results
};
