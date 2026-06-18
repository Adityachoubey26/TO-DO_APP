import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Target, 
  Calendar, 
  BarChart3, 
  Settings,
  Search,
  FileText,
  CalendarDays,
  User
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { useAppStore } from '../../store/useAppStore';
import { useAuthStore } from '../../store/useAuthStore';
import { Avatar } from '../Avatar';

const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn(
        "relative p-3 rounded-xl transition-all duration-300 group",
        isActive ? "text-accent-cyan bg-white/10 shadow-[0_0_15px_-3px_rgba(34,231,255,0.4)]" : "text-white/40 hover:text-white hover:bg-white/5"
      )}
    >
      {({ isActive }) => (
        <>
          <Icon size={22} strokeWidth={isActive ? 2 : 1.5} />
          
          <div className="absolute left-full ml-4 px-2 py-1 bg-background-light border border-white/10 rounded text-[10px] uppercase tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
            {label}
          </div>

          {isActive && (
            <motion.div
              layoutId="sidebar-active"
              className="absolute inset-y-2 -left-1 w-1 bg-accent-cyan rounded-full"
            />
          )}
        </>
      )}
    </NavLink>
  );
};

export const SidebarDock = () => {
  const { openQuickEntry } = useAppStore();
  const { currentUser } = useAuthStore();

  return (
    <nav className="fixed md:left-6 md:top-1/2 md:-translate-y-1/2 bottom-4 md:bottom-auto left-4 right-4 md:right-auto z-50 flex flex-row md:flex-col items-center justify-between md:justify-center gap-1 md:gap-4 py-2 md:py-6 px-4 md:px-3 glass-card bg-black/80 md:bg-black/60 md:border-white/5 border-white/10 md:h-auto overflow-x-auto hide-scrollbar md:overflow-visible">
      
      {/* User Avatar - Desktop Only */}
      <div className="hidden md:block mb-4 relative group shrink-0">
        <div className="w-12 h-12 flex items-center justify-center rounded-xl relative overflow-hidden border border-white/10">
          <Avatar id={currentUser?.avatarUrl} />
          <motion.div 
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-white/10 blur-sm"
          />
        </div>
      </div>

      <div className="flex flex-row md:flex-col gap-1 md:gap-2 items-center flex-1 md:flex-none justify-evenly md:justify-start">
        <NavItem to="/dashboard" icon={LayoutDashboard} label="Center" />
        <NavItem to="/missions" icon={Target} label="Missions" />
        
        {/* Mobile Quick Action - Central Pulse Button */}
        <button 
          onClick={() => openQuickEntry('task')}
          className="md:hidden relative flex items-center justify-center w-12 h-12 rounded-xl bg-accent-blue/20 border border-accent-blue/40 text-accent-cyan shadow-[0_0_15px_rgba(79,124,255,0.3)] active:scale-90 transition-transform mx-1"
        >
          <div className="absolute inset-0 rounded-xl bg-accent-blue/20 animate-pulse" />
          <div className="relative z-10">
            <motion.div
              animate={{ rotate: [0, 90] }}
              transition={{ duration: 0.5 }}
            >
              <Search size={22} />
            </motion.div>
          </div>
        </button>

        <NavItem to="/notes" icon={FileText} label="Vault" />
        <NavItem to="/events" icon={CalendarDays} label="Events" />
        
        {/* Secondary items hidden on very small mobile, accessible via scrolling if needed, or moved to profile */}
        <div className="hidden sm:flex md:flex flex-row md:flex-col gap-1 md:gap-2">
          <NavItem to="/timeline" icon={Calendar} label="Timeline" />
          <NavItem to="/analytics" icon={BarChart3} label="Analytics" />
        </div>
      </div>

      <div className="md:mt-auto md:pt-4 md:border-t border-white/5 flex flex-row md:flex-col gap-1 md:gap-2 shrink-0 ml-2 md:ml-0">
        <NavItem to="/profile" icon={User} label="Profile" />
        {/* Settings hidden on bottom dock to save space, usually in profile */}
        <div className="hidden md:block">
          <NavItem to="/settings" icon={Settings} label="Settings" />
        </div>
      </div>
    </nav>
  );
};
