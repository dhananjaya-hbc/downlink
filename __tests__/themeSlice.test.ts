import reducer, { setMode, toggleMode } from '@/features/station/themeSlice';

describe('themeSlice', () => {
  it('starts in Day Ops', () => {
    expect(reducer(undefined, { type: 'init' })).toEqual({ mode: 'day' });
  });

  it('toggles between day and night', () => {
    let state = reducer({ mode: 'day' }, toggleMode());
    expect(state.mode).toBe('night');
    state = reducer(state, toggleMode());
    expect(state.mode).toBe('day');
  });

  it('setMode sets the mode directly', () => {
    expect(reducer({ mode: 'day' }, setMode('night'))).toEqual({ mode: 'night' });
  });

  it('setMode keeps night when already night', () => {
    expect(reducer({ mode: 'night' }, setMode('night'))).toEqual({ mode: 'night' });
  });
});
