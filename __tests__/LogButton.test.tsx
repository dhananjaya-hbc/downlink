import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Provider } from 'react-redux';

import { ErrorState } from '@/components/ErrorState';
import type { Article } from '@/features/articles/types';
import { LogButton } from '@/features/favourites/components/LogButton';
import favouritesReducer from '@/features/favourites/favouritesSlice';
import { ThemeProvider } from '@/theme/ThemeProvider';

const article: Article = {
  id: 7,
  title: 'Test transmission',
  summary: 'Summary',
  image_url: 'https://example.com/a.jpg',
  news_site: 'Test News',
  url: 'https://example.com/a',
  published_at: '2026-12-06T06:00:00Z',
};

// A tiny store with only the favourites slice: no AsyncStorage, no network
// In RNTL v14, render and fireEvent are async, so they are awaited.
async function renderLogButton() {
  const store = configureStore({ reducer: { favourites: favouritesReducer } });
  await render(
    <Provider store={store}>
      <ThemeProvider>
        <LogButton article={article} showLabel />
      </ThemeProvider>
    </Provider>,
  );
  return store;
}

describe('LogButton', () => {
  it('logs the article when pressed and changes its label', async () => {
    const store = await renderLogButton();

    await fireEvent.press(screen.getByLabelText('Log transmission'));

    expect(store.getState().favourites.items).toEqual([article]);
    expect(screen.getByLabelText('Remove from log')).toBeTruthy();
  });

  it('removes the article when pressed again', async () => {
    const store = await renderLogButton();

    await fireEvent.press(screen.getByLabelText('Log transmission'));
    await fireEvent.press(screen.getByLabelText('Remove from log'));

    expect(store.getState().favourites.items).toEqual([]);
    expect(screen.getByLabelText('Log transmission')).toBeTruthy();
  });

  it('ErrorState calls onRetry when Retry is pressed', async () => {
    const onRetry = jest.fn();
    await render(
      <ThemeProvider>
        <ErrorState message="Fault" onRetry={onRetry} />
      </ThemeProvider>,
    );
    await fireEvent.press(screen.getByLabelText('Retry'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
