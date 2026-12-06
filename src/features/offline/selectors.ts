import type { RootState } from '@/app/store';

export const selectIsOnline = (state: RootState) => state.network.isConnected;
export const selectJustReconnected = (state: RootState) => state.network.justReconnected;
