import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, MeshWobbleMaterial, Octahedron, PresentationControls } from '@react-three/drei';
import { 
  Trophy, 
  Zap, 
  Target, 
  ShieldCheck, 
  Crown,
  Lock,
  Sparkles,
  Hexagon
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';

const TrophyModel = ({ color = "#4F7CFF", isUnlocked = false }: { color?: string, isUnlocked?: boolean }) => {
  return (
    <PresentationControls 
       global 
       snap 
       speed={1.5} 
       zoom={1} 
       polar={[-0.2, Math.PI / 4]} 
       azimuth={[-Math.PI / 4, Math.PI / 4]}
    >
      <Float speed={isUnlocked ? 3 : 1} rotationIntensity={isUnlocked ? 2 : 0.5} floatIntensity={isUnlocked ? 2 : 0.5}>
        {/* Outer Wireframe / Energy Cage */}
        <Octahedron args={[2.2, 0]}>
          <MeshWobbleMaterial
            color={color}
            factor={0.2}
            speed={2}
            roughness={0}
            metalness={1}
            transparent
            opacity={isUnlocked ? 0.3 : 0.1}
            wireframe
          />
        </Octahedron>
        
        {/* Core Crystal */}
        <Octahedron args={[1.4, 0]}>
          <MeshWobbleMaterial
            color={color}
            factor={isUnlocked ? 0.4 : 0.1}
            speed={isUnlocked ? 2 : 0.5}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.8}
            emissive={color}
            emissiveIntensity={isUnlocked ? 0.6 : 0.1}
          />
        </Octahedron>

        {/* Inner Power Core */}
        {isUnlocked && (
          <Octahedron args={[0.5, 0]}>
            <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={2} />
          </Octahedron>
        )}
      </Float>
    </PresentationControls>
  );
};

