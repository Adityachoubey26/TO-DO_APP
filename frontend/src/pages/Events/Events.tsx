import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CalendarDays, 
  Clock, 
  Plus, 
  Bell, 
  Calendar as CalendarIcon,
  ChevronRight,
  Monitor,
  Briefcase,
  User as UserIcon,
  Trash2
} from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useAppStore } from '../../store/useAppStore';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';

dayjs.extend(relativeTime);

export const EventsLab = () => {
  const { events, addEvent, deleteEvent } = useAppStore();
  const [selectedDate, setSelectedDate] = useState(dayjs());
  
  // Form State
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'meeting' | 'deadline' | 'personal'>('personal');
  const [time, setTime] = useState('10:00');

  const upcomingEvents = [...events].sort((a, b) => dayjs(a.date).diff(dayjs(b.date)));

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const [hours, minutes] = time.split(':').map(Number);
    const dateObj = selectedDate.hour(hours).minute(minutes).second(0).millisecond(0);

    addEvent({
      title,
      description,
      type,
      date: dateObj.toISOString()
    });

    setTitle('');
    setDescription('');
    setType('personal');
    setTime('10:00');
    setIsAdding(false);
  };

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-[1600px] mx-auto min-h-screen flex flex-col lg:flex-row gap-8 md:gap-12">
      {/* Left: Event Control & Timeline */}
      <div className="flex-1 space-y-8 md:space-y-12">
        <header>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tighter neon-text uppercase mb-2">EVENTS LAB</h1>
          <p className="text-white/40 uppercase tracking-[0.3em] md:tracking-[0.5em] font-mono text-[8px] md:text-[10px]">Temporal Coordination & Event Sequencing</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <GlassCard className="p-6 bg-accent-blue/10 border-accent-blue/20">
             {isAdding ? (
               <form onSubmit={handleCreateEvent} className="space-y-4">
                 <h3 className="text-base font-display font-bold uppercase tracking-tight text-left">Deploy Event Node</h3>
                 <div>
                   <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block mb-1">Event Title</label>
                   <input 
                     type="text" 
                     required
                     value={title}
                     onChange={e => setTitle(e.target.value)}
                     placeholder="e.g. Code Review Sync..."
                     className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-accent-cyan transition-all"
                   />
                 </div>
                 <div>
                   <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block mb-1">Intel Details</label>
                   <input 
                     type="text" 
                     value={description}
                     onChange={e => setDescription(e.target.value)}
                     placeholder="Optional parameters..."
                     className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-accent-cyan transition-all"
                   />
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                   <div>
                     <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block mb-1">Time Sync</label>
                     <input 
                       type="time" 
                       value={time}
                       onChange={e => setTime(e.target.value)}
                       className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none"
                     />
                   </div>
                   <div>
                     <label className="text-[8px] font-mono text-white/40 uppercase tracking-widest block mb-1">Archetype</label>
                     <select 
                       value={type}
                       onChange={e => setType(e.target.value as any)}
                       className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none cursor-pointer"
                     >
                       <option value="personal">Personal</option>
                       <option value="meeting">Meeting</option>
                       <option value="deadline">Deadline</option>
                     </select>
                   </div>
                 </div>
                 <div className="flex gap-2 pt-2">
                   <button 
                     type="submit"
                     className="flex-1 py-2.5 bg-accent-blue border border-accent-blue/30 rounded-xl text-[9px] font-mono uppercase tracking-wider hover:bg-accent-blue/80 transition-all text-white font-bold"
                   >
                     Deploy Node
                   </button>
                   <button 
                     type="button"
                     onClick={() => setIsAdding(false)}
                     className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[9px] font-mono uppercase tracking-wider text-white/60 hover:text-white"
                   >
                     Cancel
                   </button>
                 </div>
               </form>
             ) : (
               <div className="flex flex-col justify-between h-full space-y-4">
                  <div className="flex items-center justify-between mb-4">
                     <div className="p-3 bg-accent-blue/20 rounded-2xl text-accent-blue shadow-[0_0_15px_rgba(79,124,255,0.3)]">
                        <CalendarDays size={24} />
                     </div>
                     <div className="text-right">
                        <p className="text-[9px] font-mono text-white/40 uppercase">Selected Grid Date</p>
                        <p className="text-sm font-bold font-display">{selectedDate.format('MMM DD, YYYY')}</p>
                     </div>
                  </div>
                  <div className="space-y-3">
                     <h3 className="text-lg font-display font-bold uppercase tracking-tight text-left">Synchronize Sequence</h3>
                     <p className="text-white/30 font-mono text-[10px] uppercase tracking-widest leading-relaxed text-left">Map system deadlines or syncs for {selectedDate.format('MMMM DD')}.</p>
                     <button 
                       onClick={() => setIsAdding(true)}
                       className="w-full glass-button bg-accent-blue py-3.5 text-[9px] font-mono uppercase tracking-[0.2em] shadow-[0_0_20px_#4F7CFF66]"
                     >
                        <Plus size={14} className="inline mr-1" /> CREATE_GRID_EVENT
                     </button>
                  </div>
               </div>
             )}
           </GlassCard>

           <div className="space-y-6">
              <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.3em] block px-2 text-left">High-Priority Buffers</span>
              {upcomingEvents.slice(0, 2).map((event) => (
                <GlassCard key={event.id} className="p-4 bg-black/40 border-white/5 hover:border-white/20 group cursor-pointer transition-all">
                   <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        event.type === 'deadline' ? "bg-accent-pink/20 text-accent-pink" : 
                        event.type === 'meeting' ? "bg-accent-purple/20 text-accent-purple" : "bg-accent-blue/20 text-accent-blue"
                      )}>
                         {event.type === 'deadline' ? <Bell size={20} /> : <Briefcase size={20} />}
                      </div>
                      <div className="flex-1 text-left">
                         <h4 className="text-sm font-bold uppercase tracking-tight">{event.title}</h4>
                         <p className="text-[10px] font-mono text-white/40 uppercase">{dayjs(event.date).format('HH:mm')} | {dayjs(event.date).fromNow()}</p>
                      </div>
                      <ChevronRight size={18} className="text-white/10 group-hover:text-white transition-all" />
                   </div>
                </GlassCard>
              ))}
           </div>
        </div>

        <section className="space-y-8">
           <h3 className="text-2xl font-display font-bold uppercase tracking-tight flex items-center gap-4 px-2 text-left">
              <Clock className="text-accent-cyan" size={24} />
              Chronological Stream
           </h3>
           <div className="relative border-l border-white/5 pl-8 ml-4 space-y-12 text-left">
              <AnimatePresence mode="popLayout">
                 {upcomingEvents.map((event, i) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.05 }}
                      className="relative group"
                    >
                       <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-background-dark border-2 border-accent-cyan flex items-center justify-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                       </div>
                       <GlassCard className="p-6 bg-white/5 border-white/5 hover:bg-white/10 transition-all">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                             <div className="space-y-2 flex-1">
                                <div className="flex items-center gap-3 text-[10px] font-mono text-accent-cyan uppercase tracking-[0.2em]">
                                   <CalendarIcon size={12} />
                                   {dayjs(event.date).format('ddd, MMM DD')}
                                </div>
                                <h4 className="text-xl font-display font-bold text-white uppercase">{event.title}</h4>
                                {event.description && (
                                  <p className="text-xs text-white/40 font-mono italic">{event.description}</p>
                                )}
                             </div>
                             <div className="flex items-center gap-6 self-end md:self-auto">
                                <div className="text-right">
                                   <p className="text-2xl font-display font-bold tabular-nums">{dayjs(event.date).format('HH:mm')}</p>
                                   <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">{event.type}</p>
                                </div>
                                <button 
                                  onClick={() => deleteEvent(event.id)}
                                  className="p-3 text-white/10 hover:text-accent-pink hover:bg-accent-pink/10 rounded-xl transition-all"
                                  title="Erase Event Sequence"
                                >
                                   <Trash2 size={18} />
                                </button>
                             </div>
                          </div>
                       </GlassCard>
                    </motion.div>
                 ))}
                 {upcomingEvents.length === 0 && (
                   <p className="text-white/25 font-mono text-xs uppercase py-8">No synced temporal events mapped.</p>
                 )}
              </AnimatePresence>
           </div>
        </section>
      </div>

      {/* Right: Interactive Calendar Widget */}
      <div className="w-full lg:w-[400px]">
         <GlassCard className="p-8 space-y-8 sticky top-24 border-white/5 bg-black/20">
            <header className="flex items-center justify-between">
               <h4 className="text-lg font-display font-bold uppercase">{selectedDate.format('MMMM')}</h4>
               <div className="flex gap-2">
                  <button onClick={() => setSelectedDate(selectedDate.subtract(1, 'month'))} className="p-2 hover:bg-white/10 rounded-lg text-white/40 transition-colors"><ChevronRight className="rotate-180" size={16} /></button>
                  <button onClick={() => setSelectedDate(selectedDate.add(1, 'month'))} className="p-2 hover:bg-white/10 rounded-lg text-white/40 transition-colors"><ChevronRight size={16} /></button>
               </div>
            </header>

            <div className="grid grid-cols-7 gap-1 text-center mb-4">
               {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                 <span key={d} className="text-[10px] font-mono text-white/20 font-bold">{d}</span>
               ))}
               {[...Array(dayjs(selectedDate).startOf('month').day())].map((_, i) => <div key={`e-${i}`} />)}
               {[...Array(dayjs(selectedDate).daysInMonth())].map((_, i) => {
                 const day = i + 1;
                 const isToday = dayjs().date() === day && dayjs().month() === selectedDate.month();
                 const hasEvent = events.some(e => dayjs(e.date).date() === day && dayjs(e.date).month() === selectedDate.month());
                 const isSelected = selectedDate.date() === day;
                 
                 return (
                   <motion.button
                     key={day}
                     type="button"
                     whileHover={{ scale: 1.1 }}
                     whileTap={{ scale: 0.9 }}
                     onClick={() => setSelectedDate(selectedDate.date(day))}
                     className={cn(
                       "aspect-square rounded-lg flex flex-col items-center justify-center text-xs transition-all relative font-mono",
                       isToday ? "bg-accent-blue/40 text-white border border-accent-blue" : "hover:bg-white/10 text-white/60",
                       isSelected && !isToday && "bg-white/10 text-white border border-white/20",
                       hasEvent && !isToday && "text-accent-cyan"
                     )}
                   >
                     {day}
                     {hasEvent && <div className={cn("absolute bottom-1.5 w-1 h-1 rounded-full", isToday ? "bg-white" : "bg-accent-cyan")} />}
                   </motion.button>
                 );
               })}
            </div>

            <div className="pt-8 border-t border-white/5 space-y-6">
               <h5 className="text-[10px] font-mono text-white/20 uppercase tracking-[0.2em] font-bold text-left">Event Archetypes</h5>
               <div className="grid grid-cols-1 gap-3">
                  <div className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5 transition-colors hover:border-accent-purple/20">
                     <div className="w-8 h-8 rounded-lg bg-accent-purple/20 flex items-center justify-center text-accent-purple"><Monitor size={16} /></div>
                     <span className="text-[10px] font-mono uppercase tracking-widest">Neural Meeting</span>
                  </div>
                  <div className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5 transition-colors hover:border-accent-pink/20">
                     <div className="w-8 h-8 rounded-lg bg-accent-pink/20 flex items-center justify-center text-accent-pink"><Bell size={16} /></div>
                     <span className="text-[10px] font-mono uppercase tracking-widest">System Deadline</span>
                  </div>
                  <div className="flex items-center gap-4 bg-white/5 p-3 rounded-xl border border-white/5 transition-colors hover:border-accent-cyan/20">
                     <div className="w-8 h-8 rounded-lg bg-accent-cyan/20 flex items-center justify-center text-accent-cyan"><UserIcon size={16} /></div>
                     <span className="text-[10px] font-mono uppercase tracking-widest">Identity Sync</span>
                  </div>
               </div>
            </div>
         </GlassCard>
      </div>
    </div>
  );
};
