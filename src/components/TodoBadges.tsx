import { TodoStatus, TodoPriority } from "@/types/models";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const statusConfig: Record<TodoStatus, { label: string; className: string }> = {
  pending: { label: "Pendente", className: "bg-muted text-muted-foreground" },
  in_progress: { label: "Em progresso", className: "bg-primary/15 text-primary" },
  completed: { label: "Concluída", className: "bg-accent/15 text-accent" },
};

const priorityConfig: Record<TodoPriority, { label: string; className: string }> = {
  low: { label: "Baixa", className: "bg-accent/15 text-accent" },
  medium: { label: "Média", className: "bg-warning/15 text-warning" },
  high: { label: "Alta", className: "bg-destructive/15 text-destructive" },
};

export const StatusBadge = ({ status }: { status: TodoStatus }) => {
  const config = statusConfig[status];
  return <Badge variant="secondary" className={cn("font-medium text-xs", config.className)}>{config.label}</Badge>;
};

export const PriorityBadge = ({ priority }: { priority: TodoPriority }) => {
  const config = priorityConfig[priority];
  return <Badge variant="secondary" className={cn("font-medium text-xs", config.className)}>{config.label}</Badge>;
};

export const CategoryBadge = ({ category }: { category: string }) => (
  <Badge variant="outline" className="text-xs font-normal">{category}</Badge>
);
