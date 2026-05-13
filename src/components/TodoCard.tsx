import { Todo, TodoStatus } from "@/types/models";
import { StatusBadge, PriorityBadge, CategoryBadge } from "./TodoBadges";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Trash2, Edit, CheckCircle2, Circle, Clock, ExternalLink } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface TodoCardProps {
  todo: Todo;
  onStatusChange: (id: string, status: TodoStatus) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
  index: number;
}

const statusIcon: Record<TodoStatus, React.ReactNode> = {
  pending: <Circle className="h-5 w-5 text-muted-foreground" />,
  in_progress: <Clock className="h-5 w-5 text-primary" />,
  completed: <CheckCircle2 className="h-5 w-5 text-accent" />,
};

const TodoCard = ({ todo, onStatusChange, onEdit, onDelete, index }: TodoCardProps) => {
  const navigate = useNavigate();
  const nextStatus: Record<TodoStatus, TodoStatus> = {
    pending: "in_progress",
    in_progress: "completed",
    completed: "pending",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      className={cn(
        "group flex items-start gap-3 rounded-lg border bg-card p-4 shadow-card transition-all hover:shadow-elevated",
        todo.status === "completed" && "opacity-60"
      )}
    >
      <button
        onClick={() => onStatusChange(todo.id, nextStatus[todo.status])}
        className="mt-0.5 shrink-0 transition-transform hover:scale-110"
      >
        {statusIcon[todo.status]}
      </button>

      <button
        onClick={() => navigate(`/todos/${todo.id}`)}
        className="flex-1 min-w-0 text-left"
      >
        <p className={cn("font-medium text-sm leading-tight hover:text-primary transition-colors", todo.status === "completed" && "line-through")}>
          {todo.title}
        </p>
        {todo.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{todo.description}</p>
        )}
        <div className="flex flex-wrap gap-1.5 mt-2">
          <StatusBadge status={todo.status} />
          <PriorityBadge priority={todo.priority} />
          {todo.category && <CategoryBadge category={todo.category} />}
        </div>
      </button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => navigate(`/todos/${todo.id}`)}>
            <ExternalLink className="h-4 w-4 mr-2" /> Ver detalhes
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onEdit(todo)}>
            <Edit className="h-4 w-4 mr-2" /> Editar
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => onDelete(todo.id)} className="text-destructive">
            <Trash2 className="h-4 w-4 mr-2" /> Excluir
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </motion.div>
  );
};

export default TodoCard;
