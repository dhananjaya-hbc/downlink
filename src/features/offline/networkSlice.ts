import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { articlesApi } from '@/features/articles/articlesApi';
import { flattenPages } from '@/features/articles/flattenPages';

interface NetworkState {
  isConnected: boolean;
  // true for a moment after the connection comes back: drives the "DOWNLINK RESTORED" bar
  justReconnected: boolean;
  // how many transmissions the automatic refresh brought in (shown in the restored bar)
  syncedCount: number | null;
}

// Assume online until NetInfo tells us otherwise (avoids a flash of the offline banner)
const initialState: NetworkState = {
  isConnected: true,
  justReconnected: false,
  syncedCount: null,
};

const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    setConnected(state, action: PayloadAction<boolean>) {
      const wasOffline = !state.isConnected;
      state.isConnected = action.payload;
      // Only a real offline -> online change counts as "reconnected"
      if (action.payload && wasOffline) {
        state.justReconnected = true;
        state.syncedCount = null; // filled in when the refresh finishes
      }
      if (!action.payload) {
        state.justReconnected = false;
        state.syncedCount = null;
      }
    },
    clearReconnected(state) {
      state.justReconnected = false;
    },
  },
  extraReducers: (builder) => {
    // The list refresh that follows a reconnect: remember how many items arrived
    builder.addMatcher(
      articlesApi.endpoints.getArticles.matchFulfilled,
      (state, action) => {
        if (state.justReconnected)
          state.syncedCount = flattenPages(action.payload.pages).length;
      },
    );
  },
});

export const { setConnected, clearReconnected } = networkSlice.actions;
export default networkSlice.reducer;