export const AchievementVault = () => {
  const { achievements, userStats } = useAppStore();
  const [selectedAchievementId, setSelectedAchievementId] = useState<string | null>(achievements[0]?.id || null);

  const selectedAchievement = achievements.find(a => a.id === selectedAchievementId);

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-[1600px] mx-auto h-[100dvh] md:h-screen flex flex-col relative overflow-hidden">
      {/* Background Particles Decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-blue/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-pink/5 blur-[100px] rounded-full -z-10" />

      <header className="mb-6 md:mb-8 space-y-2 shrink-0">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="flex items-center gap-3 text-accent-cyan font-mono text-[8px] md:text-[10px] tracking-[0.3em] md:tracking-[0.5em] uppercase mb-2 md:mb-4"
        >
          <Hexagon size={12} className="animate-spin-slow" />
          Neural Recognition Protocol
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tighter neon-text uppercase leading-none">ACHIEVEMENT VAULT</h1>
        <p className="text-white/40 uppercase tracking-[0.3em] md:tracking-[0.4em] font-mono text-[8px] md:text-[10px]">Strategic Milestones & Capability Recognition</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 flex-1 min-h-0">
        {/* Left: 3D Visualization */}
        <div className="lg:col-span-7 flex flex-col gap-6 h-full min-h-0">
           <GlassCard className="flex-1 relative p-0 overflow-hidden bg-black/40 border-accent-blue/20 rounded-3xl min-h-[350px]">
              <Canvas camera={{ position: [0, 0, 8] }} style={{ position: 'absolute', inset: 0 }}>
                 <ambientLight intensity={1} />
                 <pointLight position={[10, 10, 10]} intensity={3} color="#4F7CFF" />
                 <pointLight position={[-10, -10, -10]} intensity={2} color="#FF4FD8" />
                 <TrophyModel color={selectedAchievement?.unlocked ? "#22E7FF" : "#8B5CFF"} isUnlocked={selectedAchievement?.unlocked} />
              </Canvas>
              
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none">
                 <AnimatePresence mode="wait">
                    <motion.div
                       key={selectedAchievementId}
                       initial={{ opacity: 0, y: 20 }}
                       animate={{ opacity: 1, y: 0 }}
                       exit={{ opacity: 0, y: -20 }}
                       className="text-center space-y-4"
                    >
                       <div className="flex items-center justify-center gap-4 mb-4">
                          <span className="w-8 md:w-12 h-[1px] bg-white/20" />
                          <div className={cn(
                            "px-4 py-1 rounded-full border text-[8px] md:text-[10px] uppercase font-mono tracking-widest bg-black/50 backdrop-blur-md",
                            selectedAchievement?.unlocked ? "border-accent-cyan text-accent-cyan" : "border-accent-purple/50 text-accent-purple shadow-[0_0_15px_rgba(139,92,255,0.2)]"
                          )}>
                             {selectedAchievement?.unlocked ? "CRYSTALLIZED_CORE" : "LOCKED_ARTIFACT"}
                          </div>
                          <span className="w-8 md:w-12 h-[1px] bg-white/20" />
                       </div>
                       <h2 className="text-3xl md:text-4xl font-display font-bold text-white uppercase tracking-tight">{selectedAchievement?.title}</h2>
                       <p className="text-white/40 font-mono text-xs md:text-sm uppercase max-w-lg mx-auto">{selectedAchievement?.description}</p>
                    </motion.div>
                 </AnimatePresence>
              </div>

              {/* Holographic Overlays */}
              <div className="absolute top-6 left-6 flex flex-col gap-2 pointer-events-none">
                 <div className="glass-card px-4 py-2 flex items-center gap-3 bg-accent-blue/10 border-accent-blue/20 backdrop-blur-md">
                    <div className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
                    <span className="text-[8px] md:text-[10px] font-mono tracking-widest uppercase">VAULT_ENCRYPTION: SECURE</span>
                 </div>
              </div>
           </GlassCard>

           <div className="grid grid-cols-3 gap-4 md:gap-6 shrink-0">
              <GlassCard className="bg-accent-cyan/5 border-accent-cyan/10 flex flex-col items-center py-4 md:py-6">
                 <Zap className="text-accent-cyan mb-2" size={20} />
                 <span className="text-xl md:text-2xl font-bold font-display">{userStats.xp}</span>
                 <span className="text-[8px] md:text-[10px] font-mono text-white/20 uppercase tracking-widest text-center">Total XP</span>
              </GlassCard>
              <GlassCard className="bg-accent-purple/5 border-accent-purple/10 flex flex-col items-center py-4 md:py-6">
                 <Target className="text-accent-purple mb-2" size={20} />
                 <span className="text-xl md:text-2xl font-bold font-display">{achievements.filter(a => a.unlocked).length}/{achievements.length}</span>
                 <span className="text-[8px] md:text-[10px] font-mono text-white/20 uppercase tracking-widest text-center">Rewards</span>
              </GlassCard>
              <GlassCard className="bg-accent-pink/5 border-accent-pink/10 flex flex-col items-center py-4 md:py-6">
                 <Crown className="text-accent-pink mb-2" size={20} />
                 <span className="text-xl md:text-2xl font-bold font-display">T1</span>
                 <span className="text-[8px] md:text-[10px] font-mono text-white/20 uppercase tracking-widest text-center">Grandmaster</span>
              </GlassCard>
           </div>
        </div>

        {/* Right: Achievements Grid & Progression Lane */}
        <div className="lg:col-span-5 flex flex-col gap-6 h-full min-h-0">
           
           {/* Scrollable Achievements List */}
           <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-4 pb-4">
              <div className="flex items-center justify-between mb-4 sticky top-0 bg-background/90 backdrop-blur-md py-2 z-10">
                 <span className="text-[10px] font-mono text-white/20 uppercase font-bold tracking-[0.3em]">Crystallization Logs</span>
                 <Sparkles className="text-accent-cyan" size={16} />
              </div>

              <div className="grid grid-cols-1 gap-3">
                 {achievements.map((achievement) => (
                   <motion.div
                     key={achievement.id}
                     onClick={() => setSelectedAchievementId(achievement.id)}
                     whileHover={{ scale: 1.02 }}
                     className="cursor-pointer"
                   >
                     <GlassCard className={cn(
                       "p-4 transition-all duration-300",
                       selectedAchievementId === achievement.id ? "bg-white/10 border-accent-cyan/40" : "hover:bg-white/5 border-white/5",
                       !achievement.unlocked && "opacity-60 hover:opacity-100"
                     )}>
                       <div className="flex items-center gap-4">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center bg-black/40 border transition-all shrink-0",
                            achievement.unlocked ? "border-accent-cyan text-accent-cyan shadow-[0_0_15px_rgba(34,231,255,0.2)]" : "border-accent-purple/20 text-accent-purple/40"
                          )}>
                             {achievement.unlocked ? <ShieldCheck size={20} /> : <Lock size={16} />}
                          </div>
                          <div className="flex-1 min-w-0">
                             <h4 className={cn("text-base font-display font-bold uppercase tracking-tight truncate", achievement.unlocked ? "text-white" : "text-white/60")}>{achievement.title}</h4>
                             <div className="mt-1.5 flex items-center gap-3">
                                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                                   <motion.div 
                                     initial={{ width: 0 }}
                                     animate={{ width: `${achievement.progress}%` }}
                                     className={cn("h-full", achievement.unlocked ? "bg-accent-cyan" : "bg-accent-purple/40")} 
                                   />
                                </div>
                                <span className="text-[8px] font-mono text-white/40 uppercase tracking-tighter shrink-0">{achievement.progress}%</span>
                             </div>
                          </div>
                          {achievement.unlocked && (
                            <div className="animate-pulse shrink-0">
                              <Trophy size={16} className="text-accent-cyan" />
                            </div>
                          )}
                       </div>
                     </GlassCard>
                   </motion.div>
                 ))}
              </div>
           </div>

           {/* Progression / Unlocks Lane */}
           <GlassCard className="p-4 bg-accent-purple/5 border-accent-purple/10 shrink-0 mb-4 lg:mb-0">
              <h5 className="text-[10px] font-mono uppercase tracking-[0.2em] text-accent-purple font-bold mb-3 flex items-center gap-2">
                 <Target size={14} /> Upcoming Milestone
              </h5>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-black/40 rounded-full border border-accent-purple/20 flex items-center justify-center">
                   <Crown size={20} className="text-accent-purple/40" />
                 </div>
                 <div className="flex-1">
                    <p className="text-sm font-bold uppercase tracking-tight text-white mb-1">Architect of Order</p>
                    <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
                       <div className="h-full bg-accent-purple w-3/4 shadow-[0_0_10px_rgba(139,92,255,0.6)]" />
                    </div>
                    <p className="text-[8px] font-mono uppercase text-white/40 tracking-widest mt-1.5">75% Complete • Drops in 240 EXP</p>
                 </div>
              </div>
           </GlassCard>
        </div>
      </div>
    </div>
  );
};
