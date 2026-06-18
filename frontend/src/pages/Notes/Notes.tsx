import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Pin, 
  Tag as TagIcon, 
  Trash2, 
  Edit3,
  Calendar,
  Grid,
  List as ListIcon,
  ChevronLeft,
  Check
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { useAppStore } from '../../store/useAppStore';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';
import { KnowledgeCrystal } from '../../components/Visuals/Mascots';

export const BrainVault = () => {
  const { notes, openQuickEntry, updateNote, deleteNote } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Local buffers for notes edits
  const [localTitle, setLocalTitle] = useState('');
  const [localContent, setLocalContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedNote = notes.find(n => n.id === selectedNoteId);

  // Set local state when selected note changes or edit is toggled
  useEffect(() => {
    if (selectedNote) {
      setLocalTitle(selectedNote.title);
      setLocalContent(selectedNote.content);
    }
  }, [selectedNoteId, selectedNote]);

  const handleCreate = () => {
    openQuickEntry('note');
  };

  const toggleEditMode = async () => {
    if (isEditing) {
      // Save sequence
      if (selectedNoteId) {
        setIsSaving(true);
        await updateNote(selectedNoteId, { title: localTitle, content: localContent });
        setIsSaving(false);
      }
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  return (
    <div className="p-4 pt-6 pb-28 md:p-8 md:pl-40 max-w-[1600px] mx-auto h-screen flex flex-col overflow-hidden">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-6 md:mb-12 shrink-0">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tighter neon-text uppercase text-left">BRAIN VAULT</h1>
          <p className="text-white/40 uppercase tracking-[0.3em] md:tracking-[0.5em] font-mono text-[8px] md:text-[10px]">Cognitive Archive & Strategy Repository</p>
        </div>
        
        <div className="flex gap-2 md:gap-4 overflow-hidden">
          <div className="relative group flex-1 md:flex-none">
            <Search className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-accent-cyan transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="RECALL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl md:rounded-2xl pl-10 md:pl-12 pr-4 md:pr-6 py-2.5 md:py-3 text-[10px] md:text-sm font-mono focus:outline-none focus:border-accent-cyan/40 transition-all w-full md:w-64"
            />
          </div>
          <button 
            onClick={handleCreate}
            className="glass-button bg-accent-blue/20 border-accent-blue/40 px-4 md:px-6 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-white hover:bg-accent-blue/30 shrink-0"
          >
            <Plus size={14} /> <span className="hidden sm:inline">NEW_ENTRY</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden flex gap-8 relative">
        {!selectedNoteId && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="hidden md:flex flex-1 absolute right-0 top-0 bottom-0 w-2/3 items-center justify-center pointer-events-none"
          >
            <div className="flex flex-col items-center justify-center opacity-40">
               <KnowledgeCrystal size={1.5} />
               <p className="mt-8 font-mono text-xs uppercase tracking-[0.5em] text-white/30">Select a node to interface</p>
            </div>
          </motion.div>
        )}
        {/* Notes List */}
        <div className={cn(
          "h-full overflow-y-auto space-y-4 pr-2 md:pr-4 hide-scrollbar transition-all duration-500",
          selectedNoteId ? "w-full md:w-1/3 hidden md:block opacity-0 md:opacity-100" : "w-full opacity-100"
        )}>
          <div className="flex items-center justify-between mb-2 px-2">
            <span className="text-[10px] md:text-[10px] font-mono text-white/20 uppercase tracking-[0.3em]">Entries Index ({filteredNotes.length})</span>
            <div className="flex gap-1 md:gap-2">
               <button onClick={() => setViewMode('grid')} className={cn("p-1.5 rounded transition-colors", viewMode === 'grid' ? "text-accent-cyan bg-accent-cyan/10" : "text-white/20 hover:text-white")}><Grid size={14} /></button>
               <button onClick={() => setViewMode('list')} className={cn("p-1.5 rounded transition-colors", viewMode === 'list' ? "text-accent-cyan bg-accent-cyan/10" : "text-white/20 hover:text-white")}><ListIcon size={14} /></button>
            </div>
          </div>

          <div className={cn(
             "grid gap-4",
             viewMode === 'grid' && !selectedNoteId ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3" : "grid-cols-1"
          )}>
            <AnimatePresence mode="popLayout">
              {filteredNotes.map((note) => (
                <motion.div
                  key={note.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => setSelectedNoteId(note.id)}
                  className="cursor-pointer group"
                >
                  <GlassCard className={cn(
                    "p-5 md:p-6 h-full transition-all border-white/5",
                    selectedNoteId === note.id ? "bg-accent-blue/10 border-accent-blue/30" : "hover:bg-white/10 hover:border-white/20"
                  )}>
                    <div className="flex items-start justify-between mb-3 md:mb-4">
                       <div className="flex items-center gap-2 text-[8px] md:text-[10px] uppercase font-mono tracking-widest text-accent-cyan">
                          <TagIcon size={12} />
                          {note.category}
                       </div>
                       {note.pinned && <Pin size={14} className="text-accent-pink" />}
                    </div>
                    <h3 className="text-lg md:text-xl font-display font-bold mb-2 group-hover:neon-text transition-all leading-tight text-left">{note.title}</h3>
                    <p className="text-white/30 text-[10px] md:text-xs line-clamp-3 font-mono leading-relaxed mb-4 text-left">
                       {note.content.replace(/[#*`]/g, '')}
                    </p>
                    <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-white/5">
                       <span className="text-[10px] font-mono text-white/20 flex items-center gap-1">
                          <Calendar size={12} />
                          {new Date(note.updatedAt).toLocaleDateString()}
                       </span>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Note Editor / Viewer - Mobile Slide-in Overlay */}
        <AnimatePresence mode="wait">
          {selectedNoteId && (
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute md:relative inset-0 md:flex-1 flex flex-col z-[5] bg-background md:bg-transparent"
            >
              <GlassCard className="flex-1 flex flex-col p-6 md:p-8 border-accent-blue/20 bg-black/40 overflow-hidden rounded-none md:rounded-3xl">
                <header className="flex items-center justify-between mb-6 md:mb-8 pb-4 md:pb-6 border-b border-white/10">
                   <button 
                     onClick={() => { setSelectedNoteId(null); setIsEditing(false); }}
                     className="flex items-center gap-2 text-white/40 hover:text-white transition-colors p-2 -ml-2"
                   >
                      <ChevronLeft size={24} />
                      <span className="font-mono text-[10px] uppercase tracking-widest hidden sm:inline">Index</span>
                   </button>
                   <div className="flex gap-2 md:gap-4">
                      <button 
                         onClick={toggleEditMode}
                         className={cn(
                           "glass-button px-3 md:px-4 py-2 flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest",
                           isEditing ? "bg-success/20 text-success border-success/30" : "text-white/40"
                         )}
                      >
                         {isEditing ? <Check size={14} /> : <Edit3 size={14} />} 
                         <span className="hidden sm:inline">
                           {isSaving ? 'SAVING...' : isEditing ? 'SAVE' : 'EDIT'}
                         </span>
                      </button>
                      <button 
                         onClick={() => { if(window.confirm('Erase Entry?')) { deleteNote(selectedNoteId); setSelectedNoteId(null); } }}
                         className="p-2 bg-white/5 rounded-xl text-white/20 hover:text-accent-pink hover:bg-accent-pink/10 transition-all"
                      >
                         <Trash2 size={18} />
                      </button>
                   </div>
                </header>

                <div className="flex-1 overflow-y-auto hide-scrollbar">
                   {isEditing ? (
                      <div className="space-y-6 h-full p-2">
                         <input 
                            type="text" 
                            className="w-full bg-transparent text-3xl md:text-4xl font-display font-bold text-white focus:outline-none placeholder:text-white/10"
                            value={localTitle}
                            onChange={(e) => setLocalTitle(e.target.value)}
                            placeholder="ENTRY_TITLE..."
                         />
                         <textarea 
                            className="w-full h-[calc(100%-100px)] bg-transparent text-base md:text-lg font-mono text-white/60 focus:outline-none resize-none leading-relaxed placeholder:text-white/5"
                            value={localContent}
                            onChange={(e) => setLocalContent(e.target.value)}
                            placeholder="BEGIN_BRAIN_DUMP..."
                         />
                      </div>
                   ) : (
                      <div className="prose prose-invert max-w-none px-2 p-1 text-left">
                         <h1 className="text-3xl md:text-5xl font-display font-bold mb-6 md:mb-8 neon-text uppercase tracking-tight leading-tight">{selectedNote?.title}</h1>
                         <div className="text-base md:text-lg font-mono text-white/60 leading-relaxed whitespace-pre-wrap">
                            <ReactMarkdown>{selectedNote?.content || ''}</ReactMarkdown>
                         </div>
                      </div>
                   )}
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
