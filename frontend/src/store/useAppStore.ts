import { create } from 'zustand';
import { api } from '../utils/api';

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  dueDate: string;
  tags: string[];
  subtasks: { id: string; title: string; completed: boolean }[];
}

export interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  pinned: boolean;
  updatedAt: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  type: 'meeting' | 'deadline' | 'personal';
  description?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
}

interface AppStore {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  
  // Data Fetching
  fetchInitialData: () => Promise<void>;

  // Tasks
  tasks: Task[];
  addTask: (task: Partial<Task>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  moveTask: (id: string, status: Task['status']) => Promise<void>;

  // Notes
  notes: Note[];
  addNote: (note: Partial<Note>) => Promise<void>;
  updateNote: (id: string, updates: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;

  // Events
  events: Event[];
  addEvent: (event: Partial<Event>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;

  // User Stats
  userStats: {
    xp: number;
    level: number;
    streak: number;
    tasksCompleted: number;
  };
  addXP: (amount: number) => void;

  // Achievements
  achievements: Achievement[];

  // Quick Entry Modal
  isQuickEntryOpen: boolean;
  quickEntryType: 'task' | 'note';
  openQuickEntry: (type?: 'task' | 'note') => void;
  closeQuickEntry: () => void;

  // Theme
  theme: 'cosmic' | 'obsidian' | 'violet';
  setTheme: (theme: 'cosmic' | 'obsidian' | 'violet') => void;
}

const mapId = (item: any) => {
  if (!item) return item;
  return {
    ...item,
    id: item._id || item.id,
  };
};

export const useAppStore = create<AppStore>((set) => ({
  isLoading: true,
  setLoading: (loading) => set({ isLoading: loading }),

  theme: 'cosmic',
  setTheme: (theme) => set({ theme }),

  isQuickEntryOpen: false,
  quickEntryType: 'task',
  openQuickEntry: (type = 'task') => set({ isQuickEntryOpen: true, quickEntryType: type }),
  closeQuickEntry: () => set({ isQuickEntryOpen: false }),

  tasks: [],
  notes: [],
  events: [],

  userStats: {
    xp: 2450,
    level: 12,
    streak: 8,
    tasksCompleted: 142,
  },
  
  addXP: (amount) => set((state) => {
    const newXP = state.userStats.xp + amount;
    const newLevel = Math.floor(newXP / 1000) + 1;
    return {
      userStats: {
        ...state.userStats,
        xp: newXP,
        level: newLevel,
        tasksCompleted: state.userStats.tasksCompleted + (amount > 0 ? 1 : 0)
      }
    };
  }),

  achievements: [
    { id: 'a1', title: 'Deep Work Master', description: 'Complete 10 Focus sessions', icon: 'zap', unlocked: true, progress: 100 },
    { id: 'a2', title: 'Architect of Order', description: 'Create 50 tasks', icon: 'layout', unlocked: false, progress: 65 },
    { id: 'a3', title: 'Time bender', description: 'Maintain 7 day streak', icon: 'clock', unlocked: true, progress: 100 }
  ],

  fetchInitialData: async () => {
    set({ isLoading: true });
    try {
      const [tasksRes, eventsRes, notesRes] = await Promise.all([
        api.get('/tasks'),
        api.get('/events'),
        api.get('/notes'),
      ]);

      const tasks = (tasksRes || []).map(mapId);
      const events = (eventsRes || []).map(mapId);
      const notes = (notesRes || []).map(mapId);

      // Dynamically calculate stats based on database
      const completedTasksCount = tasks.filter((t: Task) => t.status === 'completed').length;

      set({
        tasks,
        events,
        notes,
        userStats: {
          xp: 1000 + completedTasksCount * 100,
          level: Math.floor((1000 + completedTasksCount * 100) / 1000) + 1,
          streak: 8, // simulated streak count
          tasksCompleted: completedTasksCount,
        },
        isLoading: false
      });
    } catch (e) {
      console.error('Failed to sync user database files:', e);
      set({ isLoading: false });
    }
  },

  // Tasks CRUD
  addTask: async (task) => {
    try {
      const payload = {
        title: task.title || 'New Mission',
        priority: task.priority || 'medium',
        status: task.status || 'todo',
        dueDate: task.dueDate || new Date().toISOString().split('T')[0],
        tags: task.tags || [],
        subtasks: task.subtasks || []
      };
      const response = await api.post('/tasks', payload);
      if (response) {
        const newTask = mapId(response);
        set((state) => ({
          tasks: [...state.tasks, newTask]
        }));
      }
    } catch (e) {
      console.error('Failed to register task node:', e);
    }
  },

  updateTask: async (id, updates) => {
    try {
      const response = await api.put(`/tasks/${id}`, updates);
      if (response) {
        const updatedTask = mapId(response);
        set((state) => ({
          tasks: state.tasks.map(t => t.id === id ? updatedTask : t)
        }));
      }
    } catch (e) {
      console.error('Failed to sync task update:', e);
    }
  },

  deleteTask: async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      set((state) => ({
        tasks: state.tasks.filter(t => t.id !== id)
      }));
    } catch (e) {
      console.error('Failed to erase task node:', e);
    }
  },

  moveTask: async (id, status) => {
    try {
      const response = await api.put(`/tasks/${id}`, { status });
      if (response) {
        const updatedTask = mapId(response);
        set((state) => ({
          tasks: state.tasks.map(t => t.id === id ? updatedTask : t)
        }));
      }
    } catch (e) {
      console.error('Failed to update task sequence status:', e);
    }
  },

  // Notes CRUD
  addNote: async (note) => {
    try {
      const response = await api.post('/notes', {
        title: note.title || 'Untitled Note',
        content: note.content || '',
        category: note.category || 'General',
        pinned: note.pinned || false
      });
      if (response) {
        const newNote = mapId(response);
        set((state) => ({
          notes: [newNote, ...state.notes]
        }));
      }
    } catch (e) {
      console.error('Failed to capture note node:', e);
    }
  },

  updateNote: async (id, updates) => {
    try {
      const response = await api.put(`/notes/${id}`, updates);
      if (response) {
        const updatedNote = mapId(response);
        set((state) => ({
          notes: state.notes.map(n => n.id === id ? updatedNote : n)
        }));
      }
    } catch (e) {
      console.error('Failed to sync note updates:', e);
    }
  },

  deleteNote: async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      set((state) => ({
        notes: state.notes.filter(n => n.id !== id)
      }));
    } catch (e) {
      console.error('Failed to wipe note data:', e);
    }
  },

  // Events CRUD
  addEvent: async (event) => {
    try {
      const response = await api.post('/events', {
        title: event.title || 'New Event',
        date: event.date || new Date().toISOString(),
        type: event.type || 'personal',
        description: event.description || ''
      });
      if (response) {
        const newEvent = mapId(response);
        set((state) => ({
          events: [...state.events, newEvent]
        }));
      }
    } catch (e) {
      console.error('Failed to trigger event sequence:', e);
    }
  },

  deleteEvent: async (id) => {
    try {
      await api.delete(`/events/${id}`);
      set((state) => ({
        events: state.events.filter(e => e.id !== id)
      }));
    } catch (e) {
      console.error('Failed to terminate event sequence:', e);
    }
  }
}));
