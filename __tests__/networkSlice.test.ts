import reducer, { clearReconnected, setConnected } from '@/features/offline/networkSlice';

const online = { isConnected: true, justReconnected: false };
const offline = { isConnected: false, justReconnected: false };

describe('networkSlice', () => {
  it('marks justReconnected when going from offline to online', () => {
    const state = reducer(offline, setConnected(true));
    expect(state).toEqual({ isConnected: true, justReconnected: true });
  });

  it('does not mark justReconnected when already online', () => {
    const state = reducer(online, setConnected(true));
    expect(state.justReconnected).toBe(false);
  });

  it('going offline clears the reconnected flag', () => {
    const state = reducer(
      { isConnected: true, justReconnected: true },
      setConnected(false),
    );
    expect(state).toEqual({ isConnected: false, justReconnected: false });
  });

  it('clearReconnected hides the restored bar', () => {
    const state = reducer(
      { isConnected: true, justReconnected: true },
      clearReconnected(),
    );
    expect(state).toEqual({ isConnected: true, justReconnected: false });
  });
});
