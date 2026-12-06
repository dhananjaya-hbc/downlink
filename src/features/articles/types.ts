// Fields we use from the Spaceflight News API v4
export interface Article {
  id: number;
  title: string;
  summary: string;
  image_url: string;
  news_site: string;
  url: string;
  published_at: string; // ISO date, e.g. 2026-12-06T06:00:31Z
}

// The list endpoint wraps results like this
export interface ArticleListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
}
