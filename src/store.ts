import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './features/tasksSlice';
import type { Task } from './types/Task';

// Cargar tareas persistidas desde localStorage
const persistedItems: Task[] = (() => {
  try {
    const raw = localStorage.getItem('tasks');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Task[]) : [];
  } catch {
    return [];
  }
})();

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
  preloadedState: {
    tasks: { items: persistedItems },
  },
});

// Guardar en localStorage cada vez que cambia el estado
store.subscribe(() => {
  try {
    const items = store.getState().tasks.items;
    localStorage.setItem('tasks', JSON.stringify(items));
  } catch {
    // Ignorar errores de almacenamiento
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;