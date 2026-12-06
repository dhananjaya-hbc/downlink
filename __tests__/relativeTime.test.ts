import { formatRelativeTime } from '@/utils/relativeTime';

const NOW = new Date('2026-12-06T12:00:00Z').getTime();

describe('formatRelativeTime', () => {
  it('shows minutes under an hour', () => {
    expect(formatRelativeTime('2026-12-06T11:45:00Z', NOW)).toBe('T+15m');
  });

  it('shows hours under a day', () => {
    expect(formatRelativeTime('2026-12-06T09:00:00Z', NOW)).toBe('T+3h');
  });

  // TODO (your turn): add a test for days, e.g. 2 days ago -> 'T+2d'

  it('never goes negative for dates in the future', () => {
    expect(formatRelativeTime('2026-12-06T13:00:00Z', NOW)).toBe('T+0m');
  });
});
