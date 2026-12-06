import NetInfo from '@react-native-community/netinfo';
import { setupListeners } from '@reduxjs/toolkit/query';
import { AppState } from 'react-native';

import { setConnected } from '@/features/offline/networkSlice';
import type { AppDispatch } from './store';

// RTK Query's default listeners use browser events (window online/offline/focus),
// which are unreliable in React Native. Here we feed it NetInfo + AppState instead.
// Returns an unsubscribe function for cleanup.
export function startNetworkListeners(dispatch: AppDispatch) {
  return setupListeners(
    dispatch,
    (_dispatch, { onFocus, onFocusLost, onOnline, onOffline }) => {
      let wasOnline: boolean | undefined; // unknown until NetInfo's first report

      const unsubscribeNet = NetInfo.addEventListener((state) => {
        // isInternetReachable is null while NetInfo is still checking; only false means "no internet"
        const online = Boolean(state.isConnected) && state.isInternetReachable !== false;
        dispatch(setConnected(online));

        // Tell RTK Query only about real changes, not the first report at startup
        if (wasOnline === false && online) onOnline(); // -> refetchOnReconnect queries re-run
        if (wasOnline !== false && !online) onOffline();
        wasOnline = online;
      });

      // App comes to the foreground / goes to the background
      const appStateSub = AppState.addEventListener('change', (status) => {
        if (status === 'active') onFocus();
        else onFocusLost();
      });

      return () => {
        unsubscribeNet();
        appStateSub.remove();
      };
    },
  );
}
