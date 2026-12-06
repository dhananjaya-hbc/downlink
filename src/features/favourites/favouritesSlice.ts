import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { RootState } from '@/app/store';
import type { Article } from '@/features/articles/types';

interface FavouritesState {
  // The FULL article is stored (not just its id), so the Logbook and Details
  // keep working with no internet. Order = order logged (ENTRY 001, 002, ...).
  items: Article[];
}

const initialState: FavouritesState = { items: [] };

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    addFavourite(state, action: PayloadAction<Article>) {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if (!exists) state.items.push(action.payload); // never create duplicates
    },
    removeFavourite(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    toggleFavourite(state, action: PayloadAction<Article>) {
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index === -1) state.items.push(action.payload);
      else state.items.splice(index, 1);
    },
  },
});

export const { addFavourite, removeFavourite, toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;

// Selectors: components read state through these
export const selectFavourites = (state: RootState) => state.favourites.items;
export const selectIsFavourite = (id: number) => (state: RootState) =>
  state.favourites.items.some((item) => item.id === id);
