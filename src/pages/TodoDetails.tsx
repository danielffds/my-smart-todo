import { useParams, useNavigate, Navigate } from "react-router-dom";
import { useState } from "react";
import { useTodos } from "@/contexts/TodosContext";
import AppNav from "@/components/AppNav";
import { Button } from "@/components/ui/button";
import { StatusBadge, PriorityBadge, CategoryBadge } from "@/components/TodoBadges";
import { mockWeatherMap, getBestTime, isBadWeather } from "@/data/weatherData";
import {
  ArrowLeft, Calendar, MapPin, Cloud, Clock, Sparkles,
  Edit, Trash2, CheckCircle2, Loader2, Thermometer, Droplets, Wind, AlertTriangle,
} from "lucide-react";
import { motion } from "framer-motion";
import TodoDialog from "@/components/TodoDialog";
import { toast } from "sonner";

const TodoDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getById, updateTodo, deleteTodo, changeStatus } = useTodos();
  const todo = getById(id || "");

  const [editOpen, setEditOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiEnhanced, setAiEnhanced] = useState<string | null>(null);

  if (!todo) return <Navigate to="/dashboard" replace />;

  const weather = todo.city ? mockWeatherMap[todo.city] : undefined;
  const bestTime = getBestTime(todo.city);
  const weatherCheck = isBadWeather(todo.city);

  const handleAiEnhance = () => {
    setAiLoading(true);
    setTimeout(() => {
      setAiEnhanced(
        `${todo.description || todo.title}\n\n✨ Sugestões da IA:\n• Divida esta tarefa em passos menores e mensuráveis\n• Defina um prazo claro para cada etapa\n• Reserve blocos de 25 minutos (técnica Pomodoro)\n• Documente o progresso ao final do dia`
      );
      setAiLoading(false);
      toast.success("Tarefa aprimorada com IA");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppNav />
      <main className="container py-8 max-w-4xl">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 gap-2">
          <ArrowLeft className="h-4 w-4" /> Voltar
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-lg border bg-card p-6 shadow-card">
              <div className="flex items-start justify-between gap-4 mb-4">
                <h1 className="text-2xl font-bold">{todo.title}</h1>
                <div className="flex gap-2 shrink-0">
                  <Button variant="outline" size="icon" onClick={() => setEditOpen(true)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => { deleteTodo(todo.id); toast.success("Tarefa excluída"); navigate("/dashboard"); }}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <StatusBadge status={todo.status} />
                <PriorityBadge priority={todo.priority} />
                {todo.category && <CategoryBadge category={todo.category} />}
              </div>

              {todo.description && (
                <p className="text-sm text-foreground/80 whitespace-pre-line mb-4">
                  {todo.description}
                </p>
              )}

              <div className="grid grid-cols-2 gap-4 pt-4 border-t text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  Criada em {new Date(todo.createdAt).toLocaleDateString("pt-BR")}
                </div>
                {todo.city && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {todo.city}
                  </div>
                )}
              </div>

              {todo.status !== "completed" && (
                <Button
                  className="w-full mt-4 gap-2"
                  onClick={() => { changeStatus(todo.id, "completed"); toast.success("Tarefa concluída!"); }}
                >
                  <CheckCircle2 className="h-4 w-4" /> Marcar como concluída
                </Button>
              )}
            </div>

            {/* AI Enhance */}
            <div className="rounded-lg border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-lg gradient-brand flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Aprimorar com IA</h3>
                    <p className="text-xs text-muted-foreground">
                      POST /api/v1/todos/:id/ai-enhance
                    </p>
                  </div>
                </div>
                <Button onClick={handleAiEnhance} disabled={aiLoading} size="sm" className="gap-1.5">
                  {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                  Aprimorar
                </Button>
              </div>
              {aiEnhanced && (
                <div className="rounded-md bg-muted/40 p-3 text-sm whitespace-pre-line">
                  {aiEnhanced}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar: clima + melhor horário */}
          <div className="space-y-4">
            {weather ? (
              <div className="rounded-lg border bg-card p-5 shadow-card">
                <div className="flex items-center gap-2 mb-3">
                  <Cloud className="h-4 w-4 text-[hsl(var(--info))]" />
                  <h3 className="text-sm font-semibold">Clima em {weather.city}</h3>
                </div>
                <p className="text-3xl font-bold">{weather.temp}°C</p>
                <p className="text-sm text-muted-foreground mb-3">{weather.description}</p>
                <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground border-t pt-3">
                  <div className="flex flex-col items-center gap-1">
                    <Thermometer className="h-3.5 w-3.5" />
                    {weather.feelsLike}°
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Droplets className="h-3.5 w-3.5" />
                    {weather.humidity}%
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Wind className="h-3.5 w-3.5" />
                    {weather.wind}km/h
                  </div>
                </div>
                {weatherCheck.bad && (
                  <div className="mt-3 p-2 rounded-md bg-[hsl(var(--warning))]/10 text-xs text-[hsl(var(--warning))] flex items-start gap-2">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    <span>{weatherCheck.reason}. Considere reagendar.</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-lg border bg-card p-5 shadow-card text-sm text-muted-foreground">
                Nenhuma cidade vinculada à tarefa.
              </div>
            )}

            <div className="rounded-lg border bg-card p-5 shadow-card">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold">Melhor horário</h3>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                GET /api/v1/todos/:id/best-time
              </p>
              <p className="text-sm font-medium">{bestTime}</p>
            </div>
          </div>
        </motion.div>
      </main>

      <TodoDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        todo={todo}
        onSave={(data) => { updateTodo(todo.id, data); toast.success("Tarefa atualizada"); }}
      />
    </div>
  );
};

export default TodoDetails;
