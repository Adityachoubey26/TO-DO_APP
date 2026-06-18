import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Map, 
  Target, 
  Code, 
  Cpu, 
  Calendar, 
  Briefcase, 
  Award,
  CircleDot,
  Activity
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { GlassCard } from '../../components/GlassCard';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import userAvatar from '../../assets/aditya_pic.jpeg';
import { cn } from '../../utils/cn';
import { NeuralDrone } from '../../components/Visuals/Mascots';

const skillsData = [
  { subject: 'React', A: 95, fullMark: 100 },
  { subject: 'DSA', A: 85, fullMark: 100 },
  { subject: 'Java', A: 90, fullMark: 100 },
  { subject: 'Node.js', A: 80, fullMark: 100 },
  { subject: 'UI/UX', A: 88, fullMark: 100 },
  { subject: 'System Design', A: 75, fullMark: 100 },
];

const roadmapNodes = [
  { title: 'Core Foundations', desc: 'Mastered Java & DSA basics.', status: 'completed' },
  { title: 'Frontend Architecture', desc: 'React, Vite, Framer Motion.', status: 'completed' },
  { title: 'Full Stack Integration', desc: 'Node.js, Databases, Auth.', status: 'active' },
  { title: 'Placement / Internship', desc: 'Top-tier tech role securement.', status: 'pending' },
];

