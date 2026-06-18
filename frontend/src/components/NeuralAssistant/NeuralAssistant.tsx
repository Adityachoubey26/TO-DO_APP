import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, MeshWobbleMaterial, Sphere, Sparkles } from '@react-three/drei';
import { X, Send, Sparkles as SparklesIcon, Bot, User as UserIcon, CheckCircle } from 'lucide-react';
import { GlassCard } from '../../components/GlassCard';
import { cn } from '../../utils/cn';
import { useAuthStore } from '../../store/useAuthStore';
import { useAppStore } from '../../store/useAppStore';

const SMART_PROMPTS = [
  "Plan my day",
  "Suggest DSA practice tasks",
  "Help me focus",
  "Break a big task into smaller steps",
  "Suggest placement prep for today",
  "Optimize my timetable",
  "What should I do next?",
  "Motivate me",
  "Suggest hackathon tasks",
  "Show productivity tips"
];

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string | string[];
  actions?: { label: string; action: string; payload?: any }[];
  isTyping?: boolean;
}

const AssistantOrb = ({ isHovered, mode }: { isHovered: boolean, mode: string }) => {
  const getColors = () => {
    switch (mode) {
      case 'focus': return { main: '#8B5CFF', em: '#FF4FD8' }; // Purple/Pink
      case 'planner': return { main: '#22E7FF', em: '#4F7CFF' }; // Cyan/Blue
      case 'motivation': return { main: '#00E59B', em: '#22E7FF' }; // Success/Cyan
      default: return { main: '#4F7CFF', em: '#22E7FF' }; // Default Blue/Cyan
    }
  };

  const colors = getColors();

  return (
    <Canvas camera={{ position: [0, 0, 4] }} className="w-full h-full pointer-events-none">
      <ambientLight intensity={1} />
      <pointLight position={[10, 10, 10]} intensity={2} color={colors.main} />
      <spotLight position={[-10, -10, -10]} intensity={1} color={colors.em} />
      <Float speed={isHovered ? 4 : 2} rotationIntensity={isHovered ? 2 : 1} floatIntensity={1.5}>
        <Sphere args={[1.2, 32, 32]}>
          <MeshWobbleMaterial
            color={colors.main}
            factor={isHovered ? 0.6 : 0.3}
            speed={isHovered ? 4 : 2}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.8}
            emissive={colors.em}
            emissiveIntensity={0.4}
          />
        </Sphere>
        {isHovered && <Sparkles count={20} scale={3} size={2} speed={1} color={colors.em} />}
      </Float>
    </Canvas>
  );
};

