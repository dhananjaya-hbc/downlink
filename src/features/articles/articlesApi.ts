import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { Article, ArticleListResponse } from './types';

export const PAGE_SIZE = 20;

export const articlesApi = createApi({
  reducerPath: 'articlesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.spaceflightnewsapi.net/v4' }),
  // Re-run active queries when the connection returns. These need the custom listeners in
  // app/setupNetworkListeners.ts. (No refetchOnFocus: with many pages loaded, every return
  // from the browser would re-download all of them.)
  refetchOnReconnect: true,
  endpoints: (builder) => ({
    // Infinite list: data.pages is an array of pages (each an Article[]).
    // The page param is the `offset`: 0, 20, 40, ...
    getArticles: builder.infiniteQuery<Article[], void, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        // A short page means the end of the list. Otherwise ask for the next offset.
        getNextPageParam: (lastPage, _allPages, lastPageParam) =>
          lastPage.length < PAGE_SIZE ? undefined : lastPageParam + PAGE_SIZE,
      },
      query: ({ pageParam }) => `/articles/?limit=${PAGE_SIZE}&offset=${pageParam}`,
      transformResponse: (response: ArticleListResponse) => response.results,
    }),
    // One article by id. Each id is cached separately.
    getArticle: builder.query<Article, number>({
      query: (id) => `/articles/${id}/`,
    }),
  }),
});

export const { useGetArticlesInfiniteQuery, useGetArticleQuery } = articlesApi;