export const IdentityProfile = () => {
  const { userStats, achievements } = useAppStore();
  const { currentUser } = useAuthStore();

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-[1600px] mx-auto min-h-screen space-y-8 md:space-y-12 overflow-x-hidden">
      
      {/* Boot Sequence Animation Overlay (Initial Load) */}
      <motion.div 
        initial={{ opacity: 1 }}
        animate={{ opacity: 0, pointerEvents: 'none' }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeInOut" }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background pointer-events-none"
      >
         <div className="w-16 h-16 border-2 border-accent-cyan border-t-transparent rounded-full animate-spin mb-4" />
         <p className="text-accent-cyan font-mono text-[10px] tracking-[0.5em] uppercase animate-pulse">Syncing Cognitive Identity...</p>
      </motion.div>

      {/* Hero Section */}
      <GlassCard className="relative overflow-visible border-accent-cyan/20 p-0 group min-h-[300px] md:min-h-[400px] flex flex-col md:flex-row items-center justify-center md:justify-start gap-8 md:gap-12 pl-0 md:pl-16">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-transparent to-accent-purple/10 mix-blend-overlay overflow-hidden rounded-3xl" />
        
        <div className="relative pt-8 md:pt-0">
           {/* Animated Holographic Rings */}
           <motion.div 
             animate={{ rotate: 360 }} 
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute -inset-8 md:-inset-12 border border-accent-cyan/20 rounded-full border-dashed" 
           />
           <motion.div 
             animate={{ rotate: -360 }} 
             transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
             className="absolute -inset-4 md:-inset-6 border border-accent-blue/30 rounded-full border-solid" 
           />
           
           <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-background-dark relative z-10 shadow-[0_0_40px_rgba(34,231,255,0.4)] bg-black">
              {currentUser?.avatarUrl === 'aditya' ? (
                <img src={userAvatar} alt={currentUser?.name} className="w-full h-full object-cover" />
              ) : currentUser?.avatarUrl === 'neural' ? (
                <div className="w-full h-full bg-gradient-to-br from-accent-blue to-accent-cyan" />
              ) : currentUser?.avatarUrl === 'void' ? (
                <div className="w-full h-full bg-gradient-to-br from-accent-purple to-accent-pink" />
              ) : currentUser?.avatarUrl === 'hacker' ? (
                <div className="w-full h-full bg-gradient-to-br from-success to-accent-cyan" />
              ) : (
                <img src={userAvatar} alt="Aditya" className="w-full h-full object-cover" />
              )}
           </div>
           
           {/* Identity Companion Mascot */}
           <div className="absolute -top-10 -right-10 z-20">
             <NeuralDrone size={0.6} className="drop-shadow-[0_0_20px_#22E7FF]" />
           </div>
           
           {/* Online Indicator */}
           <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 w-6 h-6 rounded-full bg-success border-4 border-background-dark z-20 shadow-[0_0_15px_#00E59B]">
              <div className="w-full h-full bg-success rounded-full animate-ping opacity-50" />
           </div>
        </div>

        <div className="relative z-10 text-center md:text-left pb-8 md:pb-0 px-4">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
           >
             <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <ShieldCheck size={18} className="text-accent-cyan" />
                <span className="text-accent-cyan font-mono text-[10px] md:text-xs tracking-[0.4em] uppercase">Identity Verified</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tighter text-white mb-2 drop-shadow-lg">{currentUser?.name || 'Unknown User'}</h1>
             <p className="text-white/60 font-mono text-xs md:text-sm uppercase tracking-widest mb-6">{currentUser?.role || 'Builder'} • Focused on {currentUser?.goals?.[0] || 'Learning'}</p>
             
             <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                {currentUser?.goals?.map(goal => (
                  <span key={goal} className="px-3 py-1 bg-white/5 border border-white/10 flex items-center gap-2 rounded-full text-[10px] md:text-xs font-mono uppercase text-white/50">
                    <Code size={12} /> {goal}
                  </span>
                ))}
             </div>
           </motion.div>
        </div>
      </GlassCard>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        
        {/* Left Column: Stats & Radar */}
        <div className="lg:col-span-8 flex flex-col gap-6 md:gap-8">
           
           {/* Command Stats */}
           <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {[
                 { label: 'DSA Progress', val: 'Level 4', desc: 'Graphs & DP', icon: Activity, color: 'text-accent-pink' },
                 { label: 'Java Mastery', val: '80%', desc: 'OOPs + Core', icon: Cpu, color: 'text-accent-cyan' },
                 { label: 'Placement Ready', val: 'Q3', desc: 'Target Phase', icon: Briefcase, color: 'text-accent-purple' },
                 { label: 'Hackathons', val: '3+', desc: 'Competed', icon: Target, color: 'text-accent-blue' },
                 { label: 'Current Streak', val: userStats.streak, desc: 'Days Active', icon: Calendar, color: 'text-success' },
                 { label: 'Weekly Focus', val: '42h', desc: 'Deep Work', icon: CircleDot, color: 'text-white' },
              ].map((stat, i) => (
                 <GlassCard key={i} className="p-4 md:p-6 flex flex-col items-center text-center group">
                    <stat.icon size={24} className={cn("mb-2 md:mb-3 transition-transform group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_currentColor]", stat.color)} />
                    <span className="text-lg md:text-2xl font-bold font-display">{stat.val}</span>
                    <span className="text-[10px] md:text-xs font-mono text-white/40 uppercase tracking-wider">{stat.label}</span>
                    <span className="text-[8px] md:text-[10px] font-mono text-white/20 mt-1 uppercase">{stat.desc}</span>
                 </GlassCard>
              ))}
           </div>

           {/* Skills Matrix (Neural Radar) */}
           <GlassCard className="p-6 h-[400px] flex flex-col items-center">
              <h3 className="w-full text-left font-display font-bold text-xl uppercase tracking-tighter flex items-center gap-2 mb-4">
                 <Cpu size={18} className="text-accent-purple" /> Cognitive Skills Matrix
              </h3>
              <div className="flex-1 w-full flex items-center justify-center -mt-8">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="65%" data={skillsData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 12, fontFamily: 'monospace' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }} 
                      itemStyle={{ color: '#22E7FF', fontFamily: 'monospace' }}
                    />
                    <Radar
                      name="Proficiency"
                      dataKey="A"
                      stroke="var(--color-accent-cyan)"
                      fill="var(--color-accent-cyan)"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
           </GlassCard>

        </div>

        {/* Right Column: Roadmap & Badges */}
        <div className="lg:col-span-4 flex flex-col gap-6 md:gap-8">
           
           {/* Personal Roadmap */}
           <GlassCard className="p-6">
             <h3 className="font-display font-bold text-xl uppercase tracking-tighter flex items-center gap-2 mb-8">
               <Map size={18} className="text-accent-blue" /> Personal Roadmap
             </h3>
             <div className="space-y-6 relative ml-2">
                <div className="absolute left-[7px] top-2 bottom-6 w-[2px] bg-gradient-to-b from-accent-cyan via-accent-purple to-white/5" />
                
                {roadmapNodes.map((node, i) => (
                  <div key={i} className="relative pl-8">
                     <div className={cn(
                        "absolute left-0 w-4 h-4 rounded-full border-4 border-background flex items-center justify-center",
                        node.status === 'completed' ? "bg-accent-blue" :
                        node.status === 'active' ? "bg-accent-cyan animate-pulse shadow-[0_0_15px_#22E7FF]" : "bg-white/10"
                     )} />
                     <h4 className={cn("text-sm font-bold uppercase tracking-tight", node.status === 'active' ? "text-accent-cyan" : "text-white")}>{node.title}</h4>
                     <p className="text-[10px] font-mono text-white/40 mt-1">{node.desc}</p>
                  </div>
                ))}
             </div>
           </GlassCard>

           {/* Quick Achievements Summary */}
           <GlassCard className="p-6">
             <h3 className="font-display font-bold text-xl uppercase tracking-tighter flex items-center gap-2 mb-6">
               <Award size={18} className="text-accent-pink" /> Trophy Highlights
             </h3>
             <div className="grid grid-cols-2 gap-3">
                {achievements.filter(a => a.unlocked).slice(0, 4).map(a => (
                  <div key={a.id} className="p-3 bg-white/5 border border-white/5 rounded-xl flex items-center gap-3">
                     <Award size={16} className="text-accent-pink shrink-0" />
                     <span className="text-[10px] font-mono uppercase tracking-widest truncate">{a.title}</span>
                  </div>
                ))}
                <div className="p-3 bg-white/5 border border-white/5 border-dashed rounded-xl flex items-center justify-center gap-2 text-[10px] font-mono text-white/40 hover:text-white cursor-pointer transition-colors col-span-2 uppercase">
                   View Full Vault
                </div>
             </div>
           </GlassCard>

        </div>
      </div>

      <footer className="text-center pt-8 border-t border-white/5">
        <p className="font-mono text-[10px] text-white/20 uppercase tracking-[0.5em]">Built & Engineered by Aditya Choubey</p>
      </footer>
    </div>
  );
};
