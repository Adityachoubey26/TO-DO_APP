import React from 'react';
import { cn } from '../utils/cn';

interface AvatarProps {
  id?: string;
  className?: string;
}

export const PRESET_AVATARS = [
  {
    id: 'cyber-male',
    name: 'Cyber Architect',
    type: 'svg',
    color: 'from-[#00c6ff] to-[#0072ff]',
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="100" height="100" fill="url(#bg-cyber-male)" />
        <circle cx="50" cy="40" r="18" fill="#111827" stroke="#00c6ff" strokeWidth="2.5" />
        <path d="M50 31L62 37L50 43L38 37L50 31Z" fill="#00c6ff" opacity="0.8" />
        <path d="M25 78C25 65 35 58 50 58C65 58 75 65 75 78" stroke="#00c6ff" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M50 58V68" stroke="#00c6ff" strokeWidth="1.5" strokeDasharray="2 2" />
        <defs>
          <linearGradient id="bg-cyber-male" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0b1329" />
            <stop offset="100%" stopColor="#1c2541" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'cyber-female',
    name: 'Neural Ops',
    type: 'svg',
    color: 'from-[#f953c6] to-[#b91d73]',
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="100" height="100" fill="url(#bg-cyber-female)" />
        <circle cx="50" cy="40" r="18" fill="#111827" stroke="#f953c6" strokeWidth="2.5" />
        <path d="M42 38H58M45 42H55" stroke="#f953c6" strokeWidth="2" strokeLinecap="round" />
        <path d="M25 78C25 65 35 58 50 58C65 58 75 65 75 78" stroke="#f953c6" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="50" cy="58" r="3" fill="#f953c6" />
        <defs>
          <linearGradient id="bg-cyber-female" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1a0933" />
            <stop offset="100%" stopColor="#2d0b5a" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'dev-matrix',
    name: 'Binary Hacker',
    type: 'svg',
    color: 'from-[#11998e] to-[#38ef7d]',
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="100" height="100" fill="url(#bg-dev-matrix)" />
        <path d="M30 35L20 50L30 65M70 35L80 50L70 65" stroke="#38ef7d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M55 30L45 70" stroke="#38ef7d" strokeWidth="3" strokeLinecap="round" />
        <text x="12" y="88" fill="#38ef7d" fontSize="10" fontFamily="monospace" opacity="0.6">01011</text>
        <text x="60" y="20" fill="#38ef7d" fontSize="10" fontFamily="monospace" opacity="0.6">1010</text>
        <defs>
          <linearGradient id="bg-dev-matrix" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#041a12" />
            <stop offset="100%" stopColor="#0b2e1b" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'ai-core',
    name: 'Mainframe AI',
    type: 'svg',
    color: 'from-[#ff007f] to-[#7f00ff]',
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="100" height="100" fill="url(#bg-ai-core)" />
        <circle cx="50" cy="50" r="22" stroke="#ff007f" strokeWidth="2.5" strokeDasharray="6 4" />
        <circle cx="50" cy="50" r="14" fill="#ff007f" opacity="0.2" />
        <circle cx="50" cy="50" r="8" fill="#ff007f" />
        <path d="M50 15V28M50 72V85M15 50H28M72 50H85" stroke="#7f00ff" strokeWidth="2" strokeLinecap="round" />
        <circle cx="50" cy="15" r="2.5" fill="#7f00ff" />
        <circle cx="50" cy="85" r="2.5" fill="#7f00ff" />
        <circle cx="15" cy="50" r="2.5" fill="#7f00ff" />
        <circle cx="85" cy="50" r="2.5" fill="#7f00ff" />
        <defs>
          <linearGradient id="bg-ai-core" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0a051d" />
            <stop offset="100%" stopColor="#1f0a3a" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'holo-pilot',
    name: 'Cosmic Pilot',
    type: 'svg',
    color: 'from-[#e0c3fc] to-[#8ec5fc]',
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="100" height="100" fill="url(#bg-holo-pilot)" />
        <path d="M50 20C32 20 28 32 28 48C28 62 32 75 50 75C68 75 72 62 72 48C72 32 68 20 50 20Z" stroke="#8ec5fc" strokeWidth="2.5" fill="#111827" />
        <path d="M34 44H66V52C66 58 59 62 50 62C41 62 34 58 34 52V44Z" fill="#8ec5fc" opacity="0.8" />
        <path d="M50 28V36" stroke="#8ec5fc" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="bg-holo-pilot" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'quantum-node',
    name: 'Quantum Link',
    type: 'svg',
    color: 'from-[#3a7bd5] to-[#3a6073]',
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="100" height="100" fill="url(#bg-quantum-node)" />
        <circle cx="35" cy="35" r="7" fill="#3a7bd5" stroke="#fff" strokeWidth="1.5" />
        <circle cx="65" cy="35" r="7" fill="#3a7bd5" stroke="#fff" strokeWidth="1.5" />
        <circle cx="50" cy="65" r="10" fill="#3a7bd5" stroke="#fff" strokeWidth="1.5" />
        <line x1="35" y1="35" x2="50" y2="65" stroke="#fff" strokeWidth="2" opacity="0.6" />
        <line x1="65" y1="35" x2="50" y2="65" stroke="#fff" strokeWidth="2" opacity="0.6" />
        <line x1="35" y1="35" x2="65" y2="35" stroke="#fff" strokeWidth="2" opacity="0.6" />
        <circle cx="50" cy="45" r="3" fill="#3a7bd5" />
        <defs>
          <linearGradient id="bg-quantum-node" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#091424" />
            <stop offset="100%" stopColor="#132237" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'neon-ghost',
    name: 'AETHER Specter',
    type: 'svg',
    color: 'from-[#f12711] to-[#f5af19]',
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="100" height="100" fill="url(#bg-neon-ghost)" />
        <path d="M50 22C34 22 25 35 25 52C25 68 32 78 50 78C68 78 75 68 75 52C75 35 66 22 50 22Z" fill="#111827" stroke="#f12711" strokeWidth="2.5" />
        <circle cx="42" cy="44" r="5" fill="#f5af19" />
        <circle cx="58" cy="44" r="5" fill="#f5af19" />
        <path d="M40 60C45 64 55 64 60 60" stroke="#f12711" strokeWidth="2.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="bg-neon-ghost" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1c0705" />
            <stop offset="100%" stopColor="#300d09" />
          </linearGradient>
        </defs>
      </svg>
    )
  },
  {
    id: 'cosmic-nexus',
    name: 'Nexus Core',
    type: 'svg',
    color: 'from-[#4facfe] to-[#00f2fe]',
    svg: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <rect width="100" height="100" fill="url(#bg-cosmic-nexus)" />
        <circle cx="50" cy="50" r="18" fill="none" stroke="#00f2fe" strokeWidth="3" />
        <path d="M50 12L50 88M12 50L88 50" stroke="#4facfe" strokeWidth="1.5" strokeDasharray="4 4" />
        <polygon points="50,38 54,46 62,50 54,54 50,62 46,54 38,50 46,46" fill="#00f2fe" />
        <defs>
          <linearGradient id="bg-cosmic-nexus" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#020e1f" />
            <stop offset="100%" stopColor="#061e3d" />
          </linearGradient>
        </defs>
      </svg>
    )
  }
];

export const Avatar: React.FC<AvatarProps> = ({ id, className }) => {
  const match = PRESET_AVATARS.find(av => av.id === id);
  
  if (match) {
    return (
      <div className={cn("w-full h-full rounded-inherit overflow-hidden flex items-center justify-center select-none", className)}>
        {match.svg}
      </div>
    );
  }

  // Fallback default avatar (Cyber Architect)
  return (
    <div className={cn("w-full h-full rounded-inherit overflow-hidden flex items-center justify-center select-none", className)}>
      {PRESET_AVATARS[0].svg}
    </div>
  );
};
