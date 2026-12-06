import { useEffect } from 'react';

import { startNetworkListeners } from '@/app/setupNetworkListeners';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { clearReconnected } from '../networkSlice';
import { selectJustReconnected } from '../selectors';

// Renders nothing; just runs the two network side effects once for the whole app.
export function NetworkEffects() {
  const dispatch = useAppDispatch();
  const justReconnected = useAppSelector(selectJustReconnected);

  // 1) NetInfo + AppState -> Redux and RTK Query, for the lifetime of the app
  useEffect(() => startNetworkListeners(dispatch), [dispatch]);

  // 2) Hide the "restored" bar after ~2 seconds
  useEffect(() => {
    if (!justReconnected) return;
    const id = setTimeout(() => dispatch(clearReconnected()), 2000);
    return () => clearTimeout(id);
  }, [justReconnected, dispatch]);

  return null;
}
