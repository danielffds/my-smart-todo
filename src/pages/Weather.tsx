import { useState } from "react";
import AppNav from "@/components/AppNav";
import { mockWeatherMap, mockForecast, getBestTime } from "@/data/weatherData";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import {
  Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Droplets, Wind, Thermometer, Clock, MapPin,
} from "lucide-react";

const conditionIcons = {
  sunny: Sun, cloudy: Cloud, rainy: CloudRain, stormy: CloudLightning, snowy: CloudSnow,
};
const conditionColors = {
  sunny: "from-amber-400 to-orange-500",
  cloudy: "from-slate-400 to-slate-500",
  rainy: "from-blue-400 to-blue-600",
  stormy: "from-purple-500 to-indigo-600",
  snowy: "from-cyan-200 to-blue-300",
};

const Weather = () => {
  const cities = Object.keys(mockWeatherMap);
  const [selected, setSelected] = useState(cities[0]);
  const current = mockWeatherMap[selected];
  const forecast = mockForecast[selected] || [];
  const bestTime = getBestTime(selected);
  const Icon = conditionIcons[current.condition];

  return (
    <div className="min-h-screen bg-background">
      <AppNav />
      <main className="container py-8 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Cloud className="h-7 w-7 text-[hsl(var(--info))]" /> Clima
              </h1>
              <p className="text-muted-foreground">
                Previsão e melhor horário para suas tarefas
              </p>
            </div>
            <Select value={selected} onValueChange={setSelected}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <MapPin className="h-4 w-4 mr-1.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {/* Current */}
          <div className={`rounded-lg overflow-hidden shadow-elevated mb-6 bg-gradient-to-r ${conditionColors[current.condition]} text-white p-8`}>
            <p className="text-sm opacity-90 mb-1">Agora em {current.city}</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-6xl font-bold">{current.temp}°</p>
                <p className="text-lg opacity-90 mt-1">{current.description}</p>
              </div>
              <Icon className="h-24 w-24 opacity-90" />
            </div>
            <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-white/30">
              <div>
                <Thermometer className="h-5 w-5 mb-1 opacity-80" />
                <p className="text-xs opacity-80">Sensação</p>
                <p className="text-lg font-semibold">{current.feelsLike}°</p>
              </div>
              <div>
                <Droplets className="h-5 w-5 mb-1 opacity-80" />
                <p className="text-xs opacity-80">Umidade</p>
                <p className="text-lg font-semibold">{current.humidity}%</p>
              </div>
              <div>
                <Wind className="h-5 w-5 mb-1 opacity-80" />
                <p className="text-xs opacity-80">Vento</p>
                <p className="text-lg font-semibold">{current.wind} km/h</p>
              </div>
            </div>
          </div>

          {/* Best time */}
          <div className="rounded-lg border bg-card p-5 shadow-card mb-6 flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-accent/15 flex items-center justify-center shrink-0">
              <Clock className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">GET /api/v1/weather/best-time</p>
              <h3 className="font-semibold">Melhor horário para suas tarefas</h3>
              <p className="text-sm text-muted-foreground">{bestTime}</p>
            </div>
          </div>

          {/* Forecast */}
          {forecast.length > 0 && (
            <div className="rounded-lg border bg-card p-6 shadow-card">
              <p className="text-xs text-muted-foreground mb-1">GET /api/v1/weather/forecast</p>
              <h3 className="font-semibold mb-4">Previsão para os próximos dias</h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {forecast.map((d) => {
                  const DIcon = conditionIcons[d.condition];
                  return (
                    <div key={d.day} className="rounded-md border bg-muted/30 p-3 text-center">
                      <p className="text-xs font-medium text-muted-foreground mb-2">{d.day}</p>
                      <DIcon className="h-8 w-8 mx-auto text-primary mb-2" />
                      <p className="text-sm font-bold">{d.max}°</p>
                      <p className="text-xs text-muted-foreground">{d.min}°</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Weather;
