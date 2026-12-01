import { describe, expect, it } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it('maps Open-Meteo codes to expected condition words', () => {
    expect(describeWeather(0)).toBe('Clear');
    expect(describeWeather(1)).toBe('Partly cloudy');
    expect(describeWeather(2)).toBe('Partly cloudy');
    expect(describeWeather(3)).toBe('Cloudy');
    expect(describeWeather(45)).toBe('Fog');
    expect(describeWeather(48)).toBe('Fog');
    expect(describeWeather(53)).toBe('Drizzle');
    expect(describeWeather(61)).toBe('Rain');
    expect(describeWeather(80)).toBe('Rain');
    expect(describeWeather(75)).toBe('Snow');
    expect(describeWeather(86)).toBe('Snow');
    expect(describeWeather(95)).toBe('Thunderstorm');
  });

  it('returns Unknown for unmapped codes', () => {
    expect(describeWeather(10)).toBe('Unknown');
    expect(describeWeather(-1)).toBe('Unknown');
    expect(describeWeather(999)).toBe('Unknown');
  });
});