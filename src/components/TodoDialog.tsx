import { useEffect, useState } from "react";
import { Todo, TodoStatus, TodoPriority } from "@/types/models";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import WeatherConfirmDialog from "@/components/WeatherConfirmDialog";
import { isBadWeather } from "@/data/weatherData";

interface TodoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  todo?: Todo | null;
  onSave: (data: Partial<Todo>) => void;
}

const categories = ["work", "personal", "health", "study", "finance"];

const TodoDialog = ({ open, onOpenChange, todo, onSave }: TodoDialogProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TodoStatus>("pending");
  const [priority, setPriority] = useState<TodoPriority>("medium");
  const [category, setCategory] = useState("");
  const [city, setCity] = useState("");

  const [weatherCheck, setWeatherCheck] = useState<{
    open: boolean;
    weather?: ReturnType<typeof isBadWeather>["data"];
    reason?: string;
  }>({ open: false });

  useEffect(() => {
    if (open) {
      setTitle(todo?.title || "");
      setDescription(todo?.description || "");
      setStatus(todo?.status || "pending");
      setPriority(todo?.priority || "medium");
      setCategory(todo?.category || "");
      setCity(todo?.city || "");
    }
  }, [open, todo]);

  const buildPayload = () => ({
    title,
    description,
    status,
    priority,
    category: category || undefined,
    city: city || undefined,
  });

  const commitSave = () => {
    onSave(buildPayload());
    onOpenChange(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Apenas checa o clima ao criar uma nova tarefa
    if (!todo && city) {
      const check = isBadWeather(city);
      if (check.bad) {
        setWeatherCheck({ open: true, weather: check.data, reason: check.reason });
        return;
      }
    }
    commitSave();
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{todo ? "Editar Tarefa" : "Nova Tarefa"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Título *</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="O que precisa ser feito?" required />
            </div>
            <div className="space-y-2">
              <Label>Descrição</Label>
              <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Detalhes da tarefa..." rows={3} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={status} onValueChange={(v) => setStatus(v as TodoStatus)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pendente</SelectItem>
                    <SelectItem value="in_progress">Em progresso</SelectItem>
                    <SelectItem value="completed">Concluída</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Prioridade</Label>
                <Select value={priority} onValueChange={(v) => setPriority(v as TodoPriority)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Baixa</SelectItem>
                    <SelectItem value="medium">Média</SelectItem>
                    <SelectItem value="high">Alta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Categoria</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger><SelectValue placeholder="Selecionar" /></SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Cidade</Label>
                <Input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ex: São Paulo" />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
              <Button type="submit">Salvar</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <WeatherConfirmDialog
        open={weatherCheck.open}
        onOpenChange={(o) => setWeatherCheck((p) => ({ ...p, open: o }))}
        weather={weatherCheck.weather}
        reason={weatherCheck.reason}
        city={city}
        onConfirm={() => {
          setWeatherCheck({ open: false });
          commitSave();
        }}
        onReschedule={() => {
          setWeatherCheck({ open: false });
          // Mantém o dialog aberto para o usuário ajustar
        }}
      />
    </>
  );
};

export default TodoDialog;
