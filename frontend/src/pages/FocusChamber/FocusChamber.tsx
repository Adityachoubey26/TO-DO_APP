import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Zap, Wind } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';

export const FocusChamber: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'focus' | 'break'>('focus');

  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play sound or notification
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  return (
    <div className="min-h-screen p-8 pb-24 md:pl-32 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Animated Orb (Breathing) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <motion.div
          animate={{
            scale: isActive ? [1, 1.2, 1] : 1,
            opacity: isActive ? [0.1, 0.2, 0.1] : 0.1,
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={cn(
            "w-[600px] h-[600px] rounded-full blur-[120px]",
            mode === 'focus' ? "bg-accent-blue" : "bg-success"
          )}
        />
      </div>

      <div className="max-w-2xl w-full text-center space-y-12">
        <div className="space-y-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-display font-bold tracking-tighter neon-text"
          >
            Focus Chamber
          </motion.h1>
          <p className="text-white/40 uppercase tracking-[0.5em] font-mono text-xs">Acoustic isolation & cognitive enhancement</p>
        </div>

        <div className="relative">
          {/* Circular Progress (SVG) */}
          <div className="relative w-80 h-80 mx-auto">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="160"
                cy="160"
                r="150"
                stroke="currentColor"
                strokeWidth="4"
                fill="transparent"
                className="text-white/5"
              />
              <motion.circle
                cx="160"
                cy="160"
                r="150"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray="942.4"
                initial={{ strokeDashoffset: 942.4 }}
                animate={{ strokeDashoffset: 942.4 - (942.4 * (timeLeft / (mode === 'focus' ? 25 * 60 : 5 * 60))) }}
                className={mode === 'focus' ? "text-accent-blue" : "text-success"}
                transition={{ duration: 1, ease: "linear" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-7xl font-display font-light tracking-tighter tabular-nums drop-shadow-[0_0_20px_rgba(79,124,255,0.3)]">
                {formatTime(timeLeft)}
              </span>
              <span className="text-xs font-mono text-white/30 tracking-[0.3em] uppercase mt-2">
                {mode === 'focus' ? 'Neural Processing' : 'Mesh Cooling'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8">
          <button 
            onClick={resetTimer}
            className="p-4 rounded-full glass-button text-white/40 hover:text-white"
          >
            <RotateCcw size={24} />
          </button>
          
          <button 
            onClick={toggleTimer}
            className={cn(
              "p-8 rounded-full shadow-2xl transition-all duration-500 scale-110",
              isActive 
                ? "bg-white/10 text-white border border-white/20 animate-pulse" 
                : "bg-accent-blue text-white shadow-accent-blue/50"
            )}
          >
            {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
          </button>

          <button 
            onClick={() => {
              setMode(mode === 'focus' ? 'break' : 'focus');
              resetTimer();
            }}
            className="p-4 rounded-full glass-button text-white/40 hover:text-white"
          >
            {mode === 'focus' ? <Wind size={24} /> : <Zap size={24} />}
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          <GlassCard className="flex flex-col items-center p-4">
            <span className="text-white/30 text-[10px] uppercase tracking-widest mb-1">Focus Score</span>
            <span className="text-xl font-bold">98.4%</span>
          </GlassCard>
          <GlassCard className="flex flex-col items-center p-4">
            <span className="text-white/30 text-[10px] uppercase tracking-widest mb-1">Today's Sessions</span>
            <span className="text-xl font-bold">12 / 16</span>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};
