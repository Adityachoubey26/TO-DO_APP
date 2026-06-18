
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  Activity, 
  Target, 
  Clock, 
  Brain,
  Zap,
  ChevronUp
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';

const data = [
  { name: 'MON', tasks: 4, focus: 5 },
  { name: 'TUE', tasks: 7, focus: 8 },
  { name: 'WED', tasks: 5, focus: 6 },
  { name: 'THU', tasks: 12, focus: 10 },
  { name: 'FRI', tasks: 8, focus: 7 },
  { name: 'SAT', tasks: 3, focus: 4 },
  { name: 'SUN', tasks: 2, focus: 2 },
];

const categoryData = [
  { name: 'Core Engine', value: 400, color: '#4F7CFF' },
  { name: 'Neural Mesh', value: 300, color: '#22E7FF' },
  { name: 'UI Systems', value: 300, color: '#8B5CFF' },
  { name: 'Backend Ops', value: 200, color: '#FF4FD8' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-black/80 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-2xl">
        <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-2">{label}</p>
        {payload.map((p: any, index: number) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-sm font-bold uppercase">{p.value} UNIT</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const HoloGlobe = () => (
  <div className="absolute right-0 top-0 w-[400px] h-[400px] opacity-30 pointer-events-none -mr-20 -mt-20">
    <Canvas camera={{ position: [0, 0, 4] }}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 2]} color="#22E7FF" />
      <Float speed={2} rotationIntensity={3}>
        <Sphere args={[1.8, 32, 32]}>
          <MeshDistortMaterial
            color="#4F7CFF"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={1}
            wireframe
          />
        </Sphere>
      </Float>
    </Canvas>
  </div>
);

export const AnalyticsEngine = () => {
  const { userStats } = useAppStore();

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-[1600px] mx-auto min-h-screen space-y-8 md:space-y-12 relative">
      <HoloGlobe />
      <header className="mb-8 md:mb-12 relative z-10">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tighter neon-text uppercase mb-2">ANALYTICS ENGINE</h1>
        <p className="text-white/40 uppercase tracking-[0.3em] md:tracking-[0.5em] font-mono text-[8px] md:text-[10px]">High-Resolution Performance Diagnostics & Cognitive Metrics</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {[
          { label: 'EFFICIENCY', value: '94.2%', icon: Activity, color: 'text-accent-cyan', inc: '+2.4%' },
          { label: 'FOCUS_SCORE', value: '8.4', icon: Brain, color: 'text-accent-purple', inc: '+0.8' },
          { label: 'ENERGY_OUTPUT', value: '2.4k', icon: Zap, color: 'text-accent-blue', inc: '+12%' },
          { label: 'QUOTA_INDEX', value: 'T1', icon: Target, color: 'text-accent-pink', inc: 'OPTIMAL' },
        ].map((stat, i) => (
          <GlassCard key={i} className="p-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon size={64} />
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                 <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">{stat.label}</span>
                 <div className="flex items-center gap-1 text-[10px] font-mono text-success">
                    <ChevronUp size={12} />
                    {stat.inc}
                 </div>
              </div>
              <div className={cn("text-4xl font-display font-bold", stat.color)}>{stat.value}</div>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <GlassCard className="lg:col-span-8 p-8 min-h-[450px] flex flex-col">
          <div className="flex items-center justify-between mb-12">
             <div className="space-y-1">
                <h3 className="text-xl font-display font-bold uppercase tracking-tight">System Throughput</h3>
                <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Calculated Missions {userStats.level} vs Deep Work Hours</p>
             </div>
             <div className="flex gap-4">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-accent-blue" />
                   <span className="text-[10px] font-mono uppercase text-white/40">Missions</span>
                </div>
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-accent-cyan" />
                   <span className="text-[10px] font-mono uppercase text-white/40">Focus</span>
                </div>
             </div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F7CFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4F7CFF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorFocus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22E7FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22E7FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                   dataKey="name" 
                   stroke="#ffffff20" 
                   fontSize={10} 
                   tickLine={false} 
                   axisLine={false} 
                   dy={10}
                />
                <YAxis 
                   stroke="#ffffff20" 
                   fontSize={10} 
                   tickLine={false} 
                   axisLine={false} 
                   dx={-10}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                   type="monotone" 
                   dataKey="tasks" 
                   stroke="#4F7CFF" 
                   strokeWidth={3} 
                   fillOpacity={1} 
                   fill="url(#colorTasks)" 
                   animationDuration={2000}
                />
                <Area 
                   type="monotone" 
                   dataKey="focus" 
                   stroke="#22E7FF" 
                   strokeWidth={3} 
                   fillOpacity={1} 
                   fill="url(#colorFocus)" 
                   animationDuration={2500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-4 p-8 flex flex-col items-center">
           <div className="w-full text-left mb-8">
              <h3 className="text-xl font-display font-bold uppercase tracking-tight">Neural Allocation</h3>
              <p className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Missions by Cognitive Domain</p>
           </div>
           <div className="flex-1 w-full h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                   data={categoryData}
                   innerRadius={60}
                   outerRadius={100}
                   paddingAngle={10}
                   dataKey="value"
                   animationDuration={2000}
                   stroke="none"
                 >
                   {categoryData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={entry.color} />
                   ))}
                 </Pie>
                 <Tooltip content={<CustomTooltip />} />
               </PieChart>
             </ResponsiveContainer>
           </div>
           <div className="w-full grid grid-cols-2 gap-4 mt-8">
              {categoryData.map((cat, i) => (
                <div key={i} className="flex flex-col gap-1">
                   <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-[10px] font-mono text-white/60 uppercase">{cat.name}</span>
                   </div>
                   <div className="text-sm font-bold ml-3.5">{Math.round(cat.value/1200*100)}%</div>
                </div>
              ))}
           </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <GlassCard className="p-8">
            <h4 className="font-display font-bold text-lg mb-8 uppercase flex items-center gap-3">
               <Clock className="text-accent-blue" size={20} />
               Active Focus Cycle
            </h4>
            <div className="space-y-6">
               {[1, 2, 3].map(i => (
                 <div key={i} className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div className="text-2xl font-bold font-display text-white/20">0{i}</div>
                    <div className="flex-1">
                       <p className="font-bold text-sm tracking-tight uppercase">Neural Mesh Refactor #{i}</p>
                       <p className="text-[10px] font-mono text-white/20 mt-1 uppercase">2026.04.25 | {i*2}h Duration</p>
                    </div>
                    <div className="text-accent-cyan font-mono text-xs">88.4% Efficiency</div>
                 </div>
               ))}
            </div>
         </GlassCard>
         <GlassCard className="p-8 flex flex-col justify-center items-center text-center bg-accent-blue/10 border-accent-blue/20">
            <p className="text-[10px] font-mono text-accent-blue uppercase tracking-[0.5em] mb-6">Calculated Optimization</p>
            <h3 className="text-4xl font-display font-bold mb-4 uppercase tracking-tighter max-w-sm">Elevate Cognitive Load by 12%</h3>
            <p className="text-white/40 font-mono text-xs max-w-md uppercase leading-relaxed mb-8">System analysis suggests higher throughput potential during 0900-1100. Restructuring Missions recommended.</p>
            <button className="glass-button px-8 py-4 text-[10px] font-mono uppercase tracking-[0.2em] bg-accent-blue text-white shadow-[0_0_20px_rgba(79,124,255,0.4)]">Deploy Optimization Strategy</button>
         </GlassCard>
      </div>
    </div>
  );
};
