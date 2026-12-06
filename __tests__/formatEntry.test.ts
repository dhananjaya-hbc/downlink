import { formatEntry } from '@/utils/formatEntry';

describe('formatEntry', () => {
  it('pads the first entry to three digits', () => {
    expect(formatEntry(0)).toBe('ENTRY 001');
  });

  it('counts from 1 and keeps two-digit numbers padded', () => {
    expect(formatEntry(11)).toBe('ENTRY 012');
  });

  it('does not pad numbers that already have three digits', () => {
    expect(formatEntry(99)).toBe('ENTRY 100');
  });
});
