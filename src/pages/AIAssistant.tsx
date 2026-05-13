import { useState } from "react";
import AppNav from "@/components/AppNav";
import { useTodos } from "@/contexts/TodosContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  Sparkles, Wand2, Tag, TrendingUp, ListChecks, Loader2, ArrowRight,
} from "lucide-react";
import { toast } from "sonner";

const AIAssistant = () => {
  const { todos } = useTodos();
  const [titleInput, setTitleInput] = useState("Estudar Go");
  const [generated, setGenerated] = useState<string | null>(null);
  const [genLoading, setGenLoading] = useState(false);

  const [catInput, setCatInput] = useState("Comprar tênis novo de corrida");
  const [suggestedCat, setSuggestedCat] = useState<string | null>(null);
  const [catLoading, setCatLoading] = useState(false);

  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);

  const [optimizeLoading, setOptimizeLoading] = useState(false);
  const [optimization, setOptimization] = useState<string[] | null>(null);

  const handleGenerate = () => {
    setGenLoading(true);
    setTimeout(() => {
      setGenerated(
        `Mergulhar nos fundamentos de "${titleInput}", praticando com pequenos projetos diários. Reservar 1h por dia, dividir entre teoria (30min) e prática (30min). Documentar o aprendizado em um repositório pessoal.`
      );
      setGenLoading(false);
    }, 1100);
  };

  const handleSuggestCat = () => {
    setCatLoading(true);
    setTimeout(() => {
      const lower = catInput.toLowerCase();
      let cat = "personal";
      if (lower.includes("estud") || lower.includes("ler")) cat = "study";
      else if (lower.includes("trabalho") || lower.includes("api")) cat = "work";
      else if (lower.includes("corr") || lower.includes("medit")) cat = "health";
      else if (lower.includes("comprar") || lower.includes("paga")) cat = "finance";
      setSuggestedCat(cat);
      setCatLoading(false);
    }, 800);
  };

  const handleAnalyze = () => {
    setAnalysisLoading(true);
    setTimeout(() => {
      const completed = todos.filter((t) => t.status === "completed").length;
      const rate = Math.round((completed / todos.length) * 100);
      setAnalysis(
        `📊 Você concluiu ${completed} de ${todos.length} tarefas (${rate}%).\n\n✅ Pontos fortes: boa consistência em tarefas de "work" com prioridade alta.\n⚠️ Atenção: várias tarefas de "health" estão pendentes — considere agendar horários fixos.\n💡 Sugestão: aplique a regra dos 2 minutos para limpar tarefas pequenas e libere foco para as importantes.`
      );
      setAnalysisLoading(false);
    }, 1300);
  };

  const handleOptimize = () => {
    setOptimizeLoading(true);
    setTimeout(() => {
      setOptimization([
        "Comece pelas 3 tarefas de prioridade alta pela manhã (energia máxima)",
        "Agrupe tarefas da mesma categoria para reduzir trocas de contexto",
        "Reagende tarefas externas para dias com clima favorável",
        "Reserve um bloco de 90 min sem interrupções para a tarefa mais complexa",
        "Use os últimos 15 min do dia para revisar e replanejar",
      ]);
      setOptimizeLoading(false);
      toast.success("Plano otimizado pela IA");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppNav />
      <main className="container py-8 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg gradient-brand flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-3xl font-bold">Assistente IA</h1>
          </div>
          <p className="text-muted-foreground mb-6">
            Todas as funcionalidades de inteligência artificial em um só lugar
          </p>

          <Tabs defaultValue="describe">
            <TabsList className="grid grid-cols-2 sm:grid-cols-4 w-full mb-4">
              <TabsTrigger value="describe" className="gap-1.5">
                <Wand2 className="h-3.5 w-3.5" /> Descrição
              </TabsTrigger>
              <TabsTrigger value="category" className="gap-1.5">
                <Tag className="h-3.5 w-3.5" /> Categoria
              </TabsTrigger>
              <TabsTrigger value="analyze" className="gap-1.5">
                <TrendingUp className="h-3.5 w-3.5" /> Produtividade
              </TabsTrigger>
              <TabsTrigger value="optimize" className="gap-1.5">
                <ListChecks className="h-3.5 w-3.5" /> Otimizar
              </TabsTrigger>
            </TabsList>

            <TabsContent value="describe">
              <div className="rounded-lg border bg-card p-6 shadow-card space-y-4">
                <p className="text-xs text-muted-foreground">POST /api/v1/ai/generate-description</p>
                <div className="space-y-2">
                  <Label>Título da tarefa</Label>
                  <Input value={titleInput} onChange={(e) => setTitleInput(e.target.value)} />
                </div>
                <Button onClick={handleGenerate} disabled={genLoading} className="gap-2">
                  {genLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}
                  Gerar descrição
                </Button>
                {generated && (
                  <div className="rounded-md bg-muted/40 p-4 text-sm whitespace-pre-line">
                    {generated}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="category">
              <div className="rounded-lg border bg-card p-6 shadow-card space-y-4">
                <p className="text-xs text-muted-foreground">POST /api/v1/ai/suggest-category</p>
                <div className="space-y-2">
                  <Label>Descrição da tarefa</Label>
                  <Textarea value={catInput} onChange={(e) => setCatInput(e.target.value)} rows={3} />
                </div>
                <Button onClick={handleSuggestCat} disabled={catLoading} className="gap-2">
                  {catLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Tag className="h-4 w-4" />}
                  Sugerir categoria
                </Button>
                {suggestedCat && (
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground">Categoria sugerida:</span>
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold">
                      {suggestedCat}
                    </span>
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="analyze">
              <div className="rounded-lg border bg-card p-6 shadow-card space-y-4">
                <p className="text-xs text-muted-foreground">GET /api/v1/ai/analyze-productivity</p>
                <p className="text-sm text-muted-foreground">
                  A IA analisa suas {todos.length} tarefas e gera insights personalizados.
                </p>
                <Button onClick={handleAnalyze} disabled={analysisLoading} className="gap-2">
                  {analysisLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <TrendingUp className="h-4 w-4" />}
                  Analisar produtividade
                </Button>
                {analysis && (
                  <div className="rounded-md bg-muted/40 p-4 text-sm whitespace-pre-line">
                    {analysis}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="optimize">
              <div className="rounded-lg border bg-card p-6 shadow-card space-y-4">
                <p className="text-xs text-muted-foreground">GET /api/v1/ai/optimize-tasks</p>
                <p className="text-sm text-muted-foreground">
                  Receba um plano otimizado para executar suas tarefas com máxima eficiência.
                </p>
                <Button onClick={handleOptimize} disabled={optimizeLoading} className="gap-2">
                  {optimizeLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ListChecks className="h-4 w-4" />}
                  Gerar plano otimizado
                </Button>
                {optimization && (
                  <ul className="space-y-2">
                    {optimization.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm rounded-md bg-muted/40 p-3">
                        <ArrowRight className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
};

export default AIAssistant;
