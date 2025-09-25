import type { Coordinates } from "@/api/types";
import type { AppDispatch } from "@/main";
import {
  fetchCurrentWeather,
  fetchForecast,
  fetchReverseGeocode,
  fetchSearchLocations,
} from "@/Redux/weatherSlice";
import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";

export const WEATHER_KEYS = {
  weather: (coords: Coordinates) => ["weather", coords] as const,
  forecast: (coords: Coordinates) => ["forecast", coords] as const,
  location: (coords: Coordinates) => ["location", coords] as const,
  search: (query: string) => ["location-search", query] as const,
} as const;

export function useWeatherQuery(coordinates: Coordinates | null) {
  const dispatch = useDispatch<AppDispatch>();

  return useQuery({
    queryKey: WEATHER_KEYS.weather(coordinates ?? { lat: 0, lon: 0 }),
    queryFn: async () => {
      if (!coordinates) return null;
      const resultAction = await dispatch(fetchCurrentWeather(coordinates));
      return resultAction.payload;
    },
    enabled: !!coordinates,
  });
}
export function useForecastQuery(coordinates: Coordinates | null) {
  const dispatch = useDispatch<AppDispatch>();

  return useQuery({
    queryKey: WEATHER_KEYS.forecast(coordinates ?? { lat: 0, lon: 0 }),
    queryFn: async () => {
      if (!coordinates) return null;
      const resultAction = await dispatch(fetchForecast(coordinates));
      return resultAction.payload;
    },
    enabled: !!coordinates,
  });
}

export function useReverseGeocodeQuery(coordinates: Coordinates | null) {
  const dispatch = useDispatch<AppDispatch>();

  return useQuery({
    queryKey: WEATHER_KEYS.location(coordinates ?? { lat: 0, lon: 0 }),
    queryFn: async () => {
      if (!coordinates) return null;
      const resultAction = await dispatch(fetchReverseGeocode(coordinates));
      const payload = await resultAction.payload;
      return payload ?? null;
    },
    enabled: !!coordinates,
  });
}

export function useSearchLocationQuery(query: string) {
  const dispatch = useDispatch<AppDispatch>();

  return useQuery({
    queryKey: WEATHER_KEYS.search(query),
    queryFn: async () => {
      if (!query) return null; // щоб при пустому рядку не падало
      const resultAction = await dispatch(fetchSearchLocations(query));
      return resultAction.payload ?? null; // повертаємо payload
    },
    enabled: query.length >= 0,
  });
}
