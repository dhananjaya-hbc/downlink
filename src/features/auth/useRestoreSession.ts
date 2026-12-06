import { useEffect, useState } from 'react';

import { useAppDispatch } from '@/app/hooks';
import { authApi } from './authApi';
import { setUser } from './authSlice';
import { deleteToken, getToken } from './tokenStorage';

// On app start: if a token is saved, ask the server who it belongs to.
// Returns true while that check is running.
export function useRestoreSession() {
  const dispatch = useAppDispatch();
  const [isRestoring, setIsRestoring] = useState(true);

  useEffect(() => {
    async function restore() {
      try {
        const token = await getToken();
        if (!token) return;

        const request = dispatch(authApi.endpoints.getMe.initiate());
        try {
          const me = await request.unwrap();
          dispatch(
            setUser({ id: me.id, username: me.username, firstName: me.firstName }),
          );
        } catch (error) {
          // 401/403 = token is expired or invalid, so throw it away.
          // Network errors keep the token (see "offline sign-in" note in the roadmap, Step 15+).
          const status = (error as { status?: number | string }).status;
          if (status === 400 || status === 401 || status === 403) await deleteToken();
        } finally {
          request.unsubscribe();
        }
      } finally {
        setIsRestoring(false);
      }
    }
    restore();
  }, [dispatch]);

  return isRestoring;
}
