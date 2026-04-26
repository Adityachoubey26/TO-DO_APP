import { motion } from 'framer-motion';
import { 
  GitBranch, 
  Flag, 
  Layers, 
  Clock, 
  ChevronRight,
  Database,
  Cpu,
  Monitor
} from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { NeuralDrone } from '../../components/Visuals/Mascots';
import { cn } from '../../utils/cn';

// ... roadmap data preserves ...
const roadmapData = [
  { 
    phase: 'ALPHA_01', 
    title: 'Neural Core Deployment', 
    status: 'complete',
    items: ['Kernel Sync', 'Holographic Base', 'Identity Verification'],
    icon: Cpu,
    color: 'accent-blue'
  },
  { 
    phase: 'BETA_02', 
    title: 'Cognitive Mesh Expansion', 
    status: 'active',
    items: ['Deep Work Buffers', 'Temporal Labs', 'Neural Encryption'],
    icon: Database,
    color: 'accent-cyan'
  },
  { 
    phase: 'GAMBIT_03', 
    title: 'System Optimization', 
    status: 'pending',
    items: ['AI Logic Upgrade', 'Multi-Node Sync', 'Vault Crystallization'],
    icon: Monitor,
    color: 'accent-purple'
  }
];

export const TimelineLab = () => {
  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-[1600px] mx-auto min-h-screen">
      <header className="mb-8 md:mb-16 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 text-accent-cyan font-mono text-[8px] md:text-[10px] tracking-[0.3em] md:tracking-[0.5em] uppercase mb-4">
             <GitBranch size={12} className="animate-pulse" />
             Strategic Architecture Stream
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tighter neon-text uppercase mb-2">TIMELINE LAB</h1>
          <p className="text-white/40 uppercase tracking-[0.3em] md:tracking-[0.5em] font-mono text-[8px] md:text-[10px]">Sequential Logic & Project Evolution Roadmap</p>
        </div>
        <div className="hidden md:block opacity-60">
           <NeuralDrone size={1.2} />
        </div>
      </header>

      <div className="relative space-y-12 md:space-y-16">
         {/* Vertical Connection Line */}
         <div className="absolute left-[27px] md:left-[39px] top-4 bottom-4 w-[1px] bg-gradient-to-b from-accent-blue via-accent-cyan to-transparent opacity-20" />

         {roadmapData.map((stage, i) => (
            <div key={stage.phase} className="relative flex flex-col md:flex-row gap-6 md:gap-12 group pl-14 md:pl-0">
               {/* Orbital Node */}
               <div className="absolute md:relative left-0 md:left-auto top-0 md:mt-2">
                  <div className={cn(
                    "w-14 h-14 md:w-20 md:h-20 rounded-2xl flex items-center justify-center transition-all duration-500 relative z-10",
                    stage.status === 'complete' ? "bg-accent-blue text-white shadow-[0_0_20px_#4F7CFF]" :
                    stage.status === 'active' ? "bg-accent-cyan text-white shadow-[0_0_20px_#22E7FF] animate-pulse" :
                    "bg-white/5 text-white/20 border border-white/10"
                  )}>
                     <stage.icon size={32} />
                  </div>
                  {/* Floating particles for active stage */}
                  {stage.status === 'active' && [...Array(4)].map((_, j) => (
                    <motion.div
                      key={j}
                      animate={{ 
                        y: [-20, -40], 
                        x: [0, (j % 2 === 0 ? 20 : -20)], 
                        opacity: [0, 1, 0] 
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: j * 0.5 }}
                      className="absolute top-1/2 left-1/2 w-1 h-1 bg-accent-cyan rounded-full"
                    />
                  ))}
               </div>

               <div className="flex-1 space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                     <div className="space-y-1">
                        <span className={cn(
                          "text-[10px] font-mono uppercase tracking-[0.4em] font-bold",
                          stage.status === 'complete' ? "text-accent-blue" : 
                          stage.status === 'active' ? "text-accent-cyan" : "text-white/20"
                        )}>{stage.phase}</span>
                        <h3 className="text-3xl font-display font-bold uppercase tracking-tight">{stage.title}</h3>
                     </div>
                     <div className="flex gap-4">
                        <div className="glass-card px-4 py-2 flex items-center gap-2 bg-black/40 border-white/5">
                           <Clock size={14} className="text-white/20" />
                           <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Est: 14 Cycles</span>
                        </div>
                        <div className={cn(
                           "glass-card px-4 py-2 flex items-center gap-2 border-white/5 uppercase font-mono text-[10px] tracking-widest",
                           stage.status === 'complete' ? "text-success bg-success/10" : "text-white/20"
                        )}>
                           <Flag size={14} /> {stage.status}
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                     {stage.items.map((item, j) => (
                        <GlassCard key={j} className="p-6 bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10 group cursor-pointer transition-all">
                           <div className="flex flex-col h-full justify-between gap-6">
                              <div className="flex items-center justify-between">
                                 <Layers size={18} className="text-white/20 group-hover:text-accent-cyan transition-colors" />
                                 <ChevronRight size={16} className="text-white/10 group-hover:text-white" />
                              </div>
                              <div className="space-y-1">
                                 <p className="text-[10px] font-mono text-white/20 uppercase">Module_0{j+1}</p>
                                 <p className="font-bold text-sm uppercase tracking-tight">{item}</p>
                              </div>
                           </div>
                        </GlassCard>
                     ))}
                  </div>

                  {/* Future Milestone Link */}
                  {i < roadmapData.length - 1 && (
                     <div className="pt-4 flex items-center gap-4">
                        <div className="flex -space-x-1">
                           {[1, 2, 3].map(k => <div key={k} className="w-6 h-6 rounded-full border border-background bg-white/5" />)}
                        </div>
                        <span className="text-[10px] font-mono text-white/10 uppercase tracking-[0.2em]">Synchronization Linked to Next Sequence</span>
                     </div>
                  )}
               </div>
            </div>
         ))}

         {/* Strategic Action Panel */}
         <GlassCard className="mt-20 p-12 bg-gradient-to-br from-accent-purple/10 via-transparent to-accent-cyan/10 border-white/5 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-mesh opacity-5 group-hover:opacity-10 transition-opacity" />
            <p className="text-accent-purple font-mono text-[10px] tracking-[0.5em] mb-6 uppercase">Architectural Expansion Protocol</p>
            <h2 className="text-4xl font-display font-bold mb-8 uppercase tracking-tighter">Define Next Evolutionary Stage</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
               <button className="glass-button px-10 py-4 bg-accent-purple text-white shadow-[0_0_20px_#8B5CFF88] text-[10px] font-mono uppercase tracking-[0.3em]">Configure Phase_04</button>
               <button className="glass-button px-10 py-4 text-white/40 hover:text-white text-[10px] font-mono uppercase tracking-[0.3em]">Request AI Schema</button>
            </div>
         </GlassCard>
      </div>
    </div>
  );
};
