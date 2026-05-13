export type WeatherCondition = "sunny" | "cloudy" | "rainy" | "stormy" | "snowy";

export interface WeatherData {
  city: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  condition: WeatherCondition;
  description: string;
}

export interface ForecastDay {
  day: string;
  condition: WeatherCondition;
  min: number;
  max: number;
}

export const mockWeatherMap: Record<string, WeatherData> = {
  "São Paulo": { city: "São Paulo", temp: 28, feelsLike: 30, humidity: 65, wind: 12, condition: "cloudy", description: "Parcialmente nublado" },
  "Rio de Janeiro": { city: "Rio de Janeiro", temp: 34, feelsLike: 37, humidity: 72, wind: 8, condition: "sunny", description: "Ensolarado" },
  "Curitiba": { city: "Curitiba", temp: 18, feelsLike: 16, humidity: 80, wind: 20, condition: "rainy", description: "Chuva leve" },
  "Brasília": { city: "Brasília", temp: 26, feelsLike: 25, humidity: 45, wind: 15, condition: "sunny", description: "Céu limpo" },
  "Porto Alegre": { city: "Porto Alegre", temp: 22, feelsLike: 21, humidity: 70, wind: 18, condition: "stormy", description: "Tempestade" },
};

export const mockForecast: Record<string, ForecastDay[]> = {
  "São Paulo": [
    { day: "Hoje", condition: "cloudy", min: 21, max: 28 },
    { day: "Qua", condition: "rainy", min: 19, max: 24 },
    { day: "Qui", condition: "rainy", min: 18, max: 22 },
    { day: "Sex", condition: "cloudy", min: 20, max: 26 },
    { day: "Sáb", condition: "sunny", min: 22, max: 30 },
  ],
  "Rio de Janeiro": [
    { day: "Hoje", condition: "sunny", min: 26, max: 34 },
    { day: "Qua", condition: "sunny", min: 27, max: 35 },
    { day: "Qui", condition: "cloudy", min: 25, max: 32 },
    { day: "Sex", condition: "rainy", min: 24, max: 29 },
    { day: "Sáb", condition: "sunny", min: 26, max: 33 },
  ],
  "Curitiba": [
    { day: "Hoje", condition: "rainy", min: 14, max: 18 },
    { day: "Qua", condition: "stormy", min: 13, max: 17 },
    { day: "Qui", condition: "rainy", min: 14, max: 19 },
    { day: "Sex", condition: "cloudy", min: 15, max: 21 },
    { day: "Sáb", condition: "sunny", min: 16, max: 24 },
  ],
};

/** Retorna se o clima é considerado "ruim" para realização da tarefa. */
export const isBadWeather = (city?: string): { bad: boolean; reason?: string; data?: WeatherData } => {
  if (!city) return { bad: false };
  const data = mockWeatherMap[city];
  if (!data) return { bad: false };
  if (data.condition === "stormy") return { bad: true, reason: "Tempestade prevista", data };
  if (data.condition === "rainy") return { bad: true, reason: "Chuva prevista", data };
  if (data.temp >= 35) return { bad: true, reason: "Temperatura muito alta", data };
  return { bad: false, data };
};

export const getBestTime = (city?: string): string => {
  if (!city) return "Qualquer horário";
  const data = mockWeatherMap[city];
  if (!data) return "Qualquer horário";
  if (data.condition === "sunny" && data.temp > 30) return "Início da manhã (06:00 - 09:00)";
  if (data.condition === "rainy" || data.condition === "stormy") return "Evite atividades externas";
  return "Final da tarde (16:00 - 18:00)";
};
