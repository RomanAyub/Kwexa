import React from 'react';

interface KwexaLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showText?: boolean;
  animate?: boolean;
  onClick?: () => void;
  id?: string;
}

export const KwexaLogo: React.FC<KwexaLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  animate = false,
  onClick,
  id = 'kwexa-brand-logo',
}) => {
  const sizeMap = {
    sm: { symbolSize: 34, height: 'h-9', textScale: 'text-sm' },
    md: { symbolSize: 46, height: 'h-12', textScale: 'text-base' },
    lg: { symbolSize: 68, height: 'h-16', textScale: 'text-xl' },
    xl: { symbolSize: 96, height: 'h-24', textScale: 'text-2xl' },
    hero: { symbolSize: 130, height: 'h-32', textScale: 'text-3xl' },
  };

  const currentSize = sizeMap[size];

  return (
    <div
      id={id}
      onClick={onClick}
      className={`inline-flex items-center gap-3 select-none ${className} ${onClick ? 'cursor-pointer' : ''}`}
      role="banner"
      aria-label="KWÊXA GROUP Logo"
    >
      {/* 3D Gold Embossed KG Monogram Symbol */}
      <div className="relative flex items-center justify-center flex-shrink-0">
        <svg
          width={currentSize.symbolSize}
          height={currentSize.symbolSize}
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`transition-transform duration-500 ${animate ? 'hover:scale-105' : ''}`}
        >
          <defs>
            {/* Rich Gold Gradient */}
            <linearGradient id="goldLinear1" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF2A3" />
              <stop offset="25%" stopColor="#E5BE60" />
              <stop offset="50%" stopColor="#B3862A" />
              <stop offset="75%" stopColor="#DFB75C" />
              <stop offset="100%" stopColor="#996D18" />
            </linearGradient>

            <linearGradient id="goldLinear2" x1="180" y1="20" x2="20" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFBE6" />
              <stop offset="30%" stopColor="#D8AC4C" />
              <stop offset="70%" stopColor="#8C6014" />
              <stop offset="100%" stopColor="#E2B755" />
            </linearGradient>

            <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5D77F" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#996D18" stopOpacity="0" />
            </radialGradient>

            <filter id="goldDropShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000000" floodOpacity="0.6" />
              <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#E5BE60" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Background Ambient Glow */}
          <circle cx="100" cy="100" r="92" fill="url(#goldGlow)" opacity="0.6" />

          {/* Outer Gold Crescent Ring */}
          <g filter="url(#goldDropShadow)">
            <path
              d="M100 8 C150.8 8 192 49.2 192 100 C192 142.5 163.2 178.4 123.5 188.6 C129.8 178.2 133.5 166 133.5 153 C133.5 113.8 101.7 82 62.5 82 C49.5 82 37.3 85.7 26.9 92 C37.1 52.3 73 23.5 115.5 23.5 C110.3 13.5 100 8 100 8 Z"
              fill="url(#goldLinear1)"
              opacity="0.25"
            />
            
            {/* Dynamic Swirling Crescent Arc */}
            <path
              d="M100 12 C148.6 12 188 51.4 188 100 C188 148.6 148.6 188 100 188 C62.8 188 30.9 164.9 18.2 132 C26.5 142 38.5 149 52 151 C98 158 145 125 150 78 C152 59 144 42 131 30 C121.2 18.8 111 12 100 12 Z"
              fill="url(#goldLinear1)"
            />
            <path
              d="M100 20 C144.2 20 180 55.8 180 100 C180 137.5 154.2 169 119.5 177.3 C138.8 153 148.2 119.5 137.4 86.8 C129 61.4 110.5 41.5 86.8 30.8 C91 23.8 95.3 20 100 20 Z"
              fill="url(#goldLinear2)"
              opacity="0.85"
            />
            
            {/* Inner Gold Crest Ring */}
            <path
              d="M100 28 C60.2 28 28 60.2 28 100 C28 139.8 60.2 172 100 172 C114.5 172 128 167.7 139.3 160.3 C111.4 163.5 83.2 147.2 73.1 120.3 C61.9 90.7 76.5 57.3 103.8 42.4 C102.5 37.8 101.3 32.8 100 28 Z"
              fill="url(#goldLinear1)"
            />

            {/* The Stylized 'K' Letter in Gold */}
            <path
              d="M60 48 L76 48 L76 96 L108 52 L127 52 L95 97 L131 148 L111 148 L80 104 L76 110 L76 148 L60 148 Z"
              fill="url(#goldLinear1)"
            />
            <path
              d="M62 50 L74 50 L74 98 L106 54 L123 54 L93 98 L127 146 L113 146 L82 104 L74 112 L74 146 L62 146 Z"
              fill="url(#goldLinear2)"
              opacity="0.75"
            />

            {/* The Stylized 'G' Letter Intertwined with 'K' */}
            <path
              d="M136 78 C131 66 120 58 107 58 C87 58 72 74 72 98 C72 122 87 140 110 140 C125 140 138 131 143 118 L112 118 L112 104 L158 104 L158 138 C148 152 130 162 109 162 C73 162 48 134 48 98 C48 64 73 38 110 38 C128 38 144 46 154 59 L136 78 Z"
              fill="url(#goldLinear1)"
            />
            <path
              d="M134 80 C129 70 120 62 107 62 C89 62 76 76 76 98 C76 120 89 136 109 136 C123 136 134 128 139 116 L114 116 L114 106 L154 106 L154 134 C145 147 128 158 108 158 C76 158 52 132 52 98 C52 66 76 42 108 42 C125 42 140 49 149 61 L134 80 Z"
              fill="url(#goldLinear2)"
              opacity="0.6"
            />

            {/* Lower Crest Serif Accent */}
            <path
              d="M65 174 L100 184 L135 174 L100 179 Z"
              fill="url(#goldLinear1)"
            />
          </g>
        </svg>
      </div>

      {/* Brand Text Lockup */}
      {showText && (
        <div className="flex flex-col justify-center leading-none text-left tracking-wider">
          <div className="flex items-center gap-1.5">
            <span className={`font-cinzel font-bold gold-gradient-text tracking-[0.2em] ${currentSize.textScale} drop-shadow-sm`}>
              KWÊXA
            </span>
          </div>
          <div className="flex items-center justify-between gap-1 mt-1 opacity-90">
            <span className="h-[1px] w-3 bg-gradient-to-r from-transparent to-[#c59d48]" />
            <span className="text-[10px] font-outfit uppercase tracking-[0.35em] text-[#d4af55] font-semibold">
              GROUP
            </span>
            <span className="h-[1px] w-3 bg-gradient-to-l from-transparent to-[#c59d48]" />
          </div>
        </div>
      )}
    </div>
  );
};
