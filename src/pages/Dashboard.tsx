import { useState, useMemo } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { mockTodos } from "@/data/mockData";
import { Todo, TodoStatus, TodoPriority } from "@/types/models";
import TodoCard from "@/components/TodoCard";
import TodoDialog from "@/components/TodoDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import {
  CheckSquare, Plus, Search, LogOut, LayoutDashboard,
  ListChecks, Clock, CheckCircle2, AlertTriangle, BarChart3,
} from "lucide-react";
import { toast } from "sonner";
import AISuggestionsPanel from "@/components/AISuggestionsPanel";
import WeatherWidget from "@/components/WeatherWidget";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [todos, setTodos] = useState<Todo[]>(mockTodos);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const categories = useMemo(() => [...new Set(todos.map((t) => t.category).filter(Boolean))], [todos]);

  const filtered = useMemo(() => {
    return todos.filter((t) => {
      if (statusFilter !== "all" && t.status !== statusFilter) return false;
      if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
      if (categoryFilter !== "all" && t.category !== categoryFilter) return false;
      if (search) {
        const q = search.toLowerCase();
        return t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q);
      }
      return true;
    });
  }, [todos, search, statusFilter, priorityFilter, categoryFilter]);

  const stats = useMemo(() => ({
    total: todos.length,
    pending: todos.filter((t) => t.status === "pending").length,
    inProgress: todos.filter((t) => t.status === "in_progress").length,
    completed: todos.filter((t) => t.status === "completed").length,
  }), [todos]);

  const handleStatusChange = (id: string, status: TodoStatus) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t)));
    const labels: Record<TodoStatus, string> = { pending: "Pendente", in_progress: "Em progresso", completed: "Concluída" };
    toast.success(`Status: ${labels[status]}`);
  };

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    toast.success("Tarefa excluída");
  };

  const handleSave = (data: Partial<Todo>) => {
    if (editingTodo) {
      setTodos((prev) => prev.map((t) => (t.id === editingTodo.id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t)));
      toast.success("Tarefa atualizada");
    } else {
      const newTodo: Todo = {
        id: `t${Date.now()}`,
        userId: user!.id,
        title: data.title!,
        description: data.description,
        status: data.status || "pending",
        priority: data.priority || "medium",
        category: data.category,
        city: data.city,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setTodos((prev) => [newTodo, ...prev]);
      toast.success("Tarefa criada");
    }
    setEditingTodo(null);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const openNewDialog = () => {
    setEditingTodo(null);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b bg-card/80 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">SmartTodo</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate("/reports")} className="gap-1.5">
              <BarChart3 className="h-4 w-4" /> Relatórios
            </Button>
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {user?.name}
            </span>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8 max-w-6xl">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Total", value: stats.total, icon: LayoutDashboard, color: "text-foreground" },
            { label: "Pendentes", value: stats.pending, icon: ListChecks, color: "text-muted-foreground" },
            { label: "Em progresso", value: stats.inProgress, icon: Clock, color: "text-primary" },
            { label: "Concluídas", value: stats.completed, icon: CheckCircle2, color: "text-accent" },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border bg-card p-4 shadow-card">
              <div className="flex items-center gap-2 mb-1">
                <s.icon className={`h-4 w-4 ${s.color}`} />
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar tarefas..."
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[130px]"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="in_progress">Em progresso</SelectItem>
                <SelectItem value="completed">Concluída</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[130px]"><SelectValue placeholder="Prioridade" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="low">Baixa</SelectItem>
                <SelectItem value="medium">Média</SelectItem>
                <SelectItem value="high">Alta</SelectItem>
              </SelectContent>
            </Select>
            {categories.length > 0 && (
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-[130px]"><SelectValue placeholder="Categoria" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c!} value={c!}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <Button onClick={openNewDialog} className="gap-2">
              <Plus className="h-4 w-4" /> Nova
            </Button>
          </div>
        </div>

        {/* Main content with sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Todo list */}
          <div className="lg:col-span-2 space-y-2">
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                <AlertTriangle className="h-10 w-10 mb-3" />
                <p className="text-sm">Nenhuma tarefa encontrada</p>
              </div>
            ) : (
              filtered.map((todo, i) => (
                <TodoCard
                  key={todo.id}
                  todo={todo}
                  onStatusChange={handleStatusChange}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  index={i}
                />
              ))
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AISuggestionsPanel
              onAddSuggestion={(s) => {
                const newTodo = {
                  id: `t${Date.now()}`,
                  userId: user!.id,
                  title: s.title,
                  description: s.description,
                  status: "pending" as const,
                  priority: s.priority,
                  category: s.category,
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                };
                setTodos((prev) => [newTodo, ...prev]);
                toast.success("Sugestão adicionada como tarefa");
              }}
            />
            <WeatherWidget cities={todos.map((t) => t.city).filter(Boolean) as string[]} />
          </div>
        </div>
      </main>

      <TodoDialog
        open={dialogOpen}
        onOpenChange={(open) => { setDialogOpen(open); if (!open) setEditingTodo(null); }}
        todo={editingTodo}
        onSave={handleSave}
      />
    </div>
  );
};

export default Dashboard;
