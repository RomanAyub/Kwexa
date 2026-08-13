import React from 'react';
import { KwexaLogo } from './KwexaLogo';

export const HqBuildingIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full aspect-[4/3] lg:aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-[#c59d48]/25 ${className}`}>
      {/* Twilight Navy Sky Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#060c1c] via-[#091530] to-[#040814]" />

      {/* Atmospheric Star / City Twilight Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

      {/* SVG Modern Corporate Skyscraper Headquarter */}
      <svg
        viewBox="0 0 600 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Glass Facade Gradients */}
          <linearGradient id="glassFacade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e293b" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#0f172a" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          <linearGradient id="glassReflect" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
            <stop offset="40%" stopColor="#1e3a8a" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="interiorWarmth" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.4" />
          </linearGradient>

          <linearGradient id="goldSign" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fffbeb" />
            <stop offset="50%" stopColor="#eab308" />
            <stop offset="100%" stopColor="#854d0e" />
          </linearGradient>
        </defs>

        {/* Distant skyline buildings */}
        <path d="M40 480 L40 320 L90 320 L90 480 Z" fill="#0b1329" opacity="0.6" />
        <path d="M100 480 L100 280 L160 280 L160 480 Z" fill="#0d1833" opacity="0.7" />
        <path d="M460 480 L460 290 L540 290 L540 480 Z" fill="#0a1228" opacity="0.6" />

        {/* Main Skyscraper Headquarters Structure (Isometric Perspective) */}
        {/* Left Facade Panel */}
        <polygon points="180,480 180,120 330,70 330,480" fill="url(#glassFacade)" stroke="#334155" strokeWidth="1.5" />
        {/* Right Facade Panel (Illuminated Angle) */}
        <polygon points="330,480 330,70 520,130 520,480" fill="url(#glassReflect)" stroke="#475569" strokeWidth="1.5" />

        {/* Crown Architectural Framing */}
        <polygon points="180,120 330,70 520,130 370,170" fill="#0f172a" stroke="#d4af55" strokeWidth="1.5" strokeOpacity="0.6" />

        {/* Architectural Window Grid & Floor Mullions (Left Side) */}
        {[100, 140, 180, 220, 260, 300, 340, 380, 420].map((y, idx) => (
          <g key={`l-${idx}`}>
            <line x1="180" y1={y + 30} x2="330" y2={y} stroke="#1e293b" strokeWidth="2" />
            {/* Illuminated offices */}
            {idx % 2 === 0 && (
              <rect x="210" y={y + 8} width="35" height="16" fill="url(#interiorWarmth)" opacity="0.35" rx="1" />
            )}
            {idx % 3 === 0 && (
              <rect x="265" y={y - 2} width="40" height="16" fill="url(#interiorWarmth)" opacity="0.45" rx="1" />
            )}
          </g>
        ))}

        {/* Window Grid & Floor Mullions (Right Side) */}
        {[90, 130, 170, 210, 250, 290, 330, 370, 410].map((y, idx) => (
          <g key={`r-${idx}`}>
            <line x1="330" y1={y} x2="520" y2={y + 40} stroke="#334155" strokeWidth="2" />
            {/* Vertical Mullions */}
            <line x1={330 + (idx + 1) * 20} y1="70" x2={330 + (idx + 1) * 20} y2="480" stroke="#1e293b" strokeWidth="1" opacity="0.4" />
            {/* Glowing executive floors */}
            {idx % 2 === 1 && (
              <rect x="360" y={y + 10} width="55" height="18" fill="url(#interiorWarmth)" opacity="0.4" rx="1" />
            )}
            {idx % 3 === 1 && (
              <rect x="435" y={y + 24} width="45" height="18" fill="url(#interiorWarmth)" opacity="0.3" rx="1" />
            )}
          </g>
        ))}

        {/* Prominent Golden Facade Corporate Signage (Illuminated KWÊXA GROUP Logo on Building) */}
        <g transform="translate(370, 110) scale(0.65)" filter="drop-shadow(0 0 12px rgba(229, 190, 96, 0.8))">
          {/* Glowing Signage Backing */}
          <rect x="-10" y="-10" width="130" height="130" rx="65" fill="#050811" fillOpacity="0.75" stroke="#e5be60" strokeWidth="2" strokeOpacity="0.5" />
          
          {/* Monogram Crest */}
          <circle cx="55" cy="55" r="48" stroke="url(#goldSign)" strokeWidth="4" fill="none" />
          <path d="M35 30 L45 30 L45 60 L65 30 L80 30 L58 60 L82 85 L68 85 L48 64 L45 68 L45 85 L35 85 Z" fill="url(#goldSign)" />
          <path d="M78 45 C75 38 68 34 60 34 C48 34 38 44 38 58 C38 72 48 82 62 82 C72 82 80 75 83 66 L64 66 L64 57 L92 57 L92 78 C86 87 74 92 60 92 C40 92 25 76 25 58 C25 38 40 22 62 22 C73 22 84 27 90 35 Z" fill="url(#goldSign)" opacity="0.9" />
          
          {/* Text on Sign */}
          <text x="55" y="115" textAnchor="middle" fill="url(#goldSign)" fontSize="15" fontWeight="bold" letterSpacing="4">KWEXA</text>
          <text x="55" y="128" textAnchor="middle" fill="#fef08a" fontSize="8" fontWeight="600" letterSpacing="3">GROUP</text>
        </g>

        {/* Ambient street lights & landscape trees */}
        <path d="M120 480 C120 440 150 430 160 480 Z" fill="#065f46" opacity="0.7" />
        <path d="M150 480 C150 430 180 420 190 480 Z" fill="#047857" opacity="0.8" />
        <path d="M500 480 C500 440 530 430 540 480 Z" fill="#065f46" opacity="0.7" />
      </svg>

      {/* Building Base Ambient Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent opacity-85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050811]/70 via-transparent to-transparent opacity-70" />

      {/* Live Badge in corner */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-[#c59d48]/40 shadow-lg">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="text-[11px] font-medium text-slate-200 tracking-wide">
          Erbil Headquarters • مەڵبەندی گشتی
        </span>
      </div>
    </div>
  );
};
