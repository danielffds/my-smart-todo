import { useMemo } from "react";
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Droplets, Wind, Thermometer } from "lucide-react";
import { motion } from "framer-motion";

interface WeatherData {
  city: string;
  temp: number;
  feelsLike: number;
  humidity: number;
  wind: number;
  condition: "sunny" | "cloudy" | "rainy" | "stormy" | "snowy";
  description: string;
}

const mockWeatherMap: Record<string, WeatherData> = {
  "São Paulo": { city: "São Paulo", temp: 28, feelsLike: 30, humidity: 65, wind: 12, condition: "cloudy", description: "Parcialmente nublado" },
  "Rio de Janeiro": { city: "Rio de Janeiro", temp: 34, feelsLike: 37, humidity: 72, wind: 8, condition: "sunny", description: "Ensolarado" },
  "Curitiba": { city: "Curitiba", temp: 18, feelsLike: 16, humidity: 80, wind: 20, condition: "rainy", description: "Chuva leve" },
  "Brasília": { city: "Brasília", temp: 26, feelsLike: 25, humidity: 45, wind: 15, condition: "sunny", description: "Céu limpo" },
  "Porto Alegre": { city: "Porto Alegre", temp: 22, feelsLike: 21, humidity: 70, wind: 18, condition: "stormy", description: "Tempestade" },
};

const conditionIcons = {
  sunny: Sun,
  cloudy: Cloud,
  rainy: CloudRain,
  stormy: CloudLightning,
  snowy: CloudSnow,
};

const conditionColors = {
  sunny: "from-amber-400 to-orange-500",
  cloudy: "from-slate-400 to-slate-500",
  rainy: "from-blue-400 to-blue-600",
  stormy: "from-purple-500 to-indigo-600",
  snowy: "from-cyan-200 to-blue-300",
};

interface WeatherWidgetProps {
  cities: string[];
}

const WeatherWidget = ({ cities }: WeatherWidgetProps) => {
  const weatherData = useMemo(() => {
    const uniqueCities = [...new Set(cities.filter(Boolean))];
    return uniqueCities
      .map((c) => mockWeatherMap[c])
      .filter(Boolean)
      .slice(0, 3);
  }, [cities]);

  if (weatherData.length === 0) return null;

  return (
    <div className="rounded-lg border bg-card p-5 shadow-card">
      <div className="flex items-center gap-2 mb-4">
        <div className="h-8 w-8 rounded-lg bg-[hsl(var(--info))]/10 flex items-center justify-center">
          <Cloud className="h-4 w-4 text-[hsl(var(--info))]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold">Previsão do Tempo</h3>
          <p className="text-xs text-muted-foreground">Cidades das suas tarefas</p>
        </div>
      </div>

      <div className="space-y-3">
        {weatherData.map((w, i) => {
          const Icon = conditionIcons[w.condition];
          return (
            <motion.div
              key={w.city}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${conditionColors[w.condition]} p-3 text-white`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium opacity-90">{w.city}</p>
                    <p className="text-2xl font-bold">{w.temp}°C</p>
                    <p className="text-xs opacity-80">{w.description}</p>
                  </div>
                  <Icon className="h-10 w-10 opacity-80" />
                </div>
                <div className="flex gap-4 mt-2 text-xs opacity-80">
                  <span className="flex items-center gap-1">
                    <Thermometer className="h-3 w-3" />
                    Sensação {w.feelsLike}°
                  </span>
                  <span className="flex items-center gap-1">
                    <Droplets className="h-3 w-3" />
                    {w.humidity}%
                  </span>
                  <span className="flex items-center gap-1">
                    <Wind className="h-3 w-3" />
                    {w.wind} km/h
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherWidget;
