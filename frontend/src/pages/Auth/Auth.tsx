import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Lock, 
  Mail, 
  User, 
  ArrowRight, 
  Hexagon, 
  Cpu, 
  ShieldCheck, 
  Eye, 
  EyeOff,
  Code2,
  Briefcase,
  Target,
  Zap
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';
import { PRESET_AVATARS, Avatar } from '../../components/Avatar';

const GOALS = [
  { id: 'Placement', icon: Briefcase, color: 'text-accent-pink' },
  { id: 'Hackathons', icon: Zap, color: 'text-accent-cyan' },
  { id: 'Deep Work', icon: Target, color: 'text-accent-purple' },
  { id: 'System Design', icon: Code2, color: 'text-accent-blue' }
];

export const AuthScreen = () => {
  const navigate = useNavigate();
  const { login, signup, currentUser } = useAuthStore();
  
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [step, setStep] = useState(1);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Student',
    goals: [] as string[],
    avatarUrl: 'cyber-male',
  });

  // Redirect if already logged in natively
  useEffect(() => {
    if (currentUser && !isAuthenticating) {
      navigate('/dashboard', { replace: true });
    }
  }, [currentUser, isAuthenticating, navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (mode === 'login') {
      setIsAuthenticating(true);
      try {
        const success = await login(formData.email, formData.password);
        if (success) {
          navigate('/dashboard');
        } else {
          setError('Invalid initialization credentials.');
          setIsAuthenticating(false);
        }
      } catch (err: any) {
        setError(err.message || 'Invalid initialization credentials.');
        setIsAuthenticating(false);
      }
    } else {
      if (step < 3) {
        setStep(step + 1);
        return;
      }
      // Final Signup Step
      setIsAuthenticating(true);
      try {
        await signup({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
          goals: formData.goals,
          avatarUrl: formData.avatarUrl,
        });
        navigate('/dashboard');
      } catch (err: any) {
        setError(err.message || 'System initialization failed.');
        setIsAuthenticating(false);
      }
    }
  };

  const toggleGoal = (goal: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal) 
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  if (isAuthenticating) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-mesh opacity-30" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col items-center"
        >
           <div className="w-24 h-24 rounded-full border-[3px] border-accent-cyan/10 border-t-accent-cyan animate-spin flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(34,231,255,0.2)]">
              <ShieldCheck className="text-accent-cyan" size={32} />
           </div>
           <h2 className="text-3xl font-display font-bold neon-text uppercase mb-3">Authenticating Identity</h2>
           <motion.p 
             animate={{ opacity: [0.3, 1, 0.3] }}
             transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
             className="text-accent-cyan font-mono tracking-[0.5em] text-[10px] uppercase"
           >
             Please standby for sync...
           </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative flex flex-col md:items-center md:justify-center p-0 md:p-4 overflow-x-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <motion.div 
           animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
           className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-accent-blue/5 rounded-full blur-[120px]" 
         />
         <motion.div 
           animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
           className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-accent-purple/5 rounded-full blur-[100px]" 
         />
         <div className="absolute inset-0 bg-mesh opacity-20" />
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-8 relative z-10">
         
         {/* Adaptive Branding */}
         <div className="flex flex-col justify-center px-8 pt-12 pb-6 md:pr-12 md:p-0 md:pt-0 md:pb-0 relative">
             <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            >
               <div className="flex items-center gap-3 text-accent-cyan font-mono text-[8px] md:text-[10px] tracking-[0.5em] uppercase mb-4 md:mb-6">
                  <Hexagon size={14} className="animate-spin-slow shrink-0" />
                  Terminal Access Node
               </div>
               <h1 className="text-4xl md:text-6xl font-display font-extrabold text-white leading-tight uppercase tracking-tighter mb-4 md:mb-6 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                 Access<br className="hidden md:block"/>
                 <span className="neon-text"> Productivity OS</span>
               </h1>
               <p className="hidden md:block text-white/40 font-mono text-sm leading-relaxed max-w-sm mb-12">
                 Neural-linked task orchestration, timeline synchronization, and total deep work immersion. Identify yourself to proceed.
               </p>
               
               <div className="flex gap-4">
                  <div className="w-8 md:w-12 h-1 bg-gradient-to-r from-accent-blue to-transparent" />
                  <div className="w-8 md:w-12 h-1 bg-gradient-to-r from-accent-purple to-transparent" />
                  <div className="w-8 md:w-12 h-1 bg-gradient-to-r from-accent-cyan to-transparent" />
               </div>
            </motion.div>
         </div>

         {/* Right: Auth Glass Panel */}
         <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-4 md:p-0"
         >
           <GlassCard className="p-8 md:p-12 relative overflow-hidden bg-black/40 border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] rounded-[32px] md:rounded-3xl">
              {/* Form Header */}
              <div className="mb-8 md:mb-10">
                 <h2 className="text-2xl md:text-3xl font-display font-bold uppercase tracking-tight text-white mb-1 md:mb-2 text-left">
                    {mode === 'login' ? 'Login Sequence' : 'Initialization'}
                 </h2>
                 <p className="text-white/40 font-mono text-[10px] tracking-widest uppercase text-left">
                    {mode === 'login' ? 'Enter your credentials' : `Step 0${step} / 03`}
                 </p>
              </div>

              {error && (
                <div className="mb-6 p-4 rounded-xl bg-accent-pink/10 border border-accent-pink/30 text-accent-pink text-xs font-mono text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleAuth} className="space-y-6">
                 <AnimatePresence mode="wait">
                    {mode === 'login' || (mode === 'signup' && step === 1) ? (
                      <motion.div 
                        key="step-credentials"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                         {mode === 'signup' && (
                           <div className="space-y-1">
                              <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-accent-cyan">Legal Identity</label>
                              <div className="relative group">
                                 <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-accent-cyan transition-colors" size={18} />
                                 <input 
                                   type="text" 
                                   required 
                                   value={formData.name}
                                   onChange={e => setFormData({...formData, name: e.target.value})}
                                   className="w-full bg-white/5 border border-white/10 focus:border-accent-cyan rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/20 outline-none transition-all duration-300 font-medium text-sm md:text-base focus:shadow-[0_0_20px_rgba(34,231,255,0.15)] focus:bg-white/10"
                                   placeholder="Aditya Choubey"
                                 />
                              </div>
                           </div>
                         )}

                         <div className="space-y-1">
                            <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-accent-cyan">Network Address</label>
                            <div className="relative group">
                               <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-accent-cyan transition-colors" size={18} />
                               <input 
                                 type="email" 
                                 required 
                                 value={formData.email}
                                 onChange={e => setFormData({...formData, email: e.target.value})}
                                 className="w-full bg-white/5 border border-white/10 focus:border-accent-cyan rounded-xl py-3 pl-12 pr-4 text-white placeholder:text-white/20 outline-none transition-all duration-300 font-medium text-sm md:text-base focus:shadow-[0_0_20px_rgba(34,231,255,0.15)] focus:bg-white/10"
                                 placeholder="engineer@ecosystem.dev"
                               />
                            </div>
                         </div>

                         <div className="space-y-1">
                            <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1 transition-colors group-focus-within:text-accent-purple">Security Key</label>
                            <div className="relative group">
                               <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-accent-purple transition-colors" size={18} />
                               <input 
                                 type={showPassword ? "text" : "password"} 
                                 required 
                                 value={formData.password}
                                 onChange={e => setFormData({...formData, password: e.target.value})}
                                 className="w-full bg-white/5 border border-white/10 focus:border-accent-purple rounded-xl py-3 pl-12 pr-12 text-white placeholder:text-white/20 outline-none transition-all duration-300 font-medium tracking-widest text-sm md:text-base focus:shadow-[0_0_20px_rgba(139,92,255,0.15)] focus:bg-white/10"
                                 placeholder="••••••••"
                               />
                               <button 
                                 type="button" 
                                 onClick={() => setShowPassword(!showPassword)}
                                 className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white transition-colors"
                               >
                                 {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                               </button>
                            </div>
                         </div>
                      </motion.div>
                    ) : mode === 'signup' && step === 2 ? (
                      <motion.div 
                        key="step-goals"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                         <div className="text-center mb-4">
                            <Cpu className="text-accent-cyan mx-auto mb-3" size={24} />
                            <h3 className="text-lg font-display font-bold uppercase mb-1">Define Trajectory</h3>
                            <p className="text-[8px] font-mono text-white/40 tracking-widest uppercase">Select focus vectors</p>
                         </div>
                         
                         <div className="grid grid-cols-2 gap-3">
                            {GOALS.map((goal) => {
                               const isActive = formData.goals.includes(goal.id);
                               return (
                                 <div 
                                   key={goal.id}
                                   onClick={() => toggleGoal(goal.id)}
                                   className={cn(
                                     "p-3 md:p-4 rounded-xl border cursor-pointer transition-all flex flex-col items-center gap-2 text-center",
                                     isActive ? "bg-white/10 border-accent-cyan shadow-[0_0_15px_rgba(34,231,255,0.2)] text-white" : "bg-white/5 border-white/5 text-white/40 hover:border-white/20 hover:bg-white/10"
                                   )}
                                 >
                                    <goal.icon size={18} className={isActive ? goal.color : "text-white/20"} />
                                    <span className="text-[10px] font-bold uppercase tracking-tight">{goal.id}</span>
                                 </div>
                               );
                            })}
                         </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="step-avatar"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                         <div className="text-center mb-4">
                            <ShieldCheck className="text-accent-purple mx-auto mb-3" size={24} />
                            <h3 className="text-lg font-display font-bold uppercase mb-1">Select Identity Node</h3>
                            <p className="text-[8px] font-mono text-white/40 tracking-widest uppercase">Choose Avatar</p>
                         </div>

                         <div className="grid grid-cols-4 gap-3">
                            {PRESET_AVATARS.map((av) => (
                               <motion.div 
                                 key={av.id}
                                 onClick={() => setFormData({...formData, avatarUrl: av.id})}
                                 whileHover={{ scale: 1.08 }}
                                 whileTap={{ scale: 0.95 }}
                                 className={cn(
                                   "aspect-square rounded-2xl flex items-center justify-center p-1 cursor-pointer transition-all border-2 relative group",
                                   formData.avatarUrl === av.id 
                                     ? "border-accent-cyan bg-accent-cyan/15 shadow-[0_0_20px_rgba(34,231,255,0.4)]" 
                                     : "border-transparent bg-white/5 hover:border-white/10"
                                 )}
                               >
                                 <div className="w-full h-full rounded-xl overflow-hidden relative">
                                    <Avatar id={av.id} />
                                 </div>
                                 <div className="absolute left-1/2 -bottom-8 -translate-x-1/2 bg-black/90 border border-white/10 rounded px-1.5 py-0.5 text-[8px] uppercase tracking-widest pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                                   {av.name}
                                 </div>
                               </motion.div>
                            ))}
                         </div>
                      </motion.div>
                    )}
                 </AnimatePresence>

                 <div className="pt-4 flex flex-col gap-4">
                    <button 
                      type="submit"
                      className="w-full glass-button group py-4 font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] bg-accent-blue/20 hover:bg-accent-blue/30 text-white flex items-center justify-center gap-4 transition-all"
                    >
                       {mode === 'login' ? 'Authenticate' : step === 3 ? 'Initialize System' : 'Proceed'}
                       <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                    
                    <button 
                      type="button"
                      onClick={() => {
                        setMode(mode === 'login' ? 'signup' : 'login');
                        setStep(1);
                        setError('');
                      }}
                      className="text-[10px] font-mono text-white/40 hover:text-white uppercase tracking-widest text-center transition-colors py-2"
                    >
                       {mode === 'login' ? 'Establish New Identity' : 'Return to Login'}
                    </button>
                 </div>
              </form>
           </GlassCard>
         </motion.div>
      </div>

      {/* System Status Indicator instead of Assistant */}
      <div className="absolute bottom-6 right-6 flex items-center gap-3">
         <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse shadow-[0_0_10px_#00E59B]" />
         <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/30">Identity Gateway Online</span>
      </div>
    </div>
  );
};
