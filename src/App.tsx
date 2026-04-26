import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from './store/useAppStore';
import { BootLoader } from './components/Loader/BootLoader';
import { SidebarDock } from './components/Layout/SidebarDock';
import { MobileHeader } from './components/Layout/MobileHeader';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { MissionBoard } from './pages/MissionBoard/MissionBoard';
import { FocusChamber } from './pages/FocusChamber/FocusChamber';
import { BrainVault } from './pages/Notes/Notes';
import { EventsLab } from './pages/Events/Events';
import { TimelineLab } from './pages/Timeline/Timeline';
import { AnalyticsEngine } from './pages/Analytics/Analytics';
import { AchievementVault } from './pages/Vault/Vault';
import { QuickEntryModal } from './components/QuickEntryModal';
import { NeuralAssistant } from './components/NeuralAssistant/NeuralAssistant';
import { IdentityProfile } from './pages/Profile/Profile';
import { AuthScreen } from './pages/Auth/Auth';
import { Settings } from './pages/Settings/Settings';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useAuthStore } from './store/useAuthStore';

import { GlobalAmbient } from './components/Visuals/GlobalAmbient';

// Dynamic Page Wrapper for transitions
const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
    exit={{ opacity: 0, scale: 1.02, filter: 'blur(20px)' }}
    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    className="min-h-screen pt-6 md:pt-12 pb-24 md:pb-12"
  >
    {children}
  </motion.div>
);

// Initial empty state template for new users
const initialAppState = {
// ... preserving the rest implicitly by just keeping it intact ...
  tasks: [],
  notes: [],
  events: [],
  userStats: { xp: 0, level: 1, streak: 0, tasksCompleted: 0 },
  achievements: [
    { id: 'a1', title: 'Deep Work Master', description: 'Complete 10 Focus sessions', icon: 'zap', unlocked: false, progress: 0 },
    { id: 'a2', title: 'Architect of Order', description: 'Create 50 tasks', icon: 'layout', unlocked: false, progress: 0 },
    { id: 'a3', title: 'Time bender', description: 'Maintain 7 day streak', icon: 'clock', unlocked: false, progress: 0 }
  ]
};

function App() {
  const { isLoading, isQuickEntryOpen, quickEntryType, closeQuickEntry, openQuickEntry, theme } = useAppStore();
  const { currentUser } = useAuthStore();
  const location = useLocation();

  // Data Isolation: Sync useAppStore with localStorage based on currentUser
  useEffect(() => {
    if (currentUser?.id) {
      const savedData = localStorage.getItem(`acos_data_${currentUser.id}`);
      if (savedData) {
         try {
           const parsed = JSON.parse(savedData);
           useAppStore.setState({
             tasks: parsed.tasks || [],
             notes: parsed.notes || [],
             events: parsed.events || [],
             userStats: parsed.userStats || initialAppState.userStats,
             achievements: parsed.achievements || initialAppState.achievements
           });
         } catch(e) {
           console.error("Failed to parse user data", e);
         }
      } else {
         useAppStore.setState(initialAppState);
      }
    }
  }, [currentUser?.id]);

  useEffect(() => {
    if (!currentUser?.id) return;
    
    // Subscribe to store changes and save to local storage
    const unsub = useAppStore.subscribe((state) => {
      const dataToSave = {
        tasks: state.tasks,
        notes: state.notes,
        events: state.events,
        userStats: state.userStats,
        achievements: state.achievements
      };
      localStorage.setItem(`acos_data_${currentUser.id}`, JSON.stringify(dataToSave));
    });
    
    return () => unsub();
  }, [currentUser?.id]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        openQuickEntry('task');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openQuickEntry]);

  // Handle application of theme to body to ensure backgrounds stretch completely
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Render
  return (
    <div className="min-h-screen text-white selection:bg-accent-blue/30 selection:text-white transition-colors duration-1000 overflow-x-hidden relative">
      <GlobalAmbient />
      
      {location.pathname !== '/auth' && (
        <QuickEntryModal 
          isOpen={isQuickEntryOpen} 
          onClose={closeQuickEntry} 
          initialType={quickEntryType} 
        />
      )}
      
      <AnimatePresence mode="wait">
        {isLoading ? (
          <BootLoader key="loader" />
        ) : (
          <div className="relative flex flex-col md:flex-row min-h-screen">
            {location.pathname !== '/auth' && <MobileHeader />}
            {location.pathname !== '/auth' && <SidebarDock />}
            
            <main className="flex-1 relative z-10 overflow-x-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <Routes location={location} key={location.pathname}>
                  <Route path="/auth" element={<PageWrapper><AuthScreen /></PageWrapper>} />
                  
                  {/* Protected OS Space */}
                  <Route path="/" element={<ProtectedRoute><PageWrapper><Dashboard /></PageWrapper></ProtectedRoute>} />
                  <Route path="/missions" element={<ProtectedRoute><PageWrapper><MissionBoard /></PageWrapper></ProtectedRoute>} />
                  <Route path="/focus" element={<ProtectedRoute><PageWrapper><FocusChamber /></PageWrapper></ProtectedRoute>} />
                  <Route path="/notes" element={<ProtectedRoute><PageWrapper><BrainVault /></PageWrapper></ProtectedRoute>} />
                  <Route path="/events" element={<ProtectedRoute><PageWrapper><EventsLab /></PageWrapper></ProtectedRoute>} />
                  <Route path="/timeline" element={<ProtectedRoute><PageWrapper><TimelineLab /></PageWrapper></ProtectedRoute>} />
                  <Route path="/analytics" element={<ProtectedRoute><PageWrapper><AnalyticsEngine /></PageWrapper></ProtectedRoute>} />
                  <Route path="/vault" element={<ProtectedRoute><PageWrapper><AchievementVault /></PageWrapper></ProtectedRoute>} />
                  <Route path="/profile" element={<ProtectedRoute><PageWrapper><IdentityProfile /></PageWrapper></ProtectedRoute>} />
                  <Route path="/settings" element={<ProtectedRoute><PageWrapper><Settings /></PageWrapper></ProtectedRoute>} />
                </Routes>
              </AnimatePresence>

              {/* Global AI Floating Action (Hidden on Auth) */}
              {location.pathname !== '/auth' && <NeuralAssistant />}
            </main>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
