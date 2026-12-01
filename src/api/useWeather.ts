import { useQuery } from '@tanstack/react-query';
import {
  City,
  CurrentWeather,
  getCurrentWeather,
  searchCity,
} from './weather';

export interface CityWeather {
  city: City;
  current: CurrentWeather;
}

export const WEATHER_STALE_TIME_MS = 5 * 60 * 1000;

export function useCityWeather(name: string) {
  const normalized = name.trim().toLowerCase();

  return useQuery<CityWeather, Error>({
    queryKey: ['weather', normalized],
    queryFn: async () => {
      const city = await searchCity(name);
      const current = await getCurrentWeather(city.latitude, city.longitude);
      return { city, current };
    },
    enabled: normalized.length > 0,
    staleTime: WEATHER_STALE_TIME_MS,
    retry: false,
    networkMode: 'always',
  });
}