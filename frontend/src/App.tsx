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
import { LandingPage } from './pages/Landing/Landing';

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

function App() {
  const { 
    isLoading: isAppLoading, 
    isQuickEntryOpen, 
    quickEntryType, 
    closeQuickEntry, 
    openQuickEntry, 
    theme,
    fetchInitialData 
  } = useAppStore();
  const { currentUser, checkAuth, isLoading: isAuthLoading } = useAuthStore();
  const location = useLocation();

  // 1. Session verification on boot
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // 2. Fetch database data when currentUser becomes active
  useEffect(() => {
    if (currentUser?.id) {
      fetchInitialData();
    }
  }, [currentUser?.id, fetchInitialData]);

  // 3. Command Key binding to open Quick Entry (Ctrl + K)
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

  // 4. Handle application of theme to body to ensure backgrounds stretch completely
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Pages outside the system operating system container
  const isOuterPage = location.pathname === '/' || location.pathname === '/auth';
  
  // Show system bootloader while verifying tokens or loading user records
  const isBooting = isAuthLoading || (currentUser && isAppLoading);

  return (
    <div className="min-h-screen text-white selection:bg-accent-blue/30 selection:text-white transition-colors duration-1000 overflow-x-hidden relative">
      <GlobalAmbient />
      
      {!isOuterPage && (
        <QuickEntryModal 
          isOpen={isQuickEntryOpen} 
          onClose={closeQuickEntry} 
          initialType={quickEntryType} 
        />
      )}
      
      <AnimatePresence mode="wait">
        {isBooting ? (
          <BootLoader key="loader" />
        ) : (
          <div className="relative flex flex-col md:flex-row min-h-screen">
            {!isOuterPage && <MobileHeader />}
            {!isOuterPage && <SidebarDock />}
            
            <main className="flex-1 relative z-10 overflow-x-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <Routes location={location} key={location.pathname}>
                  {/* Public Gateways */}
                  <Route path="/" element={<PageWrapper><LandingPage /></PageWrapper>} />
                  <Route path="/auth" element={<PageWrapper><AuthScreen /></PageWrapper>} />
                  
                  {/* Protected Command Center Spaces */}
                  <Route path="/dashboard" element={<ProtectedRoute><PageWrapper><Dashboard /></PageWrapper></ProtectedRoute>} />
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

              {/* Floating Neural Mascot AI */}
              {!isOuterPage && <NeuralAssistant />}
            </main>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
