import reducer from '@/features/offline/cacheSlice';
import { selectOfflineArticleById } from '@/features/offline/selectors';
import type { Article } from '@/features/articles/types';

const makeArticle = (id: number, title = `Article ${id}`): Article => ({
  id,
  title,
  summary: 'Summary',
  image_url: 'https://example.com/a.jpg',
  news_site: 'Test News',
  url: 'https://example.com/a',
  published_at: '2026-12-06T06:00:00Z',
});

// Builds the action RTK Query dispatches when a request succeeds
const fulfilled = (
  endpointName: string,
  payload: unknown,
  fulfilledTimeStamp = 1000,
) => ({
  type: 'articlesApi/executeQuery/fulfilled',
  payload,
  meta: {
    arg: { endpointName, originalArgs: undefined, type: 'query' },
    requestId: 'test',
    requestStatus: 'fulfilled',
    fulfilledTimeStamp,
  },
});

const empty = { lastArticles: [], lastSyncedAt: null };

describe('cacheSlice', () => {
  it('saves the article list and sync time when getArticles succeeds', () => {
    const list = [makeArticle(1), makeArticle(2)];
    const state = reducer(
      empty,
      fulfilled('getArticles', { pages: [list], pageParams: [0] }, 5000),
    );
    expect(state.lastArticles).toEqual(list);
    expect(state.lastSyncedAt).toBe(5000);
  });

  it('saves every loaded page, without duplicates', () => {
    const pages = [
      [makeArticle(3), makeArticle(2)],
      [makeArticle(2), makeArticle(1)],
    ];
    const state = reducer(
      empty,
      fulfilled('getArticles', { pages, pageParams: [0, 20] }),
    );
    expect(state.lastArticles.map((a) => a.id)).toEqual([3, 2, 1]);
  });

  it('ignores other endpoints such as getArticle', () => {
    const state = reducer(empty, fulfilled('getArticle', makeArticle(9)));
    expect(state).toEqual(empty);
  });
});

describe('selectOfflineArticleById', () => {
  const favourites = { items: [makeArticle(1, 'From favourites')] };
  const cache = {
    lastArticles: [makeArticle(1, 'From cache'), makeArticle(2, 'Only in cache')],
    lastSyncedAt: 1000,
  };
  const state = { favourites, cache };

  it('prefers the favourites copy over the cached copy', () => {
    expect(selectOfflineArticleById(1)(state)?.title).toBe('From favourites');
  });

  it('falls back to the cached list when the article is not logged', () => {
    expect(selectOfflineArticleById(2)(state)?.title).toBe('Only in cache');
  });

  it('returns undefined when the id is in neither place', () => {
    expect(selectOfflineArticleById(99)(state)).toBeUndefined();
  });
});
