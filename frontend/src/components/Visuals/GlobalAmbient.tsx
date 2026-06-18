import { motion } from 'framer-motion';

export const GlobalAmbient = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-background">
      {/* Deep Fog / Base Glow */}
      <div className="absolute inset-0 bg-black/60 mix-blend-overlay" />
      
      {/* Animated Aurora Gradients */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute -top-1/4 -left-1/4 w-3/4 h-3/4 rounded-full bg-accent-blue/20 blur-[150px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.15, 0.1],
          rotate: [0, -90, 0]
        }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-1/4 -right-1/4 w-3/4 h-3/4 rounded-full bg-accent-purple/20 blur-[150px]"
      />
      <motion.div
        animate={{
          x: ['-20%', '20%', '-20%'],
          opacity: [0.05, 0.1, 0.05],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-1/2 h-1/2 rounded-full bg-accent-cyan/10 blur-[120px]"
      />

      {/* Floating Light Streaks */}
      <div className="absolute inset-0 opacity-20 hidden md:block">
        <motion.div
          animate={{
            y: ['100vh', '-20vh'],
            opacity: [0, 1, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute left-[15%] w-[1px] h-32 bg-gradient-to-t from-transparent via-accent-cyan to-transparent"
        />
        <motion.div
          animate={{
            y: ['100vh', '-20vh'],
            opacity: [0, 1, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 5 }}
          className="absolute left-[85%] w-[2px] h-48 bg-gradient-to-t from-transparent via-accent-purple to-transparent"
        />
      </div>

      {/* Grid Pattern overlay for tech aesthetic */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiPjxwb2x5Z29uIHBvaW50cz0iMCwwIDQwLDAgNDAsNDAgMCw0MCIvPjwvZz48L3N2Zz4=')] opacity-30 mix-blend-overlay" />
    </div>
  );
};
