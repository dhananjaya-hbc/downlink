import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface NetworkState {
  isConnected: boolean;
  // true for a moment after the connection comes back: drives the "DOWNLINK RESTORED" bar
  justReconnected: boolean;
}

// Assume online until NetInfo tells us otherwise (avoids a flash of the offline banner)
const initialState: NetworkState = { isConnected: true, justReconnected: false };

const networkSlice = createSlice({
  name: 'network',
  initialState,
  reducers: {
    setConnected(state, action: PayloadAction<boolean>) {
      const wasOffline = !state.isConnected;
      state.isConnected = action.payload;
      // Only a real offline -> online change counts as "reconnected"
      if (action.payload && wasOffline) state.justReconnected = true;
      if (!action.payload) state.justReconnected = false;
    },
    clearReconnected(state) {
      state.justReconnected = false;
    },
  },
});

export const { setConnected, clearReconnected } = networkSlice.actions;
export default networkSlice.reducer;
