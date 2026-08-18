import React from 'react';

interface DivisionLogoProps {
  name: string;
  className?: string;
  size?: number;
}

export const DivisionLogo: React.FC<DivisionLogoProps> = ({ name, className = '', size = 52 }) => {
  switch (name) {
    case 'zoom-media':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
          <circle cx="50" cy="50" r="44" stroke="#0ea5e9" strokeWidth="2.5" strokeDasharray="3 3" opacity="0.4" />
          <circle cx="50" cy="50" r="36" stroke="#38bdf8" strokeWidth="2" />
          <circle cx="50" cy="50" r="22" fill="#0284c7" fillOpacity="0.15" stroke="#0284c7" strokeWidth="3" />
          <circle cx="50" cy="50" r="10" fill="#38bdf8" />
          <path d="M46 44 L56 50 L46 56 Z" fill="#0c1830" />
          <text x="50" y="95" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold" letterSpacing="2">ZON</text>
        </svg>
      );

    case 'real-estate':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
          {/* Skyscraper Building */}
          <path d="M30 85 L30 35 L52 20 L52 85 Z" fill="#eab308" fillOpacity="0.12" stroke="#eab308" strokeWidth="2.5" />
          <path d="M52 85 L52 40 L74 52 L74 85 Z" fill="#ca8a04" fillOpacity="0.1" stroke="#ca8a04" strokeWidth="2.5" />
          {/* Windows Grid */}
          <line x1="36" y1="40" x2="46" y2="40" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="52" x2="46" y2="52" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="64" x2="46" y2="64" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <line x1="58" y1="55" x2="68" y2="55" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <line x1="58" y1="67" x2="68" y2="67" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="85" x2="80" y2="85" stroke="#eab308" strokeWidth="3" />
        </svg>
      );

    case 'food':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
          {/* Gourmet Cloche & Cutlery */}
          <circle cx="50" cy="50" r="40" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.6" />
          <circle cx="50" cy="50" r="32" fill="#22c55e" fillOpacity="0.1" stroke="#22c55e" strokeWidth="2" />
          {/* Fork */}
          <path d="M42 34 L42 46 M38 34 L38 42 C38 45 42 46 42 46 L42 66 M46 34 L46 42 C46 45 42 46 42 46" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" />
          {/* Knife */}
          <path d="M58 34 C58 34 54 38 54 48 L58 48 L58 66" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'land':
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
    >
      {/* Kids Ride-On Car */}
      <path
        d="M22 58
           L27 45
           C28 42 31 40 35 40
           H59
           C63 40 66 42 68 46
           L73 58
           H78
           C81 58 83 60 83 63
           V68
           H19
           V63
           C19 60 20 58 22 58Z"
        stroke="#ec4899"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Car Roof / Windshield */}
      <path
        d="M34 40 L39 31 H55 L63 40"
        stroke="#f472b6"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Windshield */}
      <path
        d="M40 33 L38 39 H58 L54 33 Z"
        stroke="#f9a8d4"
        strokeWidth="1.5"
      />

      {/* Headlights */}
      <circle
        cx="27"
        cy="52"
        r="3"
        fill="#f472b6"
      />

      <circle
        cx="69"
        cy="52"
        r="3"
        fill="#f472b6"
      />

      {/* Car Wheels */}
      <circle
        cx="31"
        cy="68"
        r="7"
        fill="#ec4899"
        stroke="#f9a8d4"
        strokeWidth="2"
      />

      <circle
        cx="69"
        cy="68"
        r="7"
        fill="#ec4899"
        stroke="#f9a8d4"
        strokeWidth="2"
      />

      {/* Wheel Centers */}
      <circle cx="31" cy="68" r="2" fill="#f9a8d4" />
      <circle cx="69" cy="68" r="2" fill="#f9a8d4" />

      {/* Steering Wheel */}
      <circle
        cx="53"
        cy="47"
        r="5"
        stroke="#db2777"
        strokeWidth="2"
      />

      <line
        x1="53"
        y1="47"
        x2="53"
        y2="43"
        stroke="#db2777"
        strokeWidth="1.5"
      />

      {/* Toy Block */}
      <rect
        x="17"
        y="25"
        width="14"
        height="14"
        rx="3"
        stroke="#f472b6"
        strokeWidth="2"
      />

      <circle
        cx="24"
        cy="32"
        r="3"
        fill="#ec4899"
      />

      {/* Toy Ball */}
      <circle
        cx="77"
        cy="31"
        r="7"
        stroke="#ec4899"
        strokeWidth="2"
      />

      <path
        d="M72 28 C76 31 78 34 81 35"
        stroke="#f472b6"
        strokeWidth="1.5"
      />

      {/* Small Decorative Stars */}
      <path
        d="M16 48 L18 52 L22 54 L18 56 L16 60 L14 56 L10 54 L14 52 Z"
        fill="#f472b6"
      />

      <path
        d="M84 43 L86 47 L90 49 L86 51 L84 55 L82 51 L78 49 L82 47 Z"
        fill="#ec4899"
      />

      {/* Ground */}
      <path
        d="M18 78 H82"
        stroke="#ec4899"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Label */}
      <text
        x="50"
        y="91"
        textAnchor="middle"
        fill="#ec4899"
        fontSize="8"
        fontWeight="bold"
        letterSpacing="1"
      >
        KIDS LAND
      </text>
    </svg>
  );
    case 'construction':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
          {/* Roof & Construction Masonry */}
          <path d="M22 52 L50 25 L78 52" stroke="#f97316" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 48 L30 78 L70 78 L70 48" stroke="#fb923c" strokeWidth="2.5" fill="#f97316" fillOpacity="0.1" />
          {/* Masonry Bricks */}
          <line x1="30" y1="62" x2="70" y2="62" stroke="#ea580c" strokeWidth="2" />
          <line x1="50" y1="48" x2="50" y2="62" stroke="#ea580c" strokeWidth="2" />
          <line x1="40" y1="62" x2="40" y2="78" stroke="#ea580c" strokeWidth="2" />
          <line x1="60" y1="62" x2="60" y2="78" stroke="#ea580c" strokeWidth="2" />
          {/* Foundation bar */}
          <line x1="16" y1="84" x2="84" y2="84" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'class':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
          {/* Suit Collar & Bow Tie */}
          <path d="M28 26 L50 68 L72 26" stroke="#a855f7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 24 L50 82 L76 24" stroke="#c084fc" strokeWidth="1.5" opacity="0.6" />
          {/* Luxury Bow Tie */}
          <path d="M40 42 L50 47 L40 52 Z" fill="#d8b4fe" stroke="#9333ea" strokeWidth="1.5" />
          <path d="M60 42 L50 47 L60 52 Z" fill="#d8b4fe" stroke="#9333ea" strokeWidth="1.5" />
          <circle cx="50" cy="47" r="3" fill="#a855f7" />
          <text x="50" y="92" textAnchor="middle" fill="#c084fc" fontSize="9" fontWeight="bold" letterSpacing="1.5">CLASS</text>
        </svg>
      );

    case 'mode':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
          {/* Fashion Mannequin / Couture Ribbon */}
          <circle cx="50" cy="24" r="7" stroke="#f43f5e" strokeWidth="2" />
          <path d="M44 32 C38 42 36 50 38 60 C40 70 48 76 50 82 C52 76 60 70 62 60 C64 50 62 42 56 32 Z" 
            fill="#f43f5e" fillOpacity="0.12" stroke="#f43f5e" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Waist accent */}
          <path d="M42 52 Q50 56 58 52" stroke="#fda4af" strokeWidth="2.5" />
          <text x="50" y="94" textAnchor="middle" fill="#f43f5e" fontSize="9" fontWeight="bold" letterSpacing="1.5">MODE</text>
        </svg>
      );

    case 'cosmetics':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
          {/* Lotus Blossom & Skincare Serum Droplet */}
          <circle cx="50" cy="50" r="38" stroke="#14b8a6" strokeWidth="2" strokeDasharray="3 3" opacity="0.5" />
          {/* Center Petal Droplet */}
          <path d="M50 28 C50 28 38 44 38 56 C38 64 43 70 50 70 C57 70 62 64 62 56 C62 44 50 28 50 28 Z" 
            fill="#14b8a6" fillOpacity="0.15" stroke="#2dd4bf" strokeWidth="2.5" />
          {/* Side Lotus Petals */}
          <path d="M34 50 C26 56 26 66 38 68 C42 64 45 58 46 54" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
          <path d="M66 50 C74 56 74 66 62 68 C58 64 55 58 54 54" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" />
          <circle cx="50" cy="54" r="3" fill="#2dd4bf" />
        </svg>
      );

    default:
      return (
        <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-amber-400 font-bold">
          KG
        </div>
      );
  }
};
