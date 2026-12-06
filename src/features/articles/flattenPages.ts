import type { Article } from './types';

// Joins the loaded pages into one list and drops repeats.
// Offset paging can repeat an article: if a new one is published while you scroll,
// every later page shifts by one, so the last item of page 1 shows up again on page 2.
export function flattenPages(pages: Article[][]): Article[] {
  const seen = new Set<number>();
  const result: Article[] = [];
  for (const article of pages.flat()) {
    if (!seen.has(article.id)) {
      seen.add(article.id);
      result.push(article);
    }
  }
  return result;
}
