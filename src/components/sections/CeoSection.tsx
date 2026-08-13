import React from 'react';
import { LeadershipInfo } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Award, Shield, CheckCircle, Sparkles } from 'lucide-react';

interface CeoSectionProps {
  leadership: LeadershipInfo;
}

export const CeoSection: React.FC<CeoSectionProps> = ({ leadership }) => {
  const { language, isRtl, t } = useLanguage();

  return (
    <section id="leadership" className="py-20 lg:py-24 relative overflow-hidden bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative luxury-card rounded-3xl p-8 sm:p-10 lg:p-12 border border-[#c59d48]/35 shadow-2xl overflow-hidden">
          {/* Subtle Background Glow */}
          <div className="absolute top-0 end-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 start-0 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Leadership Text & Signature Column */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start">
              {/* Header Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/40 border border-[#c59d48]/40 text-xs font-semibold text-[#fce881] mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#e5be60]" />
                <span>{t('سەرکردایەتی و دەستەی بەڕێوەبردن', 'Executive Leadership')}</span>
              </div>

              {/* Title & Brand */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-kurdish text-white">
                {t(leadership.title_ku, leadership.title_en)}
              </h2>
              <div className="mt-2 text-base sm:text-lg font-cinzel font-bold gold-gradient-text tracking-[0.2em]">
                {leadership.company_en}
              </div>

              {/* Gold Signature */}
              <div className="mt-6 py-2 px-4 rounded-xl bg-slate-900/40 border border-slate-800/80">
                <span className="font-signature text-3xl sm:text-4xl lg:text-5xl text-[#e5be60] drop-shadow-md select-none">
                  Hawkar H. K. Rasul
                </span>
              </div>

              {/* Gold Accent Divider */}
              <div className="w-28 h-[2px] bg-gradient-to-r from-[#c59d48] via-[#fce881] to-transparent my-6" />

              {/* Leadership Highlights List */}
              <div className="space-y-3 w-full max-w-lg">
                {(language === 'ku' ? leadership.highlights_ku : leadership.highlights_en).map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle className="w-4 h-4 text-[#e5be60] flex-shrink-0 mt-1" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CEO Portrait Visual Column */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-64 sm:w-72 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#c59d48]/40 shadow-2xl bg-gradient-to-t from-[#050811] via-[#0d162d] to-[#152347] p-2 group">
                {/* SVG Executive Portrait Art */}
                <svg
                  viewBox="0 0 300 400"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full object-cover rounded-xl"
                >
                  <defs>
                    <linearGradient id="suitGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#0f172a" />
                      <stop offset="100%" stopColor="#020617" />
                    </linearGradient>
                    <linearGradient id="tieGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#1e3a8a" />
                      <stop offset="100%" stopColor="#0f172a" />
                    </linearGradient>
                    <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#d4a373" />
                      <stop offset="100%" stopColor="#bc6c25" />
                    </linearGradient>
                  </defs>

                  {/* Studio Background Backdrop with ambient light */}
                  <rect width="300" height="400" fill="#080e1e" />
                  <circle cx="150" cy="160" r="110" fill="#1e293b" opacity="0.4" />
                  <circle cx="150" cy="140" r="70" fill="#c59d48" opacity="0.1" />

                  {/* Suit Shoulders & Torso */}
                  <path d="M40 400 L50 250 L110 200 L150 240 L190 200 L250 250 L260 400 Z" fill="url(#suitGrad)" />
                  {/* Left & Right Lapels */}
                  <path d="M110 200 L150 310 L125 310 L85 240 Z" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                  <path d="M190 200 L150 310 L175 310 L215 240 Z" fill="#1e293b" stroke="#334155" strokeWidth="1" />
                  {/* White Shirt Collar */}
                  <polygon points="125,200 150,250 175,200 160,190 150,195 140,190" fill="#f8fafc" />
                  {/* Tie */}
                  <polygon points="144,210 156,210 160,240 150,330 140,240" fill="url(#tieGrad)" />
                  {/* Gold Tie Clip */}
                  <line x1="143" y1="270" x2="157" y2="270" stroke="#e5be60" strokeWidth="2.5" />

                  {/* Neck */}
                  <rect x="135" y="160" width="30" height="40" fill="url(#skinGrad)" rx="4" />
                  {/* Head & Face Contour */}
                  <ellipse cx="150" cy="130" rx="38" ry="46" fill="url(#skinGrad)" />
                  {/* Well-Groomed Hair */}
                  <path d="M112 125 C112 85 130 75 150 75 C170 75 188 85 188 125 C185 110 175 95 150 95 C125 95 115 110 112 125 Z" fill="#0f172a" />
                  {/* Neat Beard / Goatee Outline */}
                  <path d="M125 135 C125 165 138 176 150 176 C162 176 175 165 175 135 C170 155 160 168 150 168 C140 168 130 155 125 135 Z" fill="#1e293b" opacity="0.85" />

                  {/* Gold Lapel Pin Badge */}
                  <circle cx="105" cy="245" r="5" fill="#e5be60" stroke="#fff" strokeWidth="0.5" />
                </svg>

                {/* Bottom Overlay Label */}
                <div className="absolute bottom-4 inset-x-4 p-3 rounded-xl bg-slate-950/90 backdrop-blur-md border border-[#c59d48]/40 text-center shadow-lg">
                  <span className="block font-bold text-white text-sm">
                    {leadership.name_en}
                  </span>
                  <span className="block text-[11px] font-semibold text-[#e5be60] uppercase tracking-wider">
                    CEO • KWÊXA GROUP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
