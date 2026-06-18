import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverScale?: boolean;
  onClick?: () => void;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className, hoverScale = true, onClick }) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hoverScale ? { scale: 1.02, translateY: -5 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "glass-card p-6 relative group overflow-hidden",
        className
      )}
    >
      {/* Glossy overlay effect */}
      <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      
      {/* Subtle glow on hover */}
      <div className="absolute -inset-2 bg-gradient-to-r from-accent-blue/0 via-accent-cyan/10 to-accent-purple/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10" />
      
      {children}
    </motion.div>
  );
};
