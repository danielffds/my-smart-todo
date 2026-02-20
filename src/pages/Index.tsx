import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { CheckSquare, ArrowRight, Shield, Zap, BarChart3 } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-primary" />
            <span className="text-lg font-bold">SmartTodo</span>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => navigate("/login")}>Entrar</Button>
            <Button onClick={() => navigate("/register")}>Começar grátis</Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container py-24 md:py-32 text-center max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm text-muted-foreground mb-6">
            <Zap className="h-3.5 w-3.5 text-primary" />
            Gerenciamento inteligente de tarefas
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Organize suas tarefas com{" "}
            <span className="text-primary">inteligência</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            SmartTodo combina Clean Architecture com integrações de clima e IA para transformar como você gerencia suas tarefas.
          </p>
          <div className="flex justify-center gap-3">
            <Button size="lg" onClick={() => navigate("/register")} className="gap-2">
              Começar agora <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/login")}>
              Já tenho conta
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="container py-16 max-w-4xl">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Shield,
              title: "Autenticação JWT",
              desc: "Login seguro com tokens JWT, middleware de proteção e contexto de usuário autenticado.",
            },
            {
              icon: Zap,
              title: "API REST Completa",
              desc: "CRUD de tarefas com filtros, busca textual, paginação e ordenação.",
            },
            {
              icon: BarChart3,
              title: "Dashboard Inteligente",
              desc: "Visualize estatísticas, filtre por status, prioridade e categoria em tempo real.",
            },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="rounded-xl border bg-card p-6 shadow-card"
            >
              <div className="h-10 w-10 rounded-lg gradient-brand flex items-center justify-center mb-4">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* API Endpoints */}
      <section className="container py-16 max-w-3xl">
        <h2 className="text-2xl font-bold text-center mb-8">Endpoints da API</h2>
        <div className="rounded-xl border bg-card overflow-hidden shadow-card">
          {[
            { method: "POST", path: "/api/v1/auth/register", desc: "Registrar usuário", pub: true },
            { method: "POST", path: "/api/v1/auth/login", desc: "Login", pub: true },
            { method: "GET", path: "/api/v1/auth/me", desc: "Usuário autenticado" },
            { method: "GET", path: "/api/v1/todos", desc: "Listar tarefas" },
            { method: "POST", path: "/api/v1/todos", desc: "Criar tarefa" },
            { method: "PUT", path: "/api/v1/todos/{id}", desc: "Atualizar tarefa" },
            { method: "PATCH", path: "/api/v1/todos/{id}/status", desc: "Atualizar status" },
            { method: "DELETE", path: "/api/v1/todos/{id}", desc: "Excluir tarefa" },
          ].map((ep, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-3 border-b last:border-0 text-sm">
              <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded ${
                ep.method === "GET" ? "bg-primary/15 text-primary" :
                ep.method === "POST" ? "bg-accent/15 text-accent" :
                ep.method === "PUT" || ep.method === "PATCH" ? "bg-warning/15 text-warning" :
                "bg-destructive/15 text-destructive"
              }`}>
                {ep.method}
              </span>
              <code className="font-mono text-xs flex-1">{ep.path}</code>
              <span className="text-muted-foreground text-xs hidden sm:inline">{ep.desc}</span>
              {ep.pub && <span className="text-xs text-accent">público</span>}
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        SmartTodo — Clean Architecture com Go, Chi, GORM & JWT
      </footer>
    </div>
  );
};

export default Index;