export const NeuralAssistant = () => {
  const { currentUser } = useAuthStore();
  const { addTask } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mode, setMode] = useState<'default' | 'focus' | 'planner' | 'motivation'>('default');
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: `Hello ${currentUser?.name?.split(' ')[0] || 'Aditya'}, what should we optimize today?`,
        }
      ]);
    }
  }, [isOpen, currentUser, messages.length]);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleAction = (action: string, payload?: any) => {
    if (action === 'ADD_TASKS') {
      const tasks = payload as string[];
      tasks.forEach(t => addTask({ title: t, priority: 'medium', tags: ['AI Suggested'] }));
      const response: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `I've added ${tasks.length} tasks to your Mission Board.`,
      };
      setMessages(prev => [...prev, response]);
    } else if (action === 'OPEN_FOCUS') {
      window.location.href = '#/focus'; // Simple navigation, assuming hash router, or just use context
      // Or simply trigger an alert if router context isn't directly usable here without useNavigate
    }
  };

  const processQuery = (query: string) => {
    const q = query.toLowerCase();
    let responseContent: string | string[] = "I'm a customized productivity copilot. Ask me to plan your day, suggest tasks, or motivate you!";
    let actions: Message['actions'] = [];
    let newMode = mode;

    if (q.includes('plan my day')) {
      newMode = 'planner';
      responseContent = [
        "Here's an optimal plan for your day:",
        "• Finish DSA 2 questions",
        "• Review System Design concepts",
        "• Work 45 mins on deep-work project",
        "• Placement mock tonight"
      ];
      actions = [{ label: 'Add to Board', action: 'ADD_TASKS', payload: ['DSA (2 questions)', 'System Design Review', 'Deep Work (45m)', 'Placement Mock'] }];
    } else if (q.includes('dsa')) {
      newMode = 'focus';
      responseContent = [
        "Today's recommended DSA tasks to sharpnen your problem-solving:",
        "1. Reverse a Linked List (Easy)",
        "2. Longest Substring Without Repeating Characters (Medium)",
        "3. Top K Frequent Elements (Medium)"
      ];
      actions = [{ label: 'Add Tasks', action: 'ADD_TASKS', payload: ['DSA: Reverse Linked List', 'DSA: Longest Substring', 'DSA: Top K Frequent'] }];
    } else if (q.includes('focus')) {
      newMode = 'focus';
      responseContent = "I've optimized the environment for deep work. Let's enter the Focus Chamber when you're ready.";
      actions = [{ label: 'Enter Focus Chamber', action: 'OPEN_FOCUS' }];
    } else if (q.includes('break a big task')) {
      newMode = 'planner';
      responseContent = "Provide me the task, and I'll split it into tactical steps using the Pareto sequence. Since this is a demo, let's assume it's 'Build Aether OS':\n\n1. Setup Repo\n2. Design System Tokens\n3. Core Layout\n4. Database Schema.";
    } else if (q.includes('placement')) {
      newMode = 'motivation';
      responseContent = "Placement Prep Today:\n- 30 mins Aptitude\n- 1 hr Core CS Fundamentals (OS/DBMS)\n- 1 Mock Interview (peer-to-peer)";
      actions = [{ label: 'Add to Missions', action: 'ADD_TASKS', payload: ['Aptitude (30m)', 'Core CS Review', 'Mock Interview'] }];
    } else if (q.includes('timetable')) {
      newMode = 'planner';
      responseContent = "Your timetable is currently fragmented. I suggest chunking your work into 90-minute deep blocks followed by 15-minute neural rest periods.";
    } else if (q.includes('what should i do next')) {
      newMode = 'default';
      responseContent = "Scanning your mission board... Your highest priority unresolved task is 'Neural Node Optimization'. Engage now?";
    } else if (q.includes('motivate')) {
      newMode = 'motivation';
      responseContent = "Progress compounds. The compounding effect of daily, focused effort is mathematically unstoppable. Solve one problem now.";
    } else if (q.includes('hackathon')) {
      newMode = 'planner';
      responseContent = [
        "Hackathon Strike Plan:",
        "• Refine the UI/UX user flow",
        "• Build out the notes module core logic",
        "• Polish the demo pitch and recording",
        "Time is of the essence."
      ];
      actions = [{ label: 'Deploy Tasks', action: 'ADD_TASKS', payload: ['Refine UI flow', 'Notes module logic', 'Demo Pitch'] }];
    } else if (q.includes('tips')) {
      newMode = 'default';
      responseContent = "Productivity Tip #42: Never start your day by checking communication channels. Win the first 2 hours with creation, not reaction.";
    }

    setMode(newMode);

    return { content: responseContent, actions };
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    
    // Add user message
    const newMessage: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, newMessage]);
    setInputValue('');

    // Simulate thinking delay
    const typingId = Date.now().toString() + '-typing';
    setMessages(prev => [...prev, { id: typingId, role: 'assistant', content: '...', isTyping: true }]);

    setTimeout(() => {
      // Remove typing indicator and add response
      setMessages(prev => prev.filter(m => m.id !== typingId));
      const response = processQuery(text);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: response.content,
        actions: response.actions
      }]);
    }, 1500);
  };

  return (
    <>
      {/* Floating Widget */}
      <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 flex flex-col items-end">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="mb-4 w-[340px] md:w-[400px] h-[500px] md:h-[600px] origin-bottom-right"
            >
              <GlassCard className="w-full h-full flex flex-col bg-black/80 md:bg-black/60 border-accent-blue/30 shadow-[0_0_50px_-10px_rgba(79,124,255,0.3)]">
                {/* Header */}
                <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/20 to-transparent opacity-50" />
                  <div className="flex items-center gap-3 relative z-10">
                    <div className="w-10 h-10 rounded-full bg-black/50 overflow-hidden relative border border-accent-cyan/30 shadow-[0_0_15px_rgba(34,231,255,0.2)] flex items-center justify-center">
                       <Bot size={20} className="text-accent-cyan" />
                       <div className="absolute inset-0 bg-accent-cyan/10 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-sm tracking-widest uppercase flex items-center gap-2">
                        Neural Copilot
                        <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                      </h3>
                      <p className="text-[10px] font-mono text-accent-cyan uppercase tracking-[0.2em] opacity-80">
                        {mode === 'default' ? 'Standby' : mode + ' Sequence Active'}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => setIsOpen(false)} className="relative z-10 text-white/40 hover:text-white transition-colors">
                    <X size={20} />
                  </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                  <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        className={cn(
                          "flex gap-3 max-w-[85%]",
                          msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-lg",
                          msg.role === 'user' 
                            ? "bg-white/10 border border-white/20 text-white/60" 
                            : "bg-accent-blue/20 border border-accent-cyan/30 text-accent-cyan"
                        )}>
                          {msg.role === 'user' ? <UserIcon size={14} /> : <Bot size={14} />}
                        </div>
                        
                        <div className="flex flex-col gap-2">
                          <div className={cn(
                            "p-3 rounded-2xl md:text-sm text-xs font-mono leading-relaxed relative overflow-hidden",
                            msg.role === 'user' 
                              ? "bg-white/10 border border-white/5 rounded-tr-sm" 
                              : "bg-black/40 border border-accent-blue/20 rounded-tl-sm shadow-[0_0_15px_rgba(79,124,255,0.1)] text-white/90"
                          )}>
                            {msg.isTyping ? (
                              <div className="flex gap-1 items-center h-4">
                                <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1.5 h-1.5 bg-accent-cyan rounded-full" />
                                <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-accent-cyan rounded-full" />
                                <motion.span animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-accent-cyan rounded-full" />
                              </div>
                            ) : (
                              Array.isArray(msg.content) 
                                ? msg.content.map((line, i) => <p key={i} className="mb-1 last:mb-0">{line}</p>)
                                : <p>{msg.content}</p>
                            )}
                          </div>
                          
                          {msg.actions && msg.actions.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-1">
                              {msg.actions.map((act, i) => (
                                <button
                                  key={i}
                                  onClick={() => handleAction(act.action, act.payload)}
                                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/30 text-[10px] font-mono text-accent-cyan transition-all uppercase tracking-widest"
                                >
                                  {act.action === 'ADD_TASKS' ? <CheckCircle size={12} /> : <SparklesIcon size={12} />}
                                  {act.label}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 border-t border-white/10 bg-black/20">
                  {/* Quick Prompts (visible only when empty or rarely) */}
                  <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-3 pb-1">
                    {SMART_PROMPTS.slice(0, 4).map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(prompt)}
                        className="shrink-0 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[9px] md:text-[10px] font-mono uppercase tracking-widest text-white/60 hover:text-white transition-all whitespace-nowrap"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>

                  <form 
                    onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
                    className="flex gap-2 relative group"
                  >
                    <div className="absolute inset-0 bg-accent-blue/10 rounded-xl blur group-focus-within:bg-accent-cyan/20 transition-all" />
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Input command override..."
                      className="flex-1 bg-black/40 relative z-10 border border-white/10 focus:border-accent-cyan/50 rounded-xl px-4 py-3 text-xs font-mono text-white placeholder:text-white/30 outline-none transition-all"
                    />
                    <button 
                      type="submit"
                      disabled={!inputValue.trim()}
                      className="relative z-10 w-12 rounded-xl flex items-center justify-center bg-accent-blue hover:bg-accent-cyan disabled:bg-white/10 disabled:text-white/30 text-white transition-all"
                    >
                      <Send size={16} />
                    </button>
                  </form>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3D Floating Launcher */}
        <motion.div
           initial={{ scale: 0, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.5 }}
           className="relative"
        >
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "relative flex items-center justify-center transition-all duration-500",
              isOpen ? "w-14 h-14" : "w-16 h-16 md:w-20 md:h-20"
            )}
          >
            {/* Outer glowing ring */}
            <div className={cn(
              "absolute inset-0 rounded-full blur-[20px] transition-all duration-1000",
              mode === 'focus' ? "bg-accent-purple/50" : 
              mode === 'planner' ? "bg-accent-blue/50" :
              mode === 'motivation' ? "bg-success/50" : "bg-accent-cyan/50"
            )} />
            
            <div className="absolute inset-0 p-[2px] rounded-full bg-gradient-to-br from-white/20 to-transparent">
              <div className="w-full h-full rounded-full bg-black/50 backdrop-blur-xl" />
            </div>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-1 md:p-2 z-10">
              <AssistantOrb isHovered={isHovered || isOpen} mode={mode} />
            </div>

            {!isOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: [0, 1, 1, 0], y: [10, 0, 0, -10] }}
                transition={{ duration: 4, times: [0, 0.2, 0.8, 1], delay: 1 }}
                className="absolute -top-8 right-0 bg-black/60 border border-white/10 px-3 py-1.5 rounded-lg backdrop-blur-md pointer-events-none shadow-lg shadow-black/50"
              >
                <div className="absolute w-2 h-2 bg-black/60 border-r border-b border-white/10 bottom-0 right-6 translate-y-1/2 rotate-45" />
                <p className="text-[10px] font-mono whitespace-nowrap uppercase tracking-widest text-accent-cyan">Copilot Connected</p>
              </motion.div>
            )}
          </motion.button>
        </motion.div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden" onClick={() => setIsOpen(false)} />
      )}
    </>
  );
};
