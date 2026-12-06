import reducer, { clearReconnected, setConnected } from '@/features/offline/networkSlice';

const online = { isConnected: true, justReconnected: false, syncedCount: null };
const offline = { isConnected: false, justReconnected: false, syncedCount: null };
const justBack = { isConnected: true, justReconnected: true, syncedCount: null };

// The action RTK Query dispatches when getArticles succeeds
const articlesFulfilled = (count: number) => ({
  type: 'articlesApi/executeQuery/fulfilled',
  payload: {
    pages: [Array.from({ length: count }, (_, id) => ({ id }))],
    pageParams: [0],
  },
  meta: {
    arg: { endpointName: 'getArticles', originalArgs: undefined, type: 'query' },
    requestId: 'test',
    requestStatus: 'fulfilled',
    fulfilledTimeStamp: 1000,
  },
});

describe('networkSlice', () => {
  it('marks justReconnected when going from offline to online', () => {
    const state = reducer(offline, setConnected(true));
    expect(state).toEqual(justBack);
  });

  it('does not mark justReconnected when already online', () => {
    const state = reducer(online, setConnected(true));
    expect(state.justReconnected).toBe(false);
  });

  it('going offline clears the reconnected flag', () => {
    const state = reducer(justBack, setConnected(false));
    expect(state).toEqual(offline);
  });

  it('clearReconnected hides the restored bar', () => {
    const state = reducer(justBack, clearReconnected());
    expect(state).toEqual(online);
  });

  it('records how many transmissions synced right after a reconnect', () => {
    const state = reducer(justBack, articlesFulfilled(20));
    expect(state.syncedCount).toBe(20);
  });

  it('ignores normal refreshes when we did not just reconnect', () => {
    const state = reducer(online, articlesFulfilled(20));
    expect(state.syncedCount).toBeNull();
  });
});
