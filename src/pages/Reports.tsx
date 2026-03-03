import { useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { mockTodos } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  CheckSquare, LogOut, ArrowLeft,
  BarChart3, PieChart, TrendingUp, Calendar, Target,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart as RPieChart, Pie, Cell, LineChart, Line, Legend,
} from "recharts";

const CHART_COLORS = [
  "hsl(220, 80%, 50%)",
  "hsl(160, 60%, 45%)",
  "hsl(38, 92%, 50%)",
  "hsl(0, 72%, 55%)",
  "hsl(260, 70%, 55%)",
];

const Reports = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const todos = mockTodos;

  const statusData = useMemo(() => [
    { name: "Pendente", value: todos.filter((t) => t.status === "pending").length },
    { name: "Em progresso", value: todos.filter((t) => t.status === "in_progress").length },
    { name: "Concluída", value: todos.filter((t) => t.status === "completed").length },
  ], [todos]);

  const priorityData = useMemo(() => [
    { name: "Baixa", value: todos.filter((t) => t.priority === "low").length },
    { name: "Média", value: todos.filter((t) => t.priority === "medium").length },
    { name: "Alta", value: todos.filter((t) => t.priority === "high").length },
  ], [todos]);

  const categoryData = useMemo(() => {
    const cats: Record<string, number> = {};
    todos.forEach((t) => { cats[t.category || "Sem categoria"] = (cats[t.category || "Sem categoria"] || 0) + 1; });
    return Object.entries(cats).map(([name, value]) => ({ name, value }));
  }, [todos]);

  const weeklyData = useMemo(() => [
    { day: "Seg", concluídas: 3, criadas: 4 },
    { day: "Ter", concluídas: 2, criadas: 3 },
    { day: "Qua", concluídas: 5, criadas: 2 },
    { day: "Qui", concluídas: 1, criadas: 5 },
    { day: "Sex", concluídas: 4, criadas: 3 },
    { day: "Sáb", concluídas: 2, criadas: 1 },
    { day: "Dom", concluídas: 0, criadas: 1 },
  ], []);

  const completionRate = Math.round((todos.filter((t) => t.status === "completed").length / todos.length) * 100);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-card/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">SmartTodo</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")} className="gap-1.5">
              <ArrowLeft className="h-4 w-4" /> Dashboard
            </Button>
            <Button variant="ghost" size="icon" onClick={() => { logout(); navigate("/login"); }}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold mb-1">Relatórios & Métricas</h1>
          <p className="text-sm text-muted-foreground mb-8">Análise de produtividade das suas tarefas</p>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Total de Tarefas", value: todos.length, icon: BarChart3, color: "text-foreground" },
            { label: "Taxa de Conclusão", value: `${completionRate}%`, icon: Target, color: "text-accent" },
            { label: "Em Progresso", value: todos.filter((t) => t.status === "in_progress").length, icon: TrendingUp, color: "text-primary" },
            { label: "Categorias", value: categoryData.length, icon: PieChart, color: "text-[hsl(var(--warning))]" },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-lg border bg-card p-4 shadow-card">
              <div className="flex items-center gap-2 mb-1">
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                <span className="text-xs text-muted-foreground">{kpi.label}</span>
              </div>
              <p className="text-2xl font-bold">{kpi.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-lg border bg-card p-5 shadow-card"
          >
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <PieChart className="h-4 w-4 text-primary" />
              Tarefas por Status
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <RPieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={4} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
              </RPieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Priority Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-lg border bg-card p-5 shadow-card"
          >
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-primary" />
              Tarefas por Prioridade
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {priorityData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i + 1]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-lg border bg-card p-5 shadow-card"
          >
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              Tarefas por Categoria
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
                <XAxis type="number" tick={{ fontSize: 12 }} allowDecimals={false} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={100} />
                <Tooltip />
                <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Weekly Trend Line Chart */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-lg border bg-card p-5 shadow-card"
          >
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Tendência Semanal
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="concluídas" stroke={CHART_COLORS[1]} strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="criadas" stroke={CHART_COLORS[0]} strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Reports;
