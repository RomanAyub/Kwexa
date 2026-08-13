import React, { useState } from 'react';
import { CompanyDivision } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { DivisionLogo } from '../brand/DivisionLogos';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';

interface DivisionsSectionProps {
  divisions: CompanyDivision[];
  onSelectDivision?: (divisionName: string) => void;
}

export const DivisionsSection: React.FC<DivisionsSectionProps> = ({ divisions, onSelectDivision }) => {
  const { language, isRtl, t } = useLanguage();
  const [selectedDivision, setSelectedDivision] = useState<CompanyDivision | null>(null);

  const handleInquire = (div: CompanyDivision) => {
    setSelectedDivision(div);
    if (onSelectDivision) {
      onSelectDivision(language === 'ku' ? div.name_ku : div.name_en);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="divisions" className="py-20 lg:py-28 relative overflow-hidden bg-[#070c18]/80">
      {/* Background Accent glow */}
      <div className="absolute top-1/3 -end-40 w-96 h-96 rounded-full bg-[#c59d48]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/30 border border-[#c59d48]/30 text-xs font-semibold text-[#fce881] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#e5be60]" />
            <span>{t('کۆمپانیاکانی گرووپ', 'Group Portfolio')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-kurdish text-white tracking-tight">
            <span className="gold-gradient-text">
              {t('بەشە كۆمپانیاكان', 'Company Divisions')}
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-light">
            {t(
              '٨ بەشی سەرەکی و هەمەچەشن کە لەژێر سەرپەرشتی کوێخا گروپ بە بەرزترین کوالیتی خزمەت دەکەن',
              '8 distinct commercial divisions delivering specialized enterprise excellence across diverse market sectors'
            )}
          </p>
        </div>

        {/* 8 Divisions Grid (Matching reference layout: 4 columns on desktop, 2 on tablet/mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {divisions.map((division) => {
            return (
              <div
                key={division.id}
                id={`division-card-${division.slug}`}
                className="group relative bg-slate-900/60 hover:bg-slate-850 border border-slate-800 hover:border-[#c59d48]/50 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-black/60 hover:-translate-y-1 backdrop-blur-sm"
              >
                {/* Number Badge (Corner Tag) */}
                <div className="absolute top-4 start-4 w-7 h-7 rounded-lg bg-amber-500/15 border border-[#c59d48]/40 flex items-center justify-center text-xs font-bold text-[#fce881]">
                  {division.number}
                </div>

                <div>
                  {/* Division Emblem Logo */}
                  <div className="flex items-center justify-center pt-2 pb-5">
                    <div className="w-20 h-20 rounded-2xl bg-slate-950/80 border border-slate-800 group-hover:border-[#c59d48]/40 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-inner">
                      <DivisionLogo name={division.icon_name} size={54} />
                    </div>
                  </div>

                  {/* Division Titles */}
                  <div className="text-center mt-1">
                    <h3 className="text-lg sm:text-xl font-bold text-white font-kurdish group-hover:text-[#fce881] transition-colors">
                      {t(division.name_ku, division.name_en)}
                    </h3>
                    <p className="text-xs font-semibold text-[#d4af55] mt-1 tracking-wide">
                      {t(division.subtitle_ku, division.subtitle_en)}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-xs sm:text-sm text-slate-300 text-center leading-relaxed font-light line-clamp-3">
                    {t(division.description_ku, division.description_en)}
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => handleInquire(division)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-slate-800/50 hover:bg-[#c59d48] text-xs font-semibold text-slate-300 hover:text-[#050811] transition-all duration-200 cursor-pointer"
                  >
                    <span>{t('پەیوەندی بەم بەشەوە', 'Inquire with Division')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
