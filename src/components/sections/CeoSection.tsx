import React from 'react';
import { LeadershipInfo } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Award, Shield, CheckCircle, Sparkles } from 'lucide-react';
import signature from '../../../signature.png';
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

          <div className="grid grid-cols-1 gap-8 items-center relative z-10">
            {/* Leadership Text & Signature Column */}
            <div className="flex flex-col items-center text-center w-full max-w-5xl mx-auto">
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
                <span
  className={`text-3xl sm:text-4xl lg:text-5xl text-[#e5be60] drop-shadow-md select-none ${
    language === 'ku' ? 'font-kurdish' : 'font-sans'
  }`}
>
  {t('هاوکار حسن کوێخا', 'Hawkar H.K Rasul')}
</span>
{/* Signature Image */}
<div className="mt-4 flex justify-center">
  <img
    src={signature}
    alt="Hawkar H.K Rasul Signature"
    className="
      w-[180px]
      sm:w-[220px]
      md:w-[260px]
      h-auto
      object-contain
      opacity-95
      drop-shadow-lg
    "
  />
</div>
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

            
          </div>
        </div>
      </div>
    </section>
  );
};
