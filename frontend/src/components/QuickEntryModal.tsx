import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Send, Target, FileText } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { cn } from '../utils/cn';

interface QuickEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: 'task' | 'note';
}

export const QuickEntryModal = ({ isOpen, onClose, initialType = 'task' }: QuickEntryModalProps) => {
  const [type, setType] = useState<'task' | 'note'>(initialType);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { addTask, addNote } = useAppStore();

  useEffect(() => {
    if (isOpen) {
      setType(initialType);
      setTitle('');
      setContent('');
    }
  }, [isOpen, initialType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (type === 'task') {
      addTask({ title, priority: 'medium', status: 'todo' });
    } else {
      addNote({ title, content, category: 'Draft' });
    }
    
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:max-w-xl z-[101] p-0 md:p-6"
          >
            <div className="glass-card bg-background-dark/95 md:bg-background-dark/80 border-white/10 md:border-white/10 shadow-[0_-10px_50px_-12px_rgba(34,231,255,0.2)] md:shadow-[0_0_50px_-12px_rgba(34,231,255,0.2)] overflow-hidden rounded-t-[32px] md:rounded-3xl">
              {/* Drag Handle for Mobile */}
              <div className="md:hidden w-full flex justify-center pt-3 pb-1">
                <div className="w-12 h-1.5 bg-white/10 rounded-full" />
              </div>

              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3 md:gap-4 overflow-x-auto hide-scrollbar pr-4">
                  <button
                    onClick={() => setType('task')}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] md:text-xs font-mono tracking-widest uppercase transition-all shrink-0",
                      type === 'task' ? "bg-accent-blue/20 text-accent-cyan border border-accent-cyan/30" : "text-white/40 hover:text-white"
                    )}
                  >
                    <Target size={14} /> Mission
                  </button>
                  <button
                    onClick={() => setType('note')}
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] md:text-xs font-mono tracking-widest uppercase transition-all shrink-0",
                      type === 'note' ? "bg-accent-purple/20 text-accent-purple border border-accent-purple/30" : "text-white/40 hover:text-white"
                    )}
                  >
                    <FileText size={14} /> Brain Dump
                  </button>
                </div>
                <button onClick={onClose} className="p-2 text-white/20 hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 pb-12 md:pb-6 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Title / Descriptor</label>
                  <input
                    autoFocus
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={type === 'task' ? "Define mission parameters..." : "Capture neural spark..."}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 md:py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-accent-cyan/40 transition-all font-display text-lg"
                  />
                </div>

                {type === 'note' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="space-y-2"
                  >
                    <label className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Detailed Intel</label>
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Expansion of thought..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 md:py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-accent-purple/40 transition-all font-mono text-sm min-h-[140px] md:min-h-[120px]"
                    />
                  </motion.div>
                )}

                <div className="flex items-center justify-between pt-4">
                  <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-accent-cyan/60">
                    <Sparkles size={12} />
                    <span>Neural AI optimized</span>
                  </div>
                  <button
                    type="submit"
                    className={cn(
                      "w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 md:py-3 rounded-xl text-xs font-mono tracking-widest uppercase transition-all shadow-lg",
                      type === 'task' ? "bg-accent-blue text-white shadow-accent-blue/40" : "bg-accent-purple text-white shadow-accent-purple/40"
                    )}
                  >
                    <Send size={14} /> Initialize
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
        </>
      )}
    </AnimatePresence>
  );
};
