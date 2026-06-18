import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Clock, 
  Tag as TagIcon,
  CheckCircle2,
  Trash2
} from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';
import { useAppStore } from '../../store/useAppStore';
import type { Task } from '../../store/useAppStore';
import { ProductivityBot } from '../../components/Visuals/Mascots';

const Column = ({ 
  title, 
  statusKey,
  tasks, 
  onAddTask,
  moveTask,
  deleteTask
}: { 
  title: string, 
  statusKey: Task['status'],
  tasks: Task[], 
  onAddTask: () => void,
  moveTask: (id: string, status: Task['status']) => void,
  deleteTask: (id: string) => void
}) => {
  return (
    <div className="flex flex-col gap-4 md:gap-6 w-[280px] md:w-[300px] shrink-0 snap-center">
      <div className="flex items-center justify-between px-2">
        <h3 className="font-display font-medium text-base md:text-lg flex items-center gap-2">
          <span className={cn(
            "w-2 h-2 rounded-full",
            statusKey === 'todo' ? "bg-accent-blue" : 
            statusKey === 'in-progress' ? "bg-accent-cyan" : 
            statusKey === 'review' ? "bg-accent-purple" : "bg-success"
          )} />
          {title}
          <span className="text-white/20 text-xs md:text-sm ml-1 md:ml-2 font-mono">({tasks.length})</span>
        </h3>
        <button 
          onClick={onAddTask} 
          className="p-1.5 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors"
        >
          <Plus size={16} className="md:w-[18px] md:h-[18px]" />
        </button>
      </div>

      <div className="flex flex-col gap-3 md:gap-4 min-h-[400px] md:min-h-[500px] relative">
        <AnimatePresence mode="popLayout">
          {tasks.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-12"
            >
              <ProductivityBot size={0.7} state="idle" className="mb-4 opacity-40 grayscale" />
              <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/20">Sector Clear</p>
            </motion.div>
          )}

          {tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            >
              <GlassCard className="p-4 hover:border-white/20 group">
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className={cn(
                    "px-2 py-0.5 rounded text-[8px] md:text-[10px] font-mono uppercase tracking-widest",
                    task.priority === 'high' ? "bg-accent-pink/20 text-accent-pink" :
                    task.priority === 'medium' ? "bg-accent-purple/20 text-accent-purple" :
                    "bg-accent-blue/20 text-accent-blue"
                  )}>
                    {task.priority}
                  </div>
                  
                  <div className="flex items-center gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => moveTask(task.id, statusKey === 'completed' ? 'todo' : 'completed')}
                      className={cn(
                        "text-white/40 hover:text-success transition-colors",
                        statusKey === 'completed' && "text-success"
                      )}
                      title={statusKey === 'completed' ? "Mark as Incomplete" : "Mark as Completed"}
                    >
                      <CheckCircle2 size={16} />
                    </button>
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="text-white/40 hover:text-accent-pink transition-colors"
                      title="Erase Task Node"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
                
                <h4 className={cn(
                  "text-sm font-medium mb-3 leading-relaxed text-left",
                  statusKey === 'completed' && "line-through text-white/30"
                )}>
                  {task.title}
                </h4>
                
                {task.tags && task.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {task.tags.map(tag => (
                      <span key={tag} className="text-[8px] md:text-[9px] text-white/40 flex items-center gap-1 border border-white/5 px-2 py-0.5 rounded-full">
                        <TagIcon size={8} />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex items-center gap-1 text-[8px] md:text-[9px] text-white/30 uppercase font-mono">
                    <Clock size={10} />
                    {task.dueDate || 'No date'}
                  </div>
                  
                  <select 
                    value={task.status}
                    onChange={(e) => moveTask(task.id, e.target.value as Task['status'])}
                    className="bg-black/50 border border-white/10 text-white/60 text-[9px] font-mono rounded px-1.5 py-0.5 outline-none cursor-pointer hover:border-white/20 transition-colors"
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="review">Review</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
        
        <button 
          onClick={onAddTask}
          className="w-full py-4 border-2 border-dashed border-white/5 rounded-2xl text-white/20 hover:border-white/10 hover:text-white/40 hover:bg-white/5 transition-all text-sm font-medium flex items-center justify-center gap-2"
        >
          <Plus size={16} />
          New Mission
        </button>
      </div>
    </div>
  );
};

export const MissionBoard: React.FC = () => {
  const { tasks, openQuickEntry, moveTask, deleteTask } = useAppStore();

  const columnsList: { title: string; key: Task['status'] }[] = [
    { title: 'To Do', key: 'todo' },
    { title: 'In Progress', key: 'in-progress' },
    { title: 'Review', key: 'review' },
    { title: 'Completed', key: 'completed' }
  ];

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-full overflow-hidden flex flex-col h-screen">
      <div className="mb-6 md:mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tighter mb-1 neon-text text-left uppercase">Mission Board</h1>
          <p className="text-white/40 uppercase tracking-[0.3em] md:tracking-[0.4em] font-mono text-[8px] md:text-xs">Tactical task orchestration unit</p>
        </div>
        
        <div className="flex gap-2 md:gap-3 overflow-x-auto pb-1 md:pb-0 hide-scrollbar">
          <button 
            onClick={() => openQuickEntry('task')}
            className="glass-button px-5 py-2.5 text-[10px] md:text-xs uppercase tracking-widest font-mono flex items-center gap-2 bg-accent-blue/20 border-accent-blue/30 shrink-0"
          >
            <Plus size={15} /> Deploy Mission
          </button>
        </div>
      </div>

      <div className="flex gap-4 md:gap-8 pb-8 overflow-x-auto hide-scrollbar snap-x snap-mandatory flex-1 items-start -mx-4 px-4 md:mx-0 md:px-0">
        {columnsList.map((col) => {
          const colTasks = tasks.filter(t => t.status === col.key);
          return (
            <Column 
              key={col.key}
              title={col.title} 
              statusKey={col.key}
              tasks={colTasks} 
              onAddTask={() => openQuickEntry('task')} 
              moveTask={moveTask}
              deleteTask={deleteTask}
            />
          );
        })}
      </div>
    </div>
  );
};
