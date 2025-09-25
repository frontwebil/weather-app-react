import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { API_CONFIG } from "../api/config";
import type {
  Coordinates,
  ForecastData,
  GeocodingResponse,
  WeatherData,
} from "../api/types";

const createUrl = (
  endpoint: string,
  params: Record<string, string | number>
) => {
  const searchParams = new URLSearchParams({
    appid: API_CONFIG.API_KEY,
    ...params,
  });
  return `${endpoint}?${searchParams.toString()}`;
};

const fetchData = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API Error: ${response.statusText}`);
  }

  const data = await response.json();
  return data;
};

export const fetchCurrentWeather = createAsyncThunk<WeatherData, Coordinates>(
  "weather/fetchCurrentWeather",
  async ({ lat, lon }) => {
    const url = createUrl(`${API_CONFIG.BASE_URL}/weather`, {
      lat: lat.toString(),
      lon: lon.toString(),
      units: API_CONFIG.DEFAULT_PARAMS.units,
    });
    return await fetchData<WeatherData>(url);
  }
);

export const fetchForecast = createAsyncThunk<ForecastData, Coordinates>(
  "weather/fetchForecast",
  async ({ lat, lon }) => {
    const url = createUrl(`${API_CONFIG.BASE_URL}/forecast`, {
      lat: lat.toString(),
      lon: lon.toString(),
      units: API_CONFIG.DEFAULT_PARAMS.units,
    });
    return await fetchData<ForecastData>(url);
  }
);

export const fetchReverseGeocode = createAsyncThunk<
  GeocodingResponse[],
  Coordinates
>("weather/fetchReverseGeocode", async ({ lat, lon }) => {
  const url = createUrl(`${API_CONFIG.GEO}/reverse`, {
    lat: lat.toString(),
    lon: lon.toString(),
    limit: 1,
  });

  return await fetchData<GeocodingResponse[]>(url);
});

export const fetchSearchLocations = createAsyncThunk<
  GeocodingResponse[],
  string
>("weather/fetchSearchLocations", async (query) => {
  console.log(query);
  if (query.length > 0) {
    const url = createUrl(`${API_CONFIG.GEO}/direct`, {
      q: query,
      limit: "5",
    });

    return await fetchData<GeocodingResponse[]>(url);
  }
  return [];
});

interface WeatherState {
  current: WeatherData | null;
  forecast: ForecastData | null;
  location: GeocodingResponse | null; // одна локація (reverse)
  searchResults: GeocodingResponse[] | null; // список локацій (direct search)
  loading: boolean;
  error: string | null;
}

const initialState: WeatherState = {
  current: null,
  forecast: null,
  location: null,
  loading: false,
  error: null,
  searchResults: null,
};

const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Current Weather
    builder.addCase(fetchCurrentWeather.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCurrentWeather.fulfilled, (state, action) => {
      state.loading = false;
      state.current = action.payload;
    });
    builder.addCase(fetchCurrentWeather.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Failed to load current weather";
    });

    // Forecast
    builder.addCase(fetchForecast.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchForecast.fulfilled, (state, action) => {
      state.loading = false;
      state.forecast = action.payload;
    });
    builder.addCase(fetchForecast.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Failed to load forecast";
    });

    // Reverse Geocode
    builder.addCase(fetchReverseGeocode.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchReverseGeocode.fulfilled, (state, action) => {
      state.loading = false;
      state.location = action.payload[0] ?? null;
    });
    builder.addCase(fetchReverseGeocode.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Failed to load location";
    });
    // Search Locations
    builder.addCase(fetchSearchLocations.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchSearchLocations.fulfilled, (state, action) => {
      state.loading = false;
      state.searchResults = action.payload;
    });
    builder.addCase(fetchSearchLocations.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message ?? "Failed to search locations";
    });
  },
});

export default weatherSlice.reducer;
