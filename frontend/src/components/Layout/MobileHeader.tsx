import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/useAuthStore';
import adityaPic from '../../assets/aditya_pic.jpeg';
import { cn } from '../../utils/cn';

export const MobileHeader = () => {
  const { currentUser } = useAuthStore();

  return (
    <header className="md:hidden sticky top-0 z-[60] flex items-center justify-between px-6 py-4 glass-card bg-black/40 border-b border-white/10 backdrop-blur-xl rounded-none">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-accent-blue/20 border border-accent-blue/30 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-4 h-4 border border-accent-cyan/50 rounded-sm"
          />
        </div>
        <div>
          <h1 className="text-lg font-display font-bold tracking-tight">
            AC <span className="text-accent-cyan">OS</span>
          </h1>
          <p className="text-[8px] font-mono text-white/30 uppercase tracking-[0.2em]">System Unit: Alpha</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-[10px] font-mono text-white/40 uppercase">{currentUser?.name?.split(' ')[0]}</p>
          <p className="text-[8px] text-accent-cyan uppercase tracking-widest">{currentUser?.role}</p>
        </div>
        
        <div className="w-10 h-10 rounded-xl p-[1px] bg-gradient-to-br from-accent-cyan to-accent-purple overflow-hidden">
          <div className="w-full h-full bg-background-dark rounded-[9px] flex items-center justify-center overflow-hidden">
            {currentUser?.avatarUrl === 'aditya' ? (
              <img src={adityaPic} alt="User" className="w-full h-full object-cover" />
            ) : (
              <div className={cn(
                "w-full h-full bg-gradient-to-br",
                currentUser?.avatarUrl === 'neural' ? "from-accent-blue to-accent-cyan" : 
                currentUser?.avatarUrl === 'void' ? "from-accent-purple to-accent-pink" : 
                "from-success to-accent-cyan"
              )} />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
