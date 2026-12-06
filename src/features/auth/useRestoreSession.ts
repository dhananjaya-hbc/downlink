import { useEffect, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { authApi } from './authApi';
import { clearSession, setUser } from './authSlice';
import { deleteToken, getToken } from './tokenStorage';

// On app start: check the saved token with the server, but never block a user who
// already has a saved profile. Returns true while we must wait (no saved profile yet).
export function useRestoreSession() {
  const dispatch = useAppDispatch();
  // The profile (name only, never the token) is restored from AsyncStorage by redux-persist
  const hasSavedUser = useAppSelector((state) => state.auth.user !== null);
  const [isRestoring, setIsRestoring] = useState(!hasSavedUser);

  useEffect(() => {
    async function restore() {
      try {
        const token = await getToken();
        if (!token) {
          dispatch(clearSession()); // a profile without a token is not a valid session
          return;
        }

        const request = dispatch(authApi.endpoints.getMe.initiate());
        try {
          const me = await request.unwrap();
          dispatch(
            setUser({ id: me.id, username: me.username, firstName: me.firstName }),
          );
        } catch (error) {
          // 400/401/403 = token expired or invalid: end the session.
          // Network error (offline): keep the saved profile and stay signed in.
          const status = (error as { status?: number | string }).status;
          if (status === 400 || status === 401 || status === 403) {
            await deleteToken();
            dispatch(clearSession());
          }
        } finally {
          request.unsubscribe();
        }
      } finally {
        setIsRestoring(false);
      }
    }
    restore();
    // Runs once at startup. hasSavedUser only decides the initial gate above.
  }, [dispatch]);

  return isRestoring;
}
