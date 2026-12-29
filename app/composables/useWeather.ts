import type { WeatherData } from "#shared/weather";
import { WMO } from "#shared/weather";

const ENDPOINT =
  "https://api.open-meteo.com/v1/forecast" +
  "?latitude=55.7558&longitude=37.6173" +
  "&current=temperature_2m,relative_humidity_2m,uv_index,weather_code" +
  "&temperature_unit=celsius&wind_speed_unit=ms";

interface OpenMeteoResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    uv_index: number;
    weather_code: number;
  };
}

// No secret involved (open-meteo needs no key), so this can run straight from
// the browser — required for a static export with no server function behind it.
export function useWeather() {
  const { data, error, status } = useFetch(ENDPOINT, {
    key: "weather",
    server: false,
    timeout: 6000,
    retry: 0,
    transform: (res: OpenMeteoResponse): WeatherData => {
      const c = res.current;
      const tempC = Math.round(c.temperature_2m * 10) / 10;
      const w = WMO[c.weather_code];
      return {
        temp: tempC,
        tempF: Math.round(((tempC * 9) / 5 + 32) * 10) / 10,
        humidity: c.relative_humidity_2m,
        uvIndex: Math.round(c.uv_index * 10) / 10,
        condition: w?.label ?? "Неизвестно",
        weatherType: w?.type ?? "cloudy",
      };
    },
    default: () => null,
  });

  return { data, error, status };
}
