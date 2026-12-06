import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from 'redux-persist';

import { articlesApi } from '@/features/articles/articlesApi';
import { authApi } from '@/features/auth/authApi';
import authReducer from '@/features/auth/authSlice';
import favouritesReducer from '@/features/favourites/favouritesSlice';
import cacheReducer from '@/features/offline/cacheSlice';
import networkReducer from '@/features/offline/networkSlice';
import themeReducer from '@/features/station/themeSlice';
import { createAuthPersistConfig, createPersistConfig } from './persistConfig';

// Every slice / API reducer is added here as we build it.
const rootReducer = combineReducers({
  // Nested persist: only auth.user is saved (see persistConfig.ts); the token never is
  auth: persistReducer(
    createAuthPersistConfig<ReturnType<typeof authReducer>>(),
    authReducer,
  ),
  network: networkReducer, // NOT persisted: connectivity is only true right now
  cache: cacheReducer, // persisted: the last article list (onboard records)
  theme: themeReducer, // persisted: Day Ops / Night Ops choice
  favourites: favouritesReducer, // persisted (see persistConfig.ts)
  [authApi.reducerPath]: authApi.reducer,
  [articlesApi.reducerPath]: articlesApi.reducer,
});

const persistedReducer = persistReducer(
  createPersistConfig<ReturnType<typeof rootReducer>>(),
  rootReducer,
);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefault) =>
    getDefault({
      // redux-persist dispatches actions holding functions; tell the
      // serializable-check middleware to ignore those specific ones.
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(authApi.middleware, articlesApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
