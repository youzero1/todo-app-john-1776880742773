import { useState, useEffect } from 'react';
import type { Todo, FilterType } from '@/types/index';

const LOCAL_KEY = 'todo-app-todos';

function loadTodos(): Todo[] { try { const raw = localStorage.getItem(LOCAL_KEY); return raw ? JSON.parse(raw) : []; } catch { return []; } };

export function useTodos() { const [todos, setTodos] = useState<Todo[]>(loadTodos); const [filter, setFilter] = useState<FilterType>('all');

  useEffect(() => { localStorage.setItem(LOCAL_KEY, JSON.stringify(todos)); }, [todos]);

  const addTodo = (text: string) => { if (!text.trim()) return; setTodos(prev => [{ id: crypto.randomUUID(), text: text.trim(), completed: false, createdAt: Date.now() }, ...prev]); };

  const toggleTodo = (id: string) => { setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)); };

  const deleteTodo = (id: string) => { setTodos(prev => prev.filter(t => t.id !== id)); };

  const editTodo = (id: string, text: string) => { if (!text.trim()) { deleteTodo(id); return; } setTodos(prev => prev.map(t => t.id === id ? { ...t, text: text.trim() } : t)); };

  const clearCompleted = () => { setTodos(prev => prev.filter(t => !t.completed)); };

  const filtered = todos.filter(t => { if (filter === 'active') return !t.completed; if (filter === 'completed') return t.completed; return true; });

  return { todos, filtered, filter, setFilter, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted };
}
