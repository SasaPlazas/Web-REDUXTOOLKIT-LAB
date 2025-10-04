import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Task } from '../types/Task';

export type TasksState = {
  items: Task[];
};

const initialState: TasksState = {
  items: [],
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<{ title: string; description: string }>) => {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: action.payload.title,
        description: action.payload.description,
        completed: false,
      };
      state.items.push(newTask);
    },
    updateTask: (state, action: PayloadAction<{ id: string; title?: string; description?: string; completed?: boolean }>) => {
      const task = state.items.find((t) => t.id === action.payload.id);
      if (task) {
        if (typeof action.payload.title !== 'undefined') task.title = action.payload.title;
        if (typeof action.payload.description !== 'undefined') task.description = action.payload.description;
        if (typeof action.payload.completed !== 'undefined') task.completed = action.payload.completed;
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
  },
});

export const { addTask, updateTask, deleteTask } = tasksSlice.actions;
export default tasksSlice.reducer;