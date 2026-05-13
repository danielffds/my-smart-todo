import React, { createContext, useContext, useState, ReactNode } from "react";
import { Todo, TodoStatus } from "@/types/models";
import { mockTodos } from "@/data/mockData";

interface TodosContextType {
  todos: Todo[];
  addTodo: (todo: Todo) => void;
  updateTodo: (id: string, data: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  changeStatus: (id: string, status: TodoStatus) => void;
  getById: (id: string) => Todo | undefined;
}

const TodosContext = createContext<TodosContextType | null>(null);

export const useTodos = () => {
  const ctx = useContext(TodosContext);
  if (!ctx) throw new Error("useTodos must be inside TodosProvider");
  return ctx;
};

export const TodosProvider = ({ children }: { children: ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>(mockTodos);

  const addTodo = (todo: Todo) => setTodos((p) => [todo, ...p]);
  const updateTodo = (id: string, data: Partial<Todo>) =>
    setTodos((p) => p.map((t) => (t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t)));
  const deleteTodo = (id: string) => setTodos((p) => p.filter((t) => t.id !== id));
  const changeStatus = (id: string, status: TodoStatus) => updateTodo(id, { status });
  const getById = (id: string) => todos.find((t) => t.id === id);

  return (
    <TodosContext.Provider value={{ todos, addTodo, updateTodo, deleteTodo, changeStatus, getById }}>
      {children}
    </TodosContext.Provider>
  );
};
