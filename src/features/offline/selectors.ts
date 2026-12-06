import type { RootState } from '@/app/store';
import type { Article } from '@/features/articles/types';

export const selectIsOnline = (state: RootState) => state.network.isConnected;
export const selectJustReconnected = (state: RootState) => state.network.justReconnected;

export const selectSyncedCount = (state: RootState) => state.network.syncedCount;

export const selectLastArticles = (state: RootState) => state.cache.lastArticles;
export const selectLastSyncedAt = (state: RootState) => state.cache.lastSyncedAt;

// Only the slices the fallback needs, so tests can pass a small fake state
type OfflineState = Pick<RootState, 'favourites' | 'cache'>;

// Find an article with no network: logged articles first, then the cached list.
export const selectOfflineArticleById =
  (id: number) =>
  (state: OfflineState): Article | undefined =>
    state.favourites.items.find((a) => a.id === id) ??
    state.cache.lastArticles.find((a) => a.id === id);
