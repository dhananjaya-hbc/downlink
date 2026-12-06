import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import type { Article, ArticleListResponse } from './types';

export const articlesApi = createApi({
  reducerPath: 'articlesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://api.spaceflightnewsapi.net/v4' }),
  // Re-run active queries when the connection returns or the app comes back to the foreground.
  // These need the custom listeners in app/setupNetworkListeners.ts.
  refetchOnReconnect: true,
  refetchOnFocus: true,
  endpoints: (builder) => ({
    // Latest 20 articles. We unwrap `results` so callers just get Article[].
    getArticles: builder.query<Article[], void>({
      query: () => '/articles/?limit=20',
      transformResponse: (response: ArticleListResponse) => response.results,
    }),
    // One article by id. Each id is cached separately.
    getArticle: builder.query<Article, number>({
      query: (id) => `/articles/${id}/`,
    }),
  }),
});

export const { useGetArticlesQuery, useGetArticleQuery } = articlesApi;
