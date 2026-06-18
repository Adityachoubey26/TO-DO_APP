import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, MeshWobbleMaterial, Icosahedron, Torus, Sphere, Stars } from '@react-three/drei';
import { GlassCard } from '../../components/GlassCard';
import { ProductivityBot } from '../../components/Visuals/Mascots';
import { 
  Plus, 
  Activity, 
  Zap, 
  Clock, 
  TrendingUp,
  ChevronRight,
  Sparkles,
  Command
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { Avatar } from '../../components/Avatar';
import { cn } from '../../utils/cn';

const Centerpiece = () => {
  return (
    <div className="w-full h-[350px] md:h-[450px] relative">
      <Canvas camera={{ position: [0, 0, 8] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#4F7CFF" />
        <spotLight position={[-10, -10, -10]} intensity={1} color="#FF4FD8" />
        
        <Stars radius={10} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
        
        <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
          {/* Core Orb */}
          <Icosahedron args={[1.5, 2]}>
            <MeshWobbleMaterial
              color="#22E7FF"
              factor={0.4}
              speed={2}
              roughness={0.1}
              metalness={0.8}
              transparent
              opacity={0.6}
              emissive="#4F7CFF"
              emissiveIntensity={0.2}
            />
          </Icosahedron>
          
          {/* Inner Ring */}
          <group rotation={[Math.PI / 3, 0, 0]}>
            <Torus args={[2.5, 0.02, 16, 100]}>
              <meshBasicMaterial color="#FF4FD8" transparent opacity={0.3} />
            </Torus>
            {/* Satellite 1 */}
            <Float speed={4} rotationIntensity={2}>
              <Sphere args={[0.1, 16, 16]} position={[2.5, 0, 0]}>
                <meshStandardMaterial color="#FF4FD8" emissive="#FF4FD8" emissiveIntensity={2} />
              </Sphere>
            </Float>
          </group>

          {/* Outer Ring */}
          <group rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
            <Torus args={[3.5, 0.05, 16, 100]}>
              <meshBasicMaterial color="#4F7CFF" transparent opacity={0.2} />
            </Torus>
            {/* Satellite 2 */}
            <Float speed={3} rotationIntensity={4}>
              <Sphere args={[0.2, 16, 16]} position={[0, 3.5, 0]}>
                <meshStandardMaterial color="#22E7FF" emissive="#22E7FF" emissiveIntensity={1.5} />
              </Sphere>
            </Float>
          </group>
        </Float>
      </Canvas>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none p-4">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="text-center bg-black/20 backdrop-blur-sm p-8 rounded-[40px] border border-white/5"
        >
          <p className="text-accent-cyan font-mono text-[8px] md:text-[10px] tracking-[0.3em] md:tracking-[0.5em] mb-4">ENGINEERED BY ADITYA CHOUBEY</p>
          <h1 className="text-5xl md:text-6xl font-display font-extrabold text-white mb-2 tracking-tighter drop-shadow-[0_0_30px_rgba(34,231,255,0.3)]">
            AC <span className="text-accent-cyan">OS</span>
          </h1>
          <div className="flex items-center gap-2 md:gap-4 justify-center">
            <span className="w-8 md:w-12 h-[1px] bg-white/20" />
            <span className="text-white/40 uppercase tracking-[0.2em] md:tracking-[0.3em] font-mono text-[8px] md:text-[10px]">UNIT ALPHA_01 ACTIVE</span>
            <span className="w-8 md:w-12 h-[1px] bg-white/20" />
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-6 right-6 hidden md:block">
         <ProductivityBot size={0.6} state="happy" />
      </div>
    </div>
  );
};

export const Dashboard = () => {
  const { userStats, tasks, openQuickEntry } = useAppStore();
  const { currentUser } = useAuthStore();
  const activeTasks = tasks.filter(t => t.status !== 'completed').slice(0, 3);

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-[1600px] mx-auto space-y-6 md:space-y-12">
      <header className="hidden md:flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
         <div className="space-y-1">
            <h2 className="text-4xl font-display font-bold tracking-tight neon-text">COMMAND CENTER</h2>
            <p className="text-white/30 font-mono text-xs tracking-widest">SYSTEM STATUS: OPTIMAL | <span className="text-accent-cyan">NEURAL_SYNC: {currentUser?.name?.split(' ')[0]?.toUpperCase() || 'USER'}</span></p>
         </div>

         <div className="flex items-center gap-4 md:gap-6">
            <div className="text-right">
               <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">{currentUser?.name || 'Aditya Choubey'}</p>
               <p className="text-accent-cyan text-xs md:text-sm font-display font-medium uppercase">{currentUser?.role || 'Core Architect'}</p>
            </div>
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl p-[1px] bg-gradient-to-br from-accent-cyan to-accent-purple overflow-hidden shadow-lg shadow-accent-cyan/10 shrink-0">
               <Avatar id={currentUser?.avatarUrl} />
            </div>
         </div>
      </header>

      {/* Mobile Top Stats Bar */}
      <div className="md:hidden flex items-center justify-between mb-2">
        <h2 className="text-2xl font-display font-bold neon-text">COMMAND</h2>
        <div className="px-3 py-1 bg-accent-blue/10 border border-accent-blue/20 rounded-full">
           <p className="text-[10px] font-mono text-accent-blue uppercase tracking-widest">Active Sync</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
        <div className="lg:col-span-8">
          <GlassCard className="relative p-0 overflow-hidden group min-h-[300px] md:min-h-[400px]">
            <Centerpiece />
            <div className="absolute top-4 left-4 md:top-6 md:left-6 flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-[8px] md:text-[10px] uppercase font-mono tracking-widest backdrop-blur-md">
              <Sparkles size={12} className="text-accent-cyan" />
              Dynamic Neural Orb
            </div>
          </GlassCard>
        </div>
        
        <div className="lg:col-span-4 space-y-6">
          <GlassCard className="bg-gradient-to-br from-accent-blue/10 to-transparent border-accent-blue/20 p-6 md:p-8">
            <div className="flex items-center justify-between mb-4 md:mb-6">
               <div className="p-3 bg-accent-blue/20 rounded-xl text-accent-blue shadow-[0_0_15px_rgba(79,124,255,0.2)]">
                 <Zap size={20} />
               </div>
               <div className="text-right">
                  <span className="text-[10px] font-mono text-accent-blue block uppercase tracking-tighter">Identity Tier</span>
                  <span className="text-2xl md:text-3xl font-bold font-display leading-none">LEV_{userStats.level}</span>
               </div>
            </div>
            <div className="space-y-3">
               <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest text-white/40">
                  <span>EXP PROGRESS</span>
                  <span>{userStats.xp % 1000}/1000</span>
               </div>
               <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(userStats.xp % 1000) / 10}%` }}
                    className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan shadow-[0_0_15px_rgba(34,231,255,0.5)]"
                  />
               </div>
            </div>
          </GlassCard>

          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="flex flex-col items-center justify-center text-center p-4 md:p-6 border-white/5 group hover:border-success/30 transition-colors">
              <TrendingUp className="text-success mb-2 md:mb-3 group-hover:scale-110 transition-transform" size={28} />
              <div className="text-2xl md:text-3xl font-bold font-display">{userStats.streak}</div>
              <div className="text-[8px] md:text-[10px] text-white/40 uppercase tracking-[0.2em] font-mono">Streak</div>
            </GlassCard>
            <GlassCard className="flex flex-col items-center justify-center text-center p-4 md:p-6 border-white/5 group hover:border-accent-pink/30 transition-colors">
              <Activity className="text-accent-pink mb-2 md:mb-3 group-hover:scale-110 transition-transform" size={28} />
              <div className="text-2xl md:text-3xl font-bold font-display">{userStats.tasksCompleted}</div>
              <div className="text-[8px] md:text-[10px] text-white/40 uppercase tracking-[0.2em] font-mono">Done</div>
            </GlassCard>
          </div>

          <GlassCard className="group cursor-pointer hover:bg-white/10 transition-all border-accent-cyan/10 bg-accent-cyan/5 p-4" onClick={() => openQuickEntry('task')}>
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-cyan/20 flex items-center justify-center text-accent-cyan shadow-[0_0_15px_rgba(34,231,255,0.2)]">
                   <Command size={22} />
                </div>
                <div className="flex-1">
                   <h4 className="text-xs md:text-sm font-bold font-display">QUICK ACTION</h4>
                   <p className="text-[8px] md:text-[10px] text-white/40 uppercase font-mono tracking-widest">Invoke Terminal</p>
                </div>
                <ChevronRight size={18} className="text-white/20 group-hover:text-white transition-all transform group-hover:translate-x-1" />
             </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <GlassCard className="md:col-span-2 bg-gradient-to-br from-white/5 to-accent-purple/5 p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Side: Upcoming Missions */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-base md:text-lg flex items-center gap-2 text-left">
                  <Clock size={18} className="text-accent-purple" />
                  UPCOMING MISSIONS
                </h4>
              </div>
              <div className="space-y-3">
                {activeTasks.length > 0 ? activeTasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl bg-black/20 border border-white/5 group hover:border-white/10 transition-all cursor-pointer">
                    <div className={cn(
                      "w-1 h-5 rounded-full shrink-0",
                      task.priority === 'high' ? "bg-accent-pink shadow-[0_0_10px_#FF4FD8]" : 
                      task.priority === 'medium' ? "bg-accent-purple shadow-[0_0_10px_#8B5CFF]" : 
                      "bg-accent-blue shadow-[0_0_10px_#4F7CFF]"
                    )} />
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-xs font-bold truncate">{task.title}</p>
                      <p className="text-[8px] font-mono text-white/40 uppercase tracking-widest">{task.dueDate || 'No deadline'}</p>
                    </div>
                    <ChevronRight size={14} className="text-white/10 group-hover:text-white transition-all transform group-hover:translate-x-1 shrink-0" />
                  </div>
                )) : (
                  <div className="py-8 text-center text-white/10 font-mono text-[9px] uppercase tracking-widest">No Active Missions</div>
                )}
              </div>
            </div>

            {/* Right Side: Telemetry Activity Feed */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-base md:text-lg flex items-center gap-2 text-left">
                  <Activity size={18} className="text-accent-cyan" />
                  SYSTEM LOG ACTIVITY
                </h4>
              </div>
              <div className="space-y-3 font-mono text-[9px] text-left">
                {[
                  { log: 'Database connection verified.', time: 'Just now', type: 'system' },
                  { log: 'Identified node sync: synced notes list.', time: '12m ago', type: 'user' },
                  { log: 'Deployed task node: MERN Auth Gates.', time: '45m ago', type: 'deploy' },
                  { log: 'System telemetry handshake initialized.', time: '2h ago', type: 'system' }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-start p-2 rounded-lg bg-white/5 border border-white/5 gap-2">
                    <div className="min-w-0">
                      <span className={cn(
                        "font-bold mr-1.5",
                        item.type === 'system' ? 'text-success' :
                        item.type === 'user' ? 'text-accent-cyan' : 'text-accent-purple'
                      )}>[{item.type.toUpperCase()}]</span>
                      <span className="text-white/60">{item.log}</span>
                    </div>
                    <span className="text-white/20 whitespace-nowrap">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-6 md:space-y-8">
           <GlassCard className="bg-gradient-to-br from-white/5 to-accent-cyan/5 p-6">
              <h4 className="font-display font-bold text-lg mb-6 flex items-center gap-3">
                <Plus size={20} className="text-accent-cyan" />
                RAPID CORE
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <button 
                  onClick={() => openQuickEntry('task')}
                  className="glass-button py-4 text-[10px] uppercase tracking-[0.2em] font-mono hover:text-accent-cyan hover:border-accent-cyan/30 flex items-center justify-center gap-2"
                >
                   <Plus size={14} /> NEW MISSION
                </button>
                <button 
                  onClick={() => openQuickEntry('note')}
                  className="glass-button py-4 text-[10px] uppercase tracking-[0.2em] font-mono hover:text-accent-purple hover:border-accent-purple/30 flex items-center justify-center gap-2"
                >
                   <Plus size={14} /> BRAIN DUMP
                </button>
              </div>
           </GlassCard>

           <GlassCard className="flex flex-col justify-center items-center text-center py-8 md:py-10 overflow-hidden relative group">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-accent-cyan/10 blur-3xl rounded-full" />
              <div className="relative w-24 h-24 md:w-32 md:h-32 mb-4 md:mb-6">
                <svg className="w-full h-full transform -rotate-90 filter drop-shadow-[0_0_15px_rgba(34,231,255,0.2)]">
                  <circle cx="50%" cy="50%" r="44%" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/5" />
                  <motion.circle 
                    cx="50%" 
                    cy="50%" 
                    r="44%" 
                    stroke="currentColor" 
                    strokeWidth="6" 
                    fill="transparent" 
                    strokeDasharray="94.2%" 
                    initial={{ strokeDashoffset: "94.2%" }}
                    animate={{ strokeDashoffset: `${94.2 - (94.2 * 0.8)}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-accent-cyan" 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="text-2xl md:text-3xl font-display font-bold">80%</span>
                </div>
              </div>
              <p className="text-sm md:text-base font-bold font-display uppercase tracking-tight">EFFICIENCY</p>
              <p className="text-[8px] md:text-[10px] text-white/40 uppercase font-mono mt-1 tracking-[0.2em]">Daily Performance</p>
           </GlassCard>
        </div>
      </div>
    </div>
  );
};
