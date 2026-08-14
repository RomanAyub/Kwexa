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
    lg: { symbolSize: 90, height: 'h-20', textScale: 'text-xl' },
    xl: { symbolSize: 96, height: 'h-24', textScale: 'text-2xl' },
    hero: { symbolSize: 220, height: 'h-56', textScale: 'text-3xl' },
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
      {/* KWÊXA GROUP Logo */}
<div className="relative flex items-center justify-center flex-shrink-0">
  <img
    src="https://yjlxobyuacukjqomudxw.supabase.co/storage/v1/object/public/brand-assets/kwexa-logo.png"
    alt="KWÊXA GROUP Logo"
    className={`object-contain transition-transform duration-500 ${
      animate ? 'hover:scale-105' : ''
    }`}
    style={{
      width: currentSize.symbolSize,
      height: currentSize.symbolSize,
    }}
  />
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
