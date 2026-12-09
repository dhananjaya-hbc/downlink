import reducer, {
  addFavourite,
  removeFavourite,
  toggleFavourite,
} from '@/features/favourites/favouritesSlice';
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

const empty = { items: [] };

describe('favouritesSlice', () => {
  it('stores the full article when added', () => {
    const state = reducer(empty, addFavourite(makeArticle(1)));
    expect(state.items).toEqual([makeArticle(1)]);
  });

  it('does not create duplicates', () => {
    let state = reducer(empty, addFavourite(makeArticle(1)));
    state = reducer(state, addFavourite(makeArticle(1)));
    expect(state.items).toHaveLength(1);
  });

  it('removes an article by id and keeps the others', () => {
    let state = reducer(empty, addFavourite(makeArticle(1)));
    state = reducer(state, addFavourite(makeArticle(2)));
    state = reducer(state, removeFavourite(1));
    expect(state.items.map((a) => a.id)).toEqual([2]);
  });

  it('toggle adds when missing and removes when present', () => {
    let state = reducer(empty, toggleFavourite(makeArticle(5)));
    expect(state.items).toHaveLength(1);
    state = reducer(state, toggleFavourite(makeArticle(5)));
    expect(state.items).toHaveLength(0);
  });

  it('removing an id that is not logged leaves state unchanged', () => {
    const state = reducer(empty, addFavourite(makeArticle(1)));
    expect(reducer(state, removeFavourite(99))).toEqual(state);
  });
});
