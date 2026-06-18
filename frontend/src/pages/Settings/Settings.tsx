import { useState } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { GlassCard } from '../../components/GlassCard';
import { User, Mail, ShieldCheck, Cpu, LogOut, Check } from 'lucide-react';

export const Settings = () => {
  const { currentUser, updateProfile, logout } = useAuthStore();
  
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    role: currentUser?.role || 'Student',
  });
  
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-[1200px] mx-auto min-h-screen">
      <header className="mb-8 md:mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter neon-text uppercase mb-2">SYSTEM CONFIG</h1>
        <p className="text-white/40 uppercase tracking-[0.3em] md:tracking-[0.5em] font-mono text-[8px] md:text-[10px]">Identity Parameters & Access Tokens</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Account Profile Editor */}
        <div className="lg:col-span-8 space-y-8">
           <GlassCard className="p-8">
              <div className="flex items-center gap-4 mb-8">
                 <Cpu className="text-accent-cyan" size={24} />
                 <h2 className="text-2xl font-display font-bold uppercase tracking-tight">Identity Parameters</h2>
              </div>
              
              <form onSubmit={handleSave} className="space-y-6">
                 <div>
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1 mb-2 block">Display Name</label>
                    <div className="relative">
                       <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                       <input 
                         type="text" 
                         required 
                         value={formData.name}
                         onChange={e => setFormData({...formData, name: e.target.value})}
                         className="w-full bg-black/40 border border-white/5 focus:border-accent-cyan rounded-xl py-4 pl-12 pr-4 text-white outline-none transition-all font-medium"
                       />
                    </div>
                 </div>

                 <div>
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1 mb-2 block">Primary Role</label>
                    <div className="relative">
                       <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                       <input 
                         type="text" 
                         required 
                         value={formData.role}
                         onChange={e => setFormData({...formData, role: e.target.value})}
                         className="w-full bg-black/40 border border-white/5 focus:border-accent-purple rounded-xl py-4 pl-12 pr-4 text-white outline-none transition-all font-medium"
                       />
                    </div>
                 </div>

                 <div>
                    <label className="text-[10px] font-mono text-white/40 uppercase tracking-widest ml-1 mb-2 block">Network Address</label>
                    <div className="relative">
                       <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
                       <input 
                         type="email" 
                         disabled
                         value={currentUser?.email}
                         className="w-full bg-white/5 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-white/40 cursor-not-allowed outline-none"
                       />
                    </div>
                 </div>

                 <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                    <p className="text-[10px] font-mono text-success uppercase tracking-widest opacity-0 animate-none transition-opacity" style={{ opacity: saved ? 1 : 0 }}>
                       <Check size={14} className="inline mr-2" /> Parameters Sync Complete
                    </p>
                    <button 
                      type="submit"
                      className="glass-button px-8 py-3 font-mono text-[10px] uppercase tracking-[0.2em] bg-accent-blue/20 hover:bg-accent-cyan/20 text-white flex items-center justify-center gap-4 transition-all"
                    >
                       Commit Changes
                    </button>
                 </div>
              </form>
           </GlassCard>
        </div>

        {/* Right Column: Actions & Danger Zone */}
        <div className="lg:col-span-4 space-y-6">
           <GlassCard className="p-6 bg-accent-purple/5 border-accent-purple/10">
              <h3 className="font-display font-bold text-lg uppercase mb-2">Access Control</h3>
              <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-6">Terminate current neural session</p>
              
              <button 
                onClick={logout}
                className="w-full py-4 border border-accent-pink/50 text-accent-pink hover:bg-accent-pink/10 rounded-xl transition-colors font-mono text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3"
              >
                 <LogOut size={16} /> Disconnect Pattern
              </button>
           </GlassCard>
        </div>
      </div>
    </div>
  );
};
