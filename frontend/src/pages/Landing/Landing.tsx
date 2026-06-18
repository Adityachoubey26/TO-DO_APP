import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Target, 
  CalendarDays, 
  ArrowRight, 
  FileText, 
  ShieldCheck, 
  Sparkles,
  Users,
  MessageSquare
} from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { useAuthStore } from '../../store/useAuthStore';
import { cn } from '../../utils/cn';

export const LandingPage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuthStore();

  const handleStart = () => {
    if (currentUser) {
      navigate('/dashboard');
    } else {
      navigate('/auth');
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col font-sans select-none">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div 
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[80vw] h-[80vw] bg-accent-blue/10 rounded-full blur-[140px]" 
        />
        <motion.div 
          animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] bg-accent-purple/10 rounded-full blur-[140px]" 
        />
        <div className="absolute inset-0 bg-mesh opacity-25" />
      </div>

      {/* Glassmorphic Top Navbar */}
      <header className="sticky top-0 w-full z-50 px-6 py-4 backdrop-blur-xl border-b border-white/5 bg-black/20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-accent-cyan rounded-md animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-display font-extrabold tracking-tighter text-white">
              AETHER <span className="text-accent-cyan">OS</span>
            </h1>
            <p className="text-[7px] font-mono text-white/30 uppercase tracking-[0.2em] hidden sm:block">SYSTEM UNIT ALPHA</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/auth')} 
            className="text-white/60 hover:text-white font-mono text-xs uppercase tracking-widest transition-colors py-2 px-4 hidden sm:block"
          >
            Terminal Gateway
          </button>
          <button 
            onClick={handleStart}
            className="glass-button bg-accent-cyan/20 border-accent-cyan/30 text-white font-mono text-xs px-5 py-2.5 uppercase tracking-widest flex items-center gap-2 hover:bg-accent-cyan/30 hover:border-accent-cyan/50 shadow-[0_0_20px_rgba(34,231,255,0.15)]"
          >
            {currentUser ? 'Dashboard' : 'Initialize'}
            <ArrowRight size={14} />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 relative z-10 w-full max-w-[1400px] mx-auto px-6 py-12 md:py-24 space-y-24 md:space-y-40">
        
        {/* HERO SECTION */}
        <section className="text-center space-y-8 max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-[9px] sm:text-xs font-mono uppercase tracking-[0.2em] text-accent-cyan shadow-[0_0_15px_rgba(34,231,255,0.05)]"
          >
            <Sparkles size={12} className="text-accent-cyan animate-pulse" />
            Next-Gen Fullstack Task Architecture
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl sm:text-7xl md:text-8xl font-display font-extrabold text-white tracking-tighter leading-[1.05] uppercase"
          >
            AETHER OS — The Future of <br className="hidden md:block" />
            <span className="neon-text">Productivity</span>.
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-base sm:text-xl text-white/50 max-w-3xl leading-relaxed font-sans"
          >
            Transform tasks, projects, events and workflows into a futuristic command center.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto"
          >
            <button 
              onClick={handleStart}
              className="glass-button bg-accent-blue/30 border-accent-blue/40 text-white font-mono text-sm px-8 py-4 uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-accent-blue/40 shadow-[0_0_30px_rgba(79,124,255,0.25)]"
            >
              Get Started
              <ArrowRight size={16} />
            </button>
            <button 
              onClick={handleStart}
              className="glass-button text-white/70 border-white/10 hover:border-white/20 font-mono text-sm px-8 py-4 uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-white/5"
            >
              Launch Dashboard
            </button>
          </motion.div>
        </section>

        {/* FEATURES SECTION */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-mono text-accent-purple tracking-[0.3em] uppercase">FEATURE SUITE</span>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold uppercase text-white">Platform Modules</h3>
            <p className="text-sm text-white/40">Engineered with modular, industry-standard components for internship-grade full-stack architecture.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'MERN Task Engine', desc: 'Secure CRUD operations mapped to MongoDB database clusters.', icon: Target, color: 'text-accent-pink' },
              { title: 'JWT Auth Gates', desc: 'Protected routes and state tokens validating secure identity credentials.', icon: ShieldCheck, color: 'text-accent-cyan' },
              { title: 'Temporal Calendar', desc: 'Interactive planner linking task schedules to the database events tracker.', icon: CalendarDays, color: 'text-accent-purple' },
              { title: 'Brain Notes Vault', desc: 'Per-user database note archives replacing local storage.', icon: FileText, color: 'text-accent-blue' }
            ].map((feat, idx) => (
              <GlassCard key={idx} className="p-6 md:p-8 space-y-6 flex flex-col justify-between border-white/5 hover:border-white/10 group transition-all duration-300 text-left">
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-transform group-hover:scale-105 ${feat.color}`}>
                    <feat.icon size={22} />
                  </div>
                  <h4 className="text-lg font-display font-bold uppercase tracking-tight text-white">{feat.title}</h4>
                  <p className="text-xs text-white/40 leading-relaxed font-sans">{feat.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* PRODUCTIVITY ANALYTICS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-xs font-mono text-accent-cyan tracking-[0.3em] uppercase">PERFORMANCE DASHBOARD</span>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold uppercase leading-tight text-white">Spatial Focus & Telemetry Insights</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Stay in the flow state with integrated task timers and weekly telemetries. Visual metrics give recruiters instant clarity into your structured, task-driven productivity vectors.
            </p>
            <div className="pt-4">
              <button 
                onClick={handleStart}
                className="glass-button bg-accent-cyan/10 border-accent-cyan/20 text-white font-mono text-xs px-6 py-3 uppercase tracking-widest flex items-center gap-2 hover:bg-accent-cyan/20"
              >
                Access System Hub
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <GlassCard className="p-6 md:p-8 bg-gradient-to-tr from-background-dark to-transparent border-white/5">
              <div className="flex items-center justify-between mb-8">
                <div className="text-left">
                  <h4 className="text-sm font-display font-bold uppercase">Activity Flow Telemetry</h4>
                  <p className="text-[9px] font-mono text-white/30 uppercase">DAILY SYSTEM TICK FEEDBACK</p>
                </div>
                <div className="flex gap-2">
                  <div className="px-2.5 py-1 bg-success/10 border border-success/20 rounded-md text-[8px] font-mono text-success uppercase">Level 12 Active</div>
                </div>
              </div>

              {/* Simulating a Premium Recharts Mock */}
              <div className="space-y-6 pt-4 font-mono text-left">
                {[
                  { label: 'Deep Focus Chamber', value: 85, color: 'bg-accent-purple shadow-[0_0_10px_#8B5CFF]' },
                  { label: 'Task Completion Ratio', value: 92, color: 'bg-accent-cyan shadow-[0_0_10px_#22E7FF]' },
                  { label: 'Temporal Sync Rate', value: 74, color: 'bg-accent-pink shadow-[0_0_10px_#FF4FD8]' }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-[10px] text-white/50 uppercase">
                      <span>{item.label}</span>
                      <span>{item.value}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className={`h-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* KANBAN PREVIEW */}
        <section className="relative scroll-mt-24">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20 pointer-events-none" />
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2 }}
          >
            <GlassCard className="border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden bg-black/40 p-4 md:p-8 rounded-[32px]">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-accent-pink/50" />
                  <div className="w-3.5 h-3.5 rounded-full bg-accent-purple/50" />
                  <div className="w-3.5 h-3.5 rounded-full bg-accent-cyan/50" />
                </div>
                <div className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-full text-[9px] font-mono uppercase tracking-widest text-white/40">
                  SYSTEM CORE INTERFACE PREVIEW
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Simulated Kanban Columns */}
                <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-4 gap-4">
                  {[
                    { title: 'To Do', color: 'bg-accent-blue', items: [{ t: 'Neural Node Sync', p: 'high' }, { t: 'Quantum Refactor', p: 'medium' }] },
                    { title: 'In Progress', color: 'bg-accent-cyan', items: [{ t: 'Fullstack Auth Sequence', p: 'high' }] },
                    { title: 'Review', color: 'bg-accent-purple', items: [{ t: 'Telemetry Dashboard Layout', p: 'medium' }] },
                    { title: 'Completed', color: 'bg-success', items: [{ t: 'Landing Page Core Design', p: 'low' }] }
                  ].map((col, idx) => (
                    <div key={idx} className="bg-black/30 border border-white/5 rounded-2xl p-4 flex flex-col justify-between min-h-[220px]">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs font-display font-medium text-white/80 flex items-center gap-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${col.color}`} />
                            {col.title}
                          </span>
                          <span className="text-[10px] font-mono text-white/30">({col.items.length})</span>
                        </div>
                        <div className="space-y-2">
                          {col.items.map((item, idy) => (
                            <div key={idy} className="bg-white/5 border border-white/5 p-3 rounded-xl space-y-2 text-left">
                              <p className="text-xs text-white/70 font-sans font-medium">{item.t}</p>
                              <span className={`text-[8px] font-mono uppercase tracking-widest px-2 py-0.5 rounded ${
                                item.p === 'high' ? 'bg-accent-pink/10 text-accent-pink' : 
                                item.p === 'medium' ? 'bg-accent-purple/10 text-accent-purple' : 
                                'bg-accent-blue/10 text-accent-blue'
                              }`}>{item.p} priority</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </section>

        {/* CALENDAR PREVIEW */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <GlassCard className="p-6 md:p-8 bg-black/40 border-white/5 rounded-[24px]">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6 text-left">
                <div className="flex items-center gap-2">
                  <CalendarDays size={18} className="text-accent-cyan" />
                  <span className="text-xs font-mono uppercase tracking-widest text-white/60">Selected Temporal Grid</span>
                </div>
                <span className="text-xs font-bold font-display uppercase tracking-widest text-accent-cyan">Sequence Alpha</span>
              </div>
              <div className="grid grid-cols-7 gap-2 font-mono text-xs">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                  <span key={d} className="text-white/20 font-bold pb-2">{d}</span>
                ))}
                {[...Array(31)].map((_, i) => {
                  const day = i + 1;
                  const hasEvent = [4, 12, 19, 26].includes(day);
                  const isToday = day === 18;
                  return (
                    <div 
                      key={day} 
                      className={cn(
                        "aspect-square rounded-lg flex flex-col items-center justify-center border transition-all text-[11px]",
                        isToday ? "bg-accent-blue/20 border-accent-blue text-white" : "bg-white/5 border-transparent text-white/40",
                        hasEvent && !isToday && "text-accent-cyan border-accent-cyan/25"
                      )}
                    >
                      <span>{day}</span>
                      {hasEvent && <span className={cn("w-1 h-1 rounded-full mt-1", isToday ? "bg-white" : "bg-accent-cyan")} />}
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-5 text-left order-1 lg:order-2 space-y-6">
            <span className="text-xs font-mono text-accent-cyan tracking-[0.3em] uppercase">EVENTS LAB SYNC</span>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold uppercase leading-tight text-white">Chronological Calendar Preview</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Track synchronization gates and deadlines. The chronological timeline stream automatically updates across all user clients, keeping your milestones persistent and visible.
            </p>
          </div>
        </section>

        {/* TEAM COLLABORATION PREVIEW */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="text-xs font-mono text-accent-purple tracking-[0.3em] uppercase">SYSTEM SYNC</span>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold uppercase leading-tight text-white">Real-Time Team Telemetry</h3>
            <p className="text-sm text-white/40 leading-relaxed">
              Experience cohesive project tracking. Monitor telemetry streams of active developer profiles, streak scores, and completion graphs to coordinate development vectors.
            </p>
          </div>

          <div className="lg:col-span-7">
            <GlassCard className="p-6 md:p-8 bg-black/40 border-white/5 rounded-[24px]">
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-accent-purple" />
                  <span className="text-xs font-mono uppercase tracking-widest text-white/60">Active Pilot Nodes</span>
                </div>
                <div className="flex -space-x-1.5">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-5 h-5 rounded-full border border-background bg-accent-purple/20 flex items-center justify-center text-[8px] font-bold">
                      P{i}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 font-mono text-left text-xs">
                {[
                  { user: 'Pilot Node 01', act: 'Syncing quantum database schema', time: 'Active now', status: 'text-success' },
                  { user: 'Pilot Node 02', act: 'Deploying frontend build configuration', time: '2m ago', status: 'text-white/40' },
                  { user: 'Pilot Node 03', act: 'Wiped 3 deprecated visual assets', time: '12m ago', status: 'text-white/40' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/5 p-3.5 rounded-xl flex justify-between items-center">
                    <div>
                      <span className="text-accent-cyan font-bold block">{item.user}</span>
                      <span className="text-[11px] text-white/55">{item.act}</span>
                    </div>
                    <div className="text-right">
                      <span className={cn("text-[9px] uppercase tracking-widest block font-bold", item.status)}>{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-mono text-accent-pink tracking-[0.3em] uppercase">TELEMETRY REVIEWS</span>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold uppercase text-white">Pilot Testimonials</h3>
            <p className="text-sm text-white/40">Read review logs compiled from developer pilots interfacing with AETHER OS.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { quote: 'Aether OS replaced our scattered productivity boards with a unified, immersive fullstack console. The database latency is close to zero, and the visual aesthetics keep us locked in our flow states.', name: 'Fullstack Architect', company: 'Portfolio Showcase Masterpiece' },
              { quote: 'The spatial deep focus and integrated calendar sync have transformed my workflow. It is highly optimized, recruiter-friendly, and demonstrates premium software engineering quality.', name: 'Software Engineer Lead', company: 'Next-Gen Developer' }
            ].map((test, idx) => (
              <GlassCard key={idx} className="p-6 md:p-8 flex flex-col justify-between border-white/5 bg-gradient-to-br from-white/5 to-transparent text-left relative">
                <MessageSquare className="absolute right-6 top-6 text-white/5" size={40} />
                <p className="text-sm text-white/70 leading-relaxed font-sans italic mb-6">"{test.quote}"</p>
                <div>
                  <h5 className="font-display font-bold text-white uppercase text-sm tracking-tight">{test.name}</h5>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-accent-cyan">{test.company}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="text-center">
          <GlassCard className="p-12 md:p-20 bg-gradient-to-br from-accent-purple/5 via-background-dark/5 to-accent-blue/5 border-white/10 rounded-[32px] overflow-hidden max-w-4xl mx-auto flex flex-col items-center space-y-8 relative">
            {/* Ambient inner glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-accent-blue/10 blur-[80px] rounded-full pointer-events-none" />
            
            <span className="text-xs font-mono text-accent-cyan tracking-[0.4em] uppercase relative z-10">INITIALIZATION NODE</span>
            <h3 className="text-4xl sm:text-6xl font-display font-extrabold uppercase leading-none tracking-tight text-white relative z-10">Unlock Aether OS</h3>
            <p className="text-sm sm:text-base text-white/40 max-w-xl relative z-10 font-sans">
              Deploy your tasks to MongoDB Atlas. Experience the futuristic operating system designed for portfolio showcases.
            </p>
            
            <div className="relative z-10 pt-4">
              <button 
                onClick={handleStart}
                className="glass-button bg-accent-cyan text-background font-mono text-sm px-10 py-4 uppercase tracking-[0.2em] font-bold hover:bg-white hover:text-black hover:border-white shadow-[0_0_30px_rgba(34,231,255,0.3)]"
              >
                Launch Terminal
              </button>
            </div>
          </GlassCard>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="w-full py-12 px-6 border-t border-white/5 bg-black/25 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
            <div className="w-2.5 h-2.5 bg-accent-cyan rounded-sm" />
          </div>
          <span className="font-display font-extrabold text-sm uppercase text-white/55 tracking-widest">
            AETHER <span className="text-accent-cyan">OS</span>
          </span>
        </div>
        
        <p className="font-mono text-[9px] sm:text-[10px] text-white/20 uppercase tracking-[0.3em] text-center">
          Designed & Engineered by <span className="text-white/40 hover:text-accent-cyan transition-colors cursor-pointer">Aditya Choubey</span>
        </p>

        <div className="flex gap-4 font-mono text-[10px] text-white/30 uppercase tracking-widest">
          <span>PORTFOLIO READY</span>
        </div>
      </footer>
    </div>
  );
};
