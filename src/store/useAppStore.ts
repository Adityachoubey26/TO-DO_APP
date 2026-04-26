import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: 'todo' | 'in-progress' | 'deep-work' | 'done';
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
  
  // Tasks
  tasks: Task[];
  addTask: (task: Partial<Task>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: Task['status']) => void;

  // Notes
  notes: Note[];
  addNote: (note: Partial<Note>) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;

  // Events
  events: Event[];
  addEvent: (event: Partial<Event>) => void;
  deleteEvent: (id: string) => void;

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

export const useAppStore = create<AppStore>((set) => ({
  isLoading: true,
  setLoading: (loading) => set({ isLoading: loading }),

  theme: 'cosmic',
  setTheme: (theme) => set({ theme }),

  isQuickEntryOpen: false,
  quickEntryType: 'task',
  openQuickEntry: (type = 'task') => set({ isQuickEntryOpen: true, quickEntryType: type }),
  closeQuickEntry: () => set({ isQuickEntryOpen: false }),

  tasks: [
    { 
      id: '1', 
      title: 'Neural Node Optimization', 
      priority: 'high', 
      status: 'todo', 
      dueDate: '2026-04-26', 
      tags: ['Core', 'Engine'],
      subtasks: [{ id: 's1', title: 'Refactor Mesh', completed: false }]
    },
    { 
      id: '2', 
      title: 'Holographic Interface Polish', 
      priority: 'medium', 
      status: 'in-progress', 
      dueDate: '2026-04-27', 
      tags: ['UI'],
      subtasks: []
    }
  ],
  addTask: (task) => set((state) => ({
    tasks: [...state.tasks, { 
      id: uuidv4(), 
      title: 'New Mission', 
      priority: 'medium', 
      status: 'todo', 
      dueDate: new Date().toISOString().split('T')[0], 
      tags: [], 
      subtasks: [],
      ...task 
    }]
  })),
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t)
  })),
  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(t => t.id !== id)
  })),
  moveTask: (id, status) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, status } : t)
  })),

  notes: [
    { id: 'n1', title: 'Aether Engine Specs', content: '# Specs\n- Core: V8\n- Mesh: Neural', category: 'Tech', pinned: true, updatedAt: new Date().toISOString() }
  ],
  addNote: (note) => set((state) => ({
    notes: [{ id: uuidv4(), title: 'Untitled Note', content: '', category: 'General', pinned: false, updatedAt: new Date().toISOString(), ...note }, ...state.notes]
  })),
  updateNote: (id, updates) => set((state) => ({
    notes: state.notes.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n)
  })),
  deleteNote: (id) => set((state) => ({
    notes: state.notes.filter(n => n.id !== id)
  })),

  events: [
    { id: 'e1', title: 'System Refresh', date: '2026-04-26T10:00:00', type: 'deadline' }
  ],
  addEvent: (event) => set((state) => ({
    events: [...state.events, { id: uuidv4(), title: 'New Event', date: new Date().toISOString(), type: 'personal', ...event }]
  })),
  deleteEvent: (id) => set((state) => ({
    events: state.events.filter(e => e.id !== id)
  })),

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
  ]
}));
