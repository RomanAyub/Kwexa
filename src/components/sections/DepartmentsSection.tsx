import React from 'react';
import { KeyDepartment } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Landmark, Globe2, Target, Users2, Check, ArrowRight, ArrowLeft } from 'lucide-react';

interface DepartmentsSectionProps {
  departments: KeyDepartment[];
}

export const DepartmentsSection: React.FC<DepartmentsSectionProps> = ({ departments }) => {
  const { language, isRtl, t } = useLanguage();

  const getDeptIcon = (iconName: string) => {
    switch (iconName) {
      case 'finance':
        return <Landmark className="w-7 h-7 text-[#e5be60]" />;
      case 'globe':
        return <Globe2 className="w-7 h-7 text-[#e5be60]" />;
      case 'target':
        return <Target className="w-7 h-7 text-[#e5be60]" />;
      case 'sales':
      default:
        return <Users2 className="w-7 h-7 text-[#e5be60]" />;
    }
  };

  return (
    <section id="departments" className="py-20 lg:py-28 relative overflow-hidden bg-gradient-to-b from-[#050811] via-[#081024] to-[#050811]">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-950/30 border border-[#c59d48]/30 text-xs font-semibold text-[#fce881] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e5be60]" />
            <span>{t('پێکهاتەی کارگێڕی و بازرگانی', 'Core Group Operations')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-kurdish text-white tracking-tight">
            <span className="gold-gradient-text">
              {t('بەشە گرنگەکان', 'Core Internal Departments')}
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-light max-w-2xl mx-auto">
            {t(
              'دەستەی کارگێڕی، هاوردەکردنی جیهانی، لێکۆڵینەوەی بازاڕ و تۆڕی فرۆشتنی کوێخا گروپ',
              'The administrative engine, cross-border logistics, market analytics, and representative field force behind Kwêxa Group'
            )}
          </p>
        </div>

        {/* 4 Departments Grid (4 Columns matching reference design) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {departments.map((dept, index) => {
            return (
              <div
                key={dept.id}
                id={`dept-card-${dept.slug}`}
                className="luxury-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#c59d48]/60 hover:shadow-2xl hover:shadow-black/70 hover:-translate-y-1"
              >
                <div>
                  {/* Icon Header */}
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/15 via-slate-900 to-slate-950 border border-[#c59d48]/30 flex items-center justify-center shadow-lg">
                      {getDeptIcon(dept.icon)}
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="text-center pb-4 border-b border-slate-800">
                    <h3 className="text-lg font-bold text-white font-kurdish">
                      {t(dept.title_ku, dept.title_en)}
                    </h3>
                    {dept.subtitle_ku && (
                      <p className="text-xs text-[#d4af55] font-medium mt-1">
                        {t(dept.subtitle_ku, dept.subtitle_en || '')}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-xs sm:text-sm text-slate-300 text-center leading-relaxed font-light">
                    {t(dept.description_ku, dept.description_en)}
                  </p>

                  {/* Responsibilities Checklist */}
                  {dept.responsibilities_ku && dept.responsibilities_ku.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-slate-800/80">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#d4af55] block mb-2 text-start">
                        {t('ئەرک و تایبەتمەندییەکان:', 'Key Responsibilities:')}
                      </span>
                      <ul className="space-y-1.5 text-start">
                        {(language === 'ku' ? dept.responsibilities_ku : dept.responsibilities_en).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                            <Check className="w-3.5 h-3.5 text-[#e5be60] flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Bottom Highlight Indicator */}
                <div className="mt-6 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-[#e5be60]/80">
                  <span>KWÊXA GROUP</span>
                  <span>0{index + 1}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
