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
      {/* Headquarters Image */}
<img
  src="https://yjlxobyuacukjqomudxw.supabase.co/storage/v1/object/public/website-assets/hq-building.png"
  alt="KWÊXA GROUP Headquarters"
  className="absolute inset-0 w-full h-full object-cover"
/>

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
