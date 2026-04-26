import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  MoreHorizontal, 
  Clock, 
  Tag as TagIcon,
  CheckCircle2
} from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';
import { useAppStore } from '../../store/useAppStore';
import { ProductivityBot } from '../../components/Visuals/Mascots';

interface Task {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  dueDate: string;
}

const initialTasks: Record<string, Task[]> = {
  'To Do': [
    { id: '1', title: 'Implement Neural Mesh Interface', priority: 'high', tags: ['Core', 'UI'], dueDate: 'Tomorrow' },
    { id: '2', title: 'Optimize Quantum Database', priority: 'medium', tags: ['Backend'], dueDate: 'Oct 28' },
  ],
  'In Progress': [
    { id: '3', title: 'Biometric Login Sequence', priority: 'high', tags: ['Security'], dueDate: 'Today' },
  ],
  'Deep Work': [],
  'Done': [
    { id: '5', title: 'Bootstrap Aether OS', priority: 'high', tags: ['Platform'], dueDate: 'Completed' },
  ],
};

const Column = ({ title, tasks, onAddTask }: { title: string, tasks: Task[], onAddTask: () => void }) => {
  return (
    <div className="flex flex-col gap-4 md:gap-6 w-[280px] md:w-[300px] shrink-0 snap-center">
      <div className="flex items-center justify-between px-2">
        <h3 className="font-display font-medium text-base md:text-lg flex items-center gap-2">
          <span className={cn(
            "w-2 h-2 rounded-full",
            title === 'To Do' ? "bg-accent-blue" : 
            title === 'In Progress' ? "bg-accent-cyan" : 
            title === 'Deep Work' ? "bg-accent-purple" : "bg-success"
          )} />
          {title}
          <span className="text-white/20 text-xs md:text-sm ml-1 md:ml-2 font-mono">({tasks.length})</span>
        </h3>
        <div className="flex gap-1">
          <button onClick={onAddTask} className="p-1.5 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors">
            <Plus size={16} className="md:w-[18px] md:h-[18px]" />
          </button>
          <button className="p-1.5 hover:bg-white/5 rounded-lg text-white/40 hover:text-white transition-colors">
            <MoreHorizontal size={16} className="md:w-[18px] md:h-[18px]" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 md:gap-4 min-h-[400px] md:min-h-[500px] relative">
        <AnimatePresence>
          {tasks.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <GlassCard className="p-4 cursor-grab active:cursor-grabbing hover:border-white/20">
                <div className="flex items-start justify-between mb-3">
                  <div className={cn(
                    "px-2 py-0.5 rounded text-[8px] md:text-[10px] font-mono uppercase tracking-widest",
                    task.priority === 'high' ? "bg-accent-pink/20 text-accent-pink" :
                    task.priority === 'medium' ? "bg-accent-purple/20 text-accent-purple" :
                    "bg-accent-blue/20 text-accent-blue"
                  )}>
                    {task.priority} Prio
                  </div>
                  <button className="text-white/20 hover:text-white transition-colors">
                    <CheckCircle2 size={16} />
                  </button>
                </div>
                
                <h4 className="text-sm font-medium mb-3 md:mb-4 leading-relaxed">{task.title}</h4>
                
                <div className="flex flex-wrap gap-2 mb-3 md:mb-4">
                  {task.tags.map(tag => (
                    <span key={tag} className="text-[8px] md:text-[10px] text-white/40 flex items-center gap-1 border border-white/5 px-2 py-0.5 rounded-full">
                      <TagIcon size={10} />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  <div className="flex items-center gap-1 text-[8px] md:text-[10px] text-white/30 uppercase font-mono">
                    <Clock size={12} />
                    {task.dueDate}
                  </div>
                  <div className="flex -space-x-2">
                    {[1, 2].map(i => (
                      <div key={i} className="w-5 h-5 rounded-full border border-background bg-accent-blue/20 flex items-center justify-center text-[8px] font-bold">
                        U{i}
                      </div>
                    ))}
                  </div>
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
  const { openQuickEntry } = useAppStore();
  const [tasks] = useState(initialTasks);

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-full overflow-hidden flex flex-col h-screen">
      <div className="mb-6 md:mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tighter mb-1 neon-text text-left uppercase">Mission Board</h1>
          <p className="text-white/40 uppercase tracking-[0.3em] md:tracking-[0.4em] font-mono text-[8px] md:text-xs">Tactical task orchestration unit</p>
        </div>
        
        <div className="flex gap-2 md:gap-3 overflow-x-auto pb-1 md:pb-0 hide-scrollbar">
          <div className="glass-card flex p-1 rounded-xl shrink-0">
            {['ActiveBoard', 'Matrix'].map(view => (
              <button 
                key={view} 
                className={cn(
                  "px-3 md:px-4 py-2 rounded-lg text-[9px] md:text-xs font-mono uppercase tracking-widest transition-all",
                  view === 'ActiveBoard' ? "bg-white/10 text-white" : "text-white/40 hover:text-white"
                )}
              >
                {view}
              </button>
            ))}
          </div>
          <button 
            onClick={() => openQuickEntry('task')}
            className="glass-button px-4 md:px-6 py-2 text-[10px] md:text-xs uppercase tracking-widest font-mono flex items-center gap-2 bg-accent-blue/20 border-accent-blue/30 shrink-0"
          >
            <Plus size={16} /> Deploy
          </button>
        </div>
      </div>

      <div className="flex gap-4 md:gap-8 pb-8 overflow-x-auto hide-scrollbar snap-x snap-mandatory flex-1 items-start -mx-4 px-4 md:mx-0 md:px-0">
        {Object.entries(tasks).map(([columnName, columnTasks]) => (
          <Column 
            key={columnName} 
            title={columnName} 
            tasks={columnTasks} 
            onAddTask={() => openQuickEntry('task')} 
          />
        ))}
      </div>
    </div>
  );
};
