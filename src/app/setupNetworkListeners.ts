import NetInfo from '@react-native-community/netinfo';

import { setConnected } from '@/features/offline/networkSlice';
import type { AppDispatch } from './store';

// Subscribes to connectivity changes and mirrors them into Redux.
// Returns an unsubscribe function for cleanup.
export function startNetworkListener(dispatch: AppDispatch) {
  return NetInfo.addEventListener((state) => {
    // isInternetReachable can be null while NetInfo is still checking; only false means "no internet"
    const online = Boolean(state.isConnected) && state.isInternetReachable !== false;
    dispatch(setConnected(online));
  });
}
