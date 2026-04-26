import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import { useAppStore } from '../../store/useAppStore';

const GlowingOrb = () => {
  return (
    <Float speed={5} rotationIntensity={2} floatIntensity={2}>
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#4F7CFF"
          attach="material"
          distort={0.45}
          speed={3}
          roughness={0}
          emissive="#22E7FF"
          emissiveIntensity={0.8}
        />
      </Sphere>
    </Float>
  );
};

export const BootLoader = () => {
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState('SYNCHRONIZING NEURAL MESH...');
  const { setLoading } = useAppStore();

  useEffect(() => {
    const statuses = [
      'BOOTING AC CORE KERNEL...',
      'CALIBRATING HOLOGRAPHIC_UI...',
      'ESTABLISHING SECURE_IDENTITY_LINK...',
      'OPTIMIZING ADITYA CHOUBEY WORKFLOW...',
      'READY FOR DEPLOYMENT.'
    ];

    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 800);
          return 100;
        }
        const next = prev + 1;
        if (next % 20 === 0) {
          setStatusText(statuses[Math.floor(next / 20) - 1] || statuses[statuses.length - 1]);
        }
        return next;
      });
    }, 25);
    return () => clearInterval(interval);
  }, [setLoading]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="fixed inset-0 z-[100] bg-[#050816] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '110vh', x: `${Math.random() * 100}vw`, opacity: 0 }}
            animate={{ y: '-10vh', opacity: [0, 1, 0] }}
            transition={{ 
              duration: 2 + Math.random() * 3, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 5
            }}
            className="absolute w-[1px] h-20 bg-gradient-to-b from-transparent via-accent-cyan to-transparent blur-[1px]"
          />
        ))}
      </div>

      <div className="w-80 h-80 relative mb-16">
        <div className="absolute inset-0 bg-accent-blue/10 rounded-full blur-3xl animate-pulse" />
        <Canvas camera={{ position: [0, 0, 4] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={2} color="#4F7CFF" />
          <GlowingOrb />
        </Canvas>
      </div>

      <div className="relative text-center max-w-md px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter text-white mb-2 leading-none">
            AC <span className="text-accent-cyan">OS</span>
          </h1>
          <p className="text-[10px] text-white/40 uppercase tracking-[0.5em]">Productivity Operating System</p>
        </motion.div>
        
        <div className="w-full h-[2px] bg-white/5 rounded-full overflow-hidden relative mb-4">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent-blue via-accent-cyan to-accent-pink"
            style={{ width: `${percent}%` }}
          />
        </div>
        
        <div className="h-4 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={statusText}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-accent-cyan/80 font-mono text-[10px] tracking-widest uppercase"
            >
              {statusText}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-12 font-mono text-[8px] text-white/10 uppercase tracking-[0.3em]">
        Designed & Engineered by Aditya Choubey © 2026
      </div>
    </motion.div>
  );
};
