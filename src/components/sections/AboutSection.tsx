import React from 'react';
import { SiteContent } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { KwexaLogo } from '../brand/KwexaLogo';
import { CheckCircle2, Building, ShieldCheck, Zap } from 'lucide-react';

interface AboutSectionProps {
  content: SiteContent['about'];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ content }) => {
  const { language, t } = useLanguage();

  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden bg-slate-950/40">
      {/* Background Gradients */}
      <div className="absolute top-1/2 -start-60 w-96 h-96 rounded-full bg-[#c59d48]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Visual Wall Graphic Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-12 flex flex-col text-start">
            {/* Section Header */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-950/30 border border-[#c59d48]/30 text-xs font-semibold text-[#fce881] w-fit mb-3">
              <Building className="w-3.5 h-3.5 text-[#e5be60]" />
              <span>{t('دەربارەی کۆمپانیا', 'Corporate Profile')}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold font-kurdish text-white tracking-tight">
              <span className="gold-gradient-text">{t(content.title_ku, content.title_en)}</span>
            </h2>

            {/* Paragraph 1 */}
            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed font-light">
              {t(content.paragraph1_ku, content.paragraph1_en)}
            </p>

            {/* Paragraph 2 */}
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed font-light">
              {t(content.paragraph2_ku, content.paragraph2_en)}
            </p>

            {/* Paragraph 3 */}
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed font-light">
              {t(content.paragraph3_ku, content.paragraph3_en)}
            </p>

            {/* Key Fact Badges */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <CheckCircle2 className="w-5 h-5 text-[#e5be60] flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-200 font-medium">
                  {t('٨ گروپی کۆمپانیای سەربەخۆ لەژێر یەک دەستەی کارگێڕی', '8 Independent Divisions Under Unified Executive Direction')}
                </span>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <CheckCircle2 className="w-5 h-5 text-[#e5be60] flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-200 font-medium">
                  {t('دەستەی بەڕێوەبردن لە ١٠ ئەندامی تایبەتمەند', '10-Member Strategic Executive Leadership Board')}
                </span>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <CheckCircle2 className="w-5 h-5 text-[#e5be60] flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-200 font-medium">
                  {t('١٢٧+ کارمەندی بەتوانا بە پشتبەستن بە هێزی گەنج', '127+ Specialists Powered by Energetic Youth Talent')}
                </span>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <CheckCircle2 className="w-5 h-5 text-[#e5be60] flex-shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-200 font-medium">
                  {t('پابەندبوون بە بەردەوامی، متمانە و بەرزترین کوالیتی', 'Committed to Continuity, Trust & Enduring Excellence')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
