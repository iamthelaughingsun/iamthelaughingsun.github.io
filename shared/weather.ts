export type WeatherType = 'clear' | 'partly-cloudy' | 'cloudy' | 'fog' | 'rain' | 'snow' | 'storm'

export interface WeatherData {
  temp: number
  tempF: number
  humidity: number
  uvIndex: number
  condition: string
  weatherType: WeatherType
}

export const WMO: Record<number, { label: string, type: WeatherType }> = {
  0: { label: 'Ясно', type: 'clear' },
  1: { label: 'Преимущественно ясно', type: 'partly-cloudy' },
  2: { label: 'Переменная облачность', type: 'partly-cloudy' },
  3: { label: 'Пасмурно', type: 'cloudy' },
  45: { label: 'Туман', type: 'fog' },
  48: { label: 'Изморозь', type: 'fog' },
  51: { label: 'Лёгкая морось', type: 'rain' },
  53: { label: 'Морось', type: 'rain' },
  55: { label: 'Сильная морось', type: 'rain' },
  61: { label: 'Лёгкий дождь', type: 'rain' },
  63: { label: 'Дождь', type: 'rain' },
  65: { label: 'Сильный дождь', type: 'rain' },
  71: { label: 'Лёгкий снег', type: 'snow' },
  73: { label: 'Снег', type: 'snow' },
  75: { label: 'Сильный снег', type: 'snow' },
  77: { label: 'Снежные зёрна', type: 'snow' },
  80: { label: 'Ливень', type: 'rain' },
  81: { label: 'Сильный ливень', type: 'rain' },
  82: { label: 'Очень сильный ливень', type: 'rain' },
  85: { label: 'Снегопад', type: 'snow' },
  86: { label: 'Сильный снегопад', type: 'snow' },
  95: { label: 'Гроза', type: 'storm' },
  96: { label: 'Гроза с градом', type: 'storm' },
  99: { label: 'Сильная гроза с градом', type: 'storm' },
}
