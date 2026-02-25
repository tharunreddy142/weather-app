import type {
  CurrentWeatherData,
  ForecastData,
  HistoricalData,
  MarineData,
  LocationLookupData,
  Units
} from '../types/weather';

const API_KEY = 'bfe9bbd2244fbd852eb5b537dafd06ea';
const BASE_URL = 'https://api.weatherstack.com';

class WeatherApiError extends Error {
  constructor(public code: number, message: string) {
    super(message);
    this.name = 'WeatherApiError';
  }
}

async function fetchApi<T>(endpoint: string, params: Record<string, string | number | boolean>): Promise<T> {
  const queryParams = new URLSearchParams({
    access_key: API_KEY,
    ...Object.entries(params).reduce((acc, [key, value]) => {
      acc[key] = String(value);
      return acc;
    }, {} as Record<string, string>)
  });

  const url = `${BASE_URL}/${endpoint}?${queryParams}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.success === false && data.error) {
      throw new WeatherApiError(data.error.code, data.error.info);
    }
    
    return data as T;
  } catch (error) {
    if (error instanceof WeatherApiError) {
      throw error;
    }
    throw new WeatherApiError(0, 'Network error occurred');
  }
}

export const weatherApi = {
  // Current Weather
  getCurrent: async (query: string, units: Units = 'm'): Promise<CurrentWeatherData> => {
    return fetchApi<CurrentWeatherData>('current', {
      query,
      units
    });
  },

  // Weather Forecast
  getForecast: async (query: string, forecastDays: number = 7, units: Units = 'm'): Promise<ForecastData> => {
    return fetchApi<ForecastData>('forecast', {
      query,
      forecast_days: forecastDays,
      units,
      hourly: 1
    });
  },

  // Historical Weather
  getHistorical: async (
    query: string,
    historicalDate: string,
    units: Units = 'm'
  ): Promise<HistoricalData> => {
    return fetchApi<HistoricalData>('historical', {
      query,
      historical_date: historicalDate,
      units,
      hourly: 1
    });
  },

  // Historical Timeframe
  getHistoricalTimeframe: async (
    query: string,
    startDate: string,
    endDate: string,
    units: Units = 'm'
  ): Promise<HistoricalData> => {
    return fetchApi<HistoricalData>('historical', {
      query,
      historical_date_start: startDate,
      historical_date_end: endDate,
      units,
      hourly: 1
    });
  },

  // Marine Weather
  getMarine: async (query: string, units: Units = 'm'): Promise<MarineData> => {
    return fetchApi<MarineData>('current', {
      query,
      units,
      marine: true
    });
  },

  // Location Lookup / Autocomplete
  searchLocations: async (query: string): Promise<LocationLookupData> => {
    return fetchApi<LocationLookupData>('autocomplete', {
      query
    });
  }
};

export default weatherApi;
