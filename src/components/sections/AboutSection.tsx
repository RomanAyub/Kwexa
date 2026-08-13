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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Wall Graphic Column */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-[#c59d48]/30 shadow-2xl bg-gradient-to-b from-[#0b1329] to-[#050811] p-6 sm:p-8">
              {/* Subtle architectural vertical panelling */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c59d48_1px,transparent_1px)] [background-size:16px_16px]" />

              {/* Embossed Wall Logo */}
              <div className="relative z-10 flex flex-col items-center justify-center py-6 border-b border-slate-800/80">
                <div className="p-4 rounded-full bg-slate-900/80 border border-[#c59d48]/40 shadow-2xl">
                  <KwexaLogo size="lg" showText={false} id="about-wall-logo" />
                </div>
                <h3 className="mt-4 font-cinzel font-bold gold-gradient-text text-xl tracking-[0.2em]">
                  KWÊXA GROUP
                </h3>
                <span className="text-xs uppercase tracking-[0.3em] text-[#d4af55] font-semibold">
                  ESTABLISHED 2021
                </span>
              </div>

              {/* The "KWÊXA" Linguistic Definition Plaque */}
              <div className="relative z-10 mt-6 p-5 rounded-xl bg-gradient-to-r from-amber-950/30 via-slate-900/60 to-amber-950/20 border border-[#c59d48]/35">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#fce881]">
                  <span className="w-2 h-2 rounded-full bg-[#e5be60]" />
                  <span>{t('واتای ووشەی (کوێخا)', 'Etymology & Meaning of "KWÊXA"')}</span>
                </div>
                <p className="mt-3 text-sm text-slate-200 leading-relaxed font-kurdish">
                  {t(content.quote_meaning_ku, content.quote_meaning_en)}
                </p>
              </div>

              {/* Operational Pillars Badge */}
              <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 text-xs text-slate-300">
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/50 border border-slate-800">
                  <Zap className="w-4 h-4 text-[#e5be60]" />
                  <span>{t('هێزی گەنجان', 'Youth Force')}</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/50 border border-slate-800">
                  <ShieldCheck className="w-4 h-4 text-[#e5be60]" />
                  <span>{t('کوالیتی بەرز', 'High Quality')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col text-start">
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
