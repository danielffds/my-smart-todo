import { useState } from "react";
import AppNav from "@/components/AppNav";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { Settings as SettingsIcon, Bell, Cloud, Sparkles, Palette, Save } from "lucide-react";
import { toast } from "sonner";

const Settings = () => {
  const [defaultCity, setDefaultCity] = useState("São Paulo");
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("pt-BR");
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyWeather, setNotifyWeather] = useState(true);
  const [aiAutoSuggest, setAiAutoSuggest] = useState(true);
  const [aiAutoCategory, setAiAutoCategory] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <AppNav />
      <main className="container py-8 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2">Configurações</h1>
          <p className="text-muted-foreground mb-6">Personalize sua experiência no SmartTodo</p>

          <form
            className="space-y-6"
            onSubmit={(e) => { e.preventDefault(); toast.success("Configurações salvas"); }}
          >
            {/* Aparência */}
            <section className="rounded-lg border bg-card p-6 shadow-card">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Palette className="h-4 w-4 text-primary" /> Aparência
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tema</Label>
                  <Select value={theme} onValueChange={setTheme}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Claro</SelectItem>
                      <SelectItem value="dark">Escuro</SelectItem>
                      <SelectItem value="system">Sistema</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Idioma</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                      <SelectItem value="en-US">English (US)</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </section>

            {/* Clima */}
            <section className="rounded-lg border bg-card p-6 shadow-card">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Cloud className="h-4 w-4 text-[hsl(var(--info))]" /> Clima
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Cidade padrão</Label>
                  <Input value={defaultCity} onChange={(e) => setDefaultCity(e.target.value)} placeholder="Ex: São Paulo" />
                  <p className="text-xs text-muted-foreground">
                    Usada quando uma tarefa não tem cidade definida
                  </p>
                </div>
                <div className="flex items-center justify-between rounded-md border p-3">
                  <div>
                    <Label className="text-sm">Alertas de clima ruim</Label>
                    <p className="text-xs text-muted-foreground">Avisa antes de criar tarefa em dia chuvoso</p>
                  </div>
                  <Switch checked={notifyWeather} onCheckedChange={setNotifyWeather} />
                </div>
              </div>
            </section>

            {/* IA */}
            <section className="rounded-lg border bg-card p-6 shadow-card">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> Inteligência Artificial
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-md border p-3">
                  <div>
                    <Label className="text-sm">Sugestões automáticas</Label>
                    <p className="text-xs text-muted-foreground">Gerar sugestões de tarefas com base no histórico</p>
                  </div>
                  <Switch checked={aiAutoSuggest} onCheckedChange={setAiAutoSuggest} />
                </div>
                <div className="flex items-center justify-between rounded-md border p-3">
                  <div>
                    <Label className="text-sm">Categorização automática</Label>
                    <p className="text-xs text-muted-foreground">IA escolhe categoria ao criar tarefa</p>
                  </div>
                  <Switch checked={aiAutoCategory} onCheckedChange={setAiAutoCategory} />
                </div>
              </div>
            </section>

            {/* Notificações */}
            <section className="rounded-lg border bg-card p-6 shadow-card">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Bell className="h-4 w-4 text-[hsl(var(--warning))]" /> Notificações
              </h3>
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <Label className="text-sm">Receber emails</Label>
                  <p className="text-xs text-muted-foreground">Resumo diário e lembretes de tarefas</p>
                </div>
                <Switch checked={notifyEmail} onCheckedChange={setNotifyEmail} />
              </div>
            </section>

            <div className="flex justify-end">
              <Button type="submit" className="gap-2">
                <Save className="h-4 w-4" /> Salvar configurações
              </Button>
            </div>
          </form>
        </motion.div>
      </main>
    </div>
  );
};

export default Settings;
