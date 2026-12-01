import { describe, expect, it } from 'vitest';
import { addRecent, removeRecent } from './recentSearches';

describe('addRecent', () => {
  it('places a new city at the front of the list', () => {
    expect(addRecent(['Oslo', 'Kyoto'], 'Almaty')).toEqual(['Almaty', 'Oslo', 'Kyoto']);
  });

  it('moves duplicates to the front ignoring case', () => {
    expect(addRecent(['Oslo', 'Almaty', 'Kyoto'], 'almaty')).toEqual([
      'almaty',
      'Oslo',
      'Kyoto',
    ]);
  });

  it('keeps at most five cities', () => {
    const existing = ['Oslo', 'Kyoto', 'Berlin', 'Seoul', 'Astana'];
    expect(addRecent(existing, 'Almaty')).toEqual([
      'Almaty',
      'Oslo',
      'Kyoto',
      'Berlin',
      'Seoul',
    ]);
  });
});

describe('removeRecent', () => {
  it('removes a city ignoring case without mutating the input array', () => {
    const initial = ['Almaty', 'Oslo', 'Kyoto'];
    expect(removeRecent(initial, 'oslo')).toEqual(['Almaty', 'Kyoto']);
    expect(initial).toEqual(['Almaty', 'Oslo', 'Kyoto']);
  });
});