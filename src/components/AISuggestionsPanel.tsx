import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Plus, RefreshCw, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Todo, TodoPriority } from "@/types/models";

interface AISuggestion {
  title: string;
  description: string;
  priority: TodoPriority;
  category: string;
}

const mockSuggestions: AISuggestion[][] = [
  [
    { title: "Escrever testes de integração para a API", description: "Cobrir os endpoints de autenticação e CRUD de tarefas", priority: "high", category: "work" },
    { title: "Revisar Pull Requests pendentes", description: "Verificar código de colegas no repositório", priority: "medium", category: "work" },
    { title: "Fazer uma pausa para alongamento", description: "10 minutos de alongamento para melhorar postura", priority: "low", category: "health" },
  ],
  [
    { title: "Documentar endpoints da API com Swagger", description: "Gerar documentação interativa para facilitar integração", priority: "high", category: "work" },
    { title: "Organizar backlog da sprint", description: "Priorizar tarefas para a próxima iteração", priority: "medium", category: "work" },
    { title: "Ler artigo sobre Go concurrency", description: "Aprofundar conhecimento em goroutines e channels", priority: "low", category: "personal" },
  ],
  [
    { title: "Configurar CI/CD pipeline", description: "Automatizar testes e deploy com GitHub Actions", priority: "high", category: "work" },
    { title: "Beber 2L de água hoje", description: "Manter hidratação durante o dia de trabalho", priority: "low", category: "health" },
    { title: "Refatorar handler de erros", description: "Centralizar tratamento de erros na camada HTTP", priority: "medium", category: "work" },
  ],
];

const priorityColors: Record<TodoPriority, string> = {
  low: "bg-accent/15 text-accent",
  medium: "bg-[hsl(var(--warning))]/15 text-[hsl(var(--warning))]",
  high: "bg-destructive/15 text-destructive",
};

interface AISuggestionsPanelProps {
  onAddSuggestion: (suggestion: AISuggestion) => void;
}

const AISuggestionsPanel = ({ onAddSuggestion }: AISuggestionsPanelProps) => {
  const [suggestions, setSuggestions] = useState<AISuggestion[]>(mockSuggestions[0]);
  const [loading, setLoading] = useState(false);
  const [setIndex, setSetIndex] = useState(0);

  const regenerate = () => {
    setLoading(true);
    setTimeout(() => {
      const next = (setIndex + 1) % mockSuggestions.length;
      setSetIndex(next);
      setSuggestions(mockSuggestions[next]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="rounded-lg border bg-card p-5 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg gradient-brand flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">Sugestões da IA</h3>
            <p className="text-xs text-muted-foreground">Baseadas nas suas tarefas atuais</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={regenerate} disabled={loading} className="gap-1.5 text-xs">
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
          Gerar novas
        </Button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={setIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="space-y-2"
        >
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Analisando suas tarefas...
              </div>
            </div>
          ) : (
            suggestions.map((s, i) => (
              <motion.div
                key={`${setIndex}-${i}`}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-start gap-3 rounded-md border border-dashed border-border/60 bg-muted/30 p-3 hover:bg-muted/60 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{s.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.description}</p>
                  <div className="flex gap-1.5 mt-2">
                    <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full", priorityColors[s.priority])}>
                      {s.priority === "low" ? "Baixa" : s.priority === "medium" ? "Média" : "Alta"}
                    </span>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                      {s.category}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                  onClick={() => onAddSuggestion(s)}
                >
                  <Plus className="h-3.5 w-3.5" />
                </Button>
              </motion.div>
            ))
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default AISuggestionsPanel;
