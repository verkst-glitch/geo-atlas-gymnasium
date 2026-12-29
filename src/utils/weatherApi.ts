export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  cloudCover: number;
  precipitation: number;
  weatherCode: number;
  isDay: boolean;
  time: string;
}

export interface DailyForecastItem {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  rainProb: number;
  windMax: number;
}

export interface LocationWeatherData {
  current: CurrentWeather;
  daily: DailyForecastItem[];
  timezone: string;
  fetchedAt: number;
}

export interface GlobeWeatherHub {
  countryId: string;
  lat: number;
  lon: number;
  temperature: number;
  weatherCode: number;
  isDay: boolean;
}

// 24 well-distributed world weather hubs across all 6 continents for the 3D Live Weather layer
export const WEATHER_HUB_IDS = [
  'de', 'fr', 'gb', 'es', 'it', 'is', 'no', 'ru', 'tr',
  'eg', 'ma', 'ke', 'za', 'ng',
  'in', 'cn', 'jp', 'th', 'sa', 'id',
  'us', 'ca', 'mx', 'br', 'ar', 'pe',
  'au', 'nz'
];

const singleCache = new Map<string, LocationWeatherData>();
let globalHubsCache: { fetchedAt: number; hubs: GlobeWeatherHub[] } | null = null;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export function tempToColor(temp: number): string {
  if (temp <= 0) return '#38bdf8'; // icy blue
  if (temp <= 10) return '#06b6d4'; // cool cyan
  if (temp <= 20) return '#22c55e'; // mild green
  if (temp <= 29) return '#f59e0b'; // warm amber
  return '#ef4444'; // hot red
}

export async function fetchLocationWeather(lat: number, lon: number): Promise<LocationWeatherData> {
  const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
  const cached = singleCache.get(key);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached;
  }

  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,wind_speed_10m` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max` +
    `&forecast_days=5&timezone=auto`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Open-Meteo HTTP ${res.status}`);
  }
  const json = await res.json();

  const cur = json.current;
  const daily = json.daily;

  const data: LocationWeatherData = {
    current: {
      temperature: Number(cur.temperature_2m),
      apparentTemperature: Number(cur.apparent_temperature),
      humidity: Number(cur.relative_humidity_2m),
      windSpeed: Number(cur.wind_speed_10m),
      cloudCover: Number(cur.cloud_cover),
      precipitation: Number(cur.precipitation),
      weatherCode: Number(cur.weather_code),
      isDay: Boolean(cur.is_day),
      time: String(cur.time ?? '')
    },
    daily: (daily.time as string[]).map((date: string, i: number) => ({
      date,
      weatherCode: Number(daily.weather_code[i]),
      tempMax: Number(daily.temperature_2m_max[i]),
      tempMin: Number(daily.temperature_2m_min[i]),
      rainProb: Number(daily.precipitation_probability_max?.[i] ?? 0),
      windMax: Number(daily.wind_speed_10m_max?.[i] ?? 0)
    })),
    timezone: String(json.timezone ?? 'UTC'),
    fetchedAt: Date.now()
  };

  singleCache.set(key, data);
  return data;
}

export async function fetchGlobalWeatherHubs(
  hubs: { id: string; lat: number; lon: number }[]
): Promise<GlobeWeatherHub[]> {
  if (globalHubsCache && Date.now() - globalHubsCache.fetchedAt < CACHE_TTL_MS) {
    return globalHubsCache.hubs;
  }

  const lats = hubs.map((h) => h.lat.toFixed(2)).join(',');
  const lons = hubs.map((h) => h.lon.toFixed(2)).join(',');
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}` +
    `&current=temperature_2m,weather_code,is_day`;

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Open-Meteo batch HTTP ${res.status}`);
  }
  const json = await res.json();
  const list = Array.isArray(json) ? json : [json];

  const mapped: GlobeWeatherHub[] = list.map((item: { current?: { temperature_2m?: number; weather_code?: number; is_day?: number } }, idx: number) => ({
    countryId: hubs[idx].id,
    lat: hubs[idx].lat,
    lon: hubs[idx].lon,
    temperature: Number(item.current?.temperature_2m ?? 0),
    weatherCode: Number(item.current?.weather_code ?? 0),
    isDay: Boolean(item.current?.is_day ?? 1)
  }));

  globalHubsCache = { fetchedAt: Date.now(), hubs: mapped };
  return mapped;
}
