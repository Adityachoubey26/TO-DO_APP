import { motion } from 'framer-motion';
import { Hexagon, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

export const NeuralDrone = ({ className, size = 1 }: { className?: string, size?: number }) => (
  <motion.div
    animate={{ y: [-5, 5, -5], rotate: [-2, 2, -2] }}
    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    className={cn("relative flex items-center justify-center", className)}
    style={{ transform: `scale(${size})` }}
  >
    <div className="absolute w-12 h-12 bg-accent-cyan/10 rounded-full blur-xl animate-pulse" />
    <Hexagon size={48} strokeWidth={1} className="text-accent-cyan opacity-80" />
    <Hexagon size={32} strokeWidth={2} className="text-white absolute rotate-90" />
    <motion.div
      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bg-success w-2 h-2 rounded-full shadow-[0_0_10px_#00E59B]"
    />
  </motion.div>
);

export const ProductivityBot = ({ className, state = 'idle', size = 1 }: { className?: string, state?: 'idle' | 'happy' | 'thinking', size?: number }) => (
  <motion.div
    animate={state === 'happy' ? { y: [-10, 0, -10] } : { y: [-3, 3, -3] }}
    transition={{ duration: state === 'happy' ? 1 : 3, repeat: Infinity, ease: 'easeInOut' }}
    className={cn("relative inline-flex flex-col items-center", className)}
    style={{ transform: `scale(${size})` }}
  >
    {/* Antenna */}
    <div className="w-1 h-3 bg-white/20 rounded-t-full relative">
      <motion.div 
        animate={state === 'thinking' ? { scale: [1, 1.5, 1], backgroundColor: ['#22E7FF', '#FF4FD8', '#22E7FF'] } : {}}
        transition={{ duration: 1, repeat: Infinity }}
        className="absolute -top-1.5 -left-0.5 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_10px_#22E7FF]" 
      />
    </div>
    
    {/* Head */}
    <div className="w-14 h-12 bg-gradient-to-br from-white/10 to-transparent border border-white/20 rounded-2xl relative overflow-hidden flex flex-col items-center justify-center backdrop-blur-md shadow-[0_0_15px_rgba(0,0,0,0.5)]">
      {/* Eyes */}
      <div className="flex gap-3">
        <motion.div
          animate={state === 'happy' ? { height: ['4px', '8px', '4px'] } : { scaleY: [1, 0.1, 1] }}
          transition={state === 'happy' ? { duration: 0.5, repeat: Infinity } : { duration: 0.2, repeat: Infinity, repeatDelay: 4 }}
          className="w-3 h-3 bg-accent-cyan rounded-full shadow-[0_0_8px_#22E7FF]"
        />
        <motion.div
          animate={state === 'happy' ? { height: ['4px', '8px', '4px'] } : { scaleY: [1, 0.1, 1] }}
          transition={state === 'happy' ? { duration: 0.5, repeat: Infinity, delay: 0.1 } : { duration: 0.2, repeat: Infinity, repeatDelay: 4 }}
          className="w-3 h-3 bg-accent-cyan rounded-full shadow-[0_0_8px_#22E7FF]"
        />
      </div>
      {/* Cheeks */}
      {state === 'happy' && (
        <div className="absolute top-7 w-full flex justify-between px-3">
           <div className="w-2 h-1 bg-accent-pink/50 rounded-full blur-[2px]" />
           <div className="w-2 h-1 bg-accent-pink/50 rounded-full blur-[2px]" />
        </div>
      )}
    </div>
    
    {/* Floating Shadow */}
    <div className="w-10 h-2 bg-black/40 rounded-[100%] blur-sm mt-4" />
  </motion.div>
);

export const KnowledgeCrystal = ({ className, size = 1, color = '#8B5CFF' }: { className?: string, size?: number, color?: string }) => (
  <motion.div
    animate={{ y: [-8, 8, -8] }}
    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    className={cn("relative flex items-center justify-center", className)}
    style={{ transform: `scale(${size})` }}
  >
    <div className="absolute inset-0 blur-2xl opacity-40 rounded-full" style={{ backgroundColor: color }} />
    <svg width="60" height="80" viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
      <motion.path 
        d="M30 0L56 30L30 80L4 30L30 0Z" 
        fill={`url(#crystal-grad-${color})`} 
        fillOpacity="0.8"
        stroke="white" 
        strokeWidth="0.5"
        strokeOpacity="0.5"
      />
      <motion.path d="M30 0V80" stroke="white" strokeOpacity="0.8" strokeWidth="1" />
      <motion.path d="M4 30H56" stroke="white" strokeOpacity="0.4" strokeWidth="1" />
      <motion.path d="M30 0L45 30L30 80" fill="white" fillOpacity="0.2" />
      <defs>
        <linearGradient id={`crystal-grad-${color}`} x1="30" y1="0" x2="30" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" stopOpacity="0.9" />
          <stop offset="0.5" stopColor={color} stopOpacity="0.6" />
          <stop offset="1" stopColor="black" stopOpacity="0.8" />
        </linearGradient>
      </defs>
    </svg>
    <Sparkles size={20} className="absolute -top-2 -right-4 text-white animate-pulse" />
  </motion.div>
);
