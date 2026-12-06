import { createSlice } from '@reduxjs/toolkit';

import { articlesApi } from '@/features/articles/articlesApi';
import type { Article } from '@/features/articles/types';

interface CacheState {
  lastArticles: Article[]; // "onboard records": the last list we received
  lastSyncedAt: number | null; // ms timestamp of that fetch
}

const initialState: CacheState = { lastArticles: [], lastSyncedAt: null };

const cacheSlice = createSlice({
  name: 'cache',
  initialState,
  reducers: {},
  // No reducers of its own: it reacts to an action from another slice/API.
  extraReducers: (builder) => {
    builder.addMatcher(
      articlesApi.endpoints.getArticles.matchFulfilled,
      (state, action) => {
        state.lastArticles = action.payload;
        state.lastSyncedAt = action.meta.fulfilledTimeStamp;
      },
    );
  },
});

export default cacheSlice.reducer;
