import { createSlice } from '@reduxjs/toolkit';

import { articlesApi } from '@/features/articles/articlesApi';
import { flattenPages } from '@/features/articles/flattenPages';
import type { Article } from '@/features/articles/types';

interface CacheState {
  lastArticles: Article[]; // "onboard records": the last list we received
  lastSyncedAt: number | null; // ms timestamp of that fetch
}

// Keep the onboard copy small: at most this many of the loaded articles are saved
const MAX_CACHED = 100;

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
        // payload is { pages: Article[][] }: all pages loaded so far
        state.lastArticles = flattenPages(action.payload.pages).slice(0, MAX_CACHED);
        state.lastSyncedAt = action.meta.fulfilledTimeStamp;
      },
    );
  },
});

export default cacheSlice.reducer;
