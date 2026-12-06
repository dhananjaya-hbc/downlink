import { flattenPages } from '@/features/articles/flattenPages';
import type { Article } from '@/features/articles/types';

const makeArticle = (id: number): Article => ({
  id,
  title: `Article ${id}`,
  summary: 'Summary',
  image_url: 'https://example.com/a.jpg',
  news_site: 'Test News',
  url: 'https://example.com/a',
  published_at: '2026-12-06T06:00:00Z',
});

describe('flattenPages', () => {
  it('joins pages in order', () => {
    const pages = [[makeArticle(3), makeArticle(2)], [makeArticle(1)]];
    expect(flattenPages(pages).map((a) => a.id)).toEqual([3, 2, 1]);
  });

  it('removes an article that appears on two pages', () => {
    // Article 2 shifted onto page 2 because a new article was published meanwhile
    const pages = [
      [makeArticle(3), makeArticle(2)],
      [makeArticle(2), makeArticle(1)],
    ];
    expect(flattenPages(pages).map((a) => a.id)).toEqual([3, 2, 1]);
  });

  it('returns an empty list when there are no pages', () => {
    expect(flattenPages([])).toEqual([]);
  });
});
