import React from 'react';
import { StatisticItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { Users, Briefcase, Award, Sparkles } from 'lucide-react';

interface StatsBarProps {
  stats: StatisticItem[];
}

export const StatsBar: React.FC<StatsBarProps> = ({ stats }) => {
  const { language, t } = useLanguage();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'users':
        return <Users className="w-6 h-6 text-[#e5be60]" />;
      case 'briefcase':
        return <Briefcase className="w-6 h-6 text-[#e5be60]" />;
      case 'award':
        return <Award className="w-6 h-6 text-[#e5be60]" />;
      case 'star':
      default:
        return <Sparkles className="w-6 h-6 text-[#e5be60]" />;
    }
  };

  return (
    <div id="statistics-bar" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 relative z-20">
      <div className="luxury-card rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl shadow-black/80 border border-[#c59d48]/25 backdrop-blur-xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-slate-800/80">
          {stats.map((stat, index) => {
            const isWord =
  language === 'ku'
    ? stat.value_ku === 'سەرکەوتن'
    : stat.value_en === 'Success';

            return (
              <div
                key={stat.id || index}
                id={`stat-item-${stat.id}`}
                className={`flex items-center gap-4 pt-4 sm:pt-0 ${
                  index > 0 ? 'sm:px-4 lg:px-6' : 'sm:pe-4 lg:pe-6'
                }`}
              >
                {/* Circular Gold Crest Icon */}
                <div className="flex-shrink-0 w-13 h-13 rounded-2xl bg-gradient-to-br from-amber-500/20 via-amber-900/20 to-slate-900 border border-[#c59d48]/30 flex items-center justify-center shadow-inner">
                  {getIcon(stat.icon)}
                </div>

                {/* Text Content */}
                <div className="flex flex-col">
                  <span
                    className={`font-bold gold-gradient-text tracking-tight ${
                      isWord ? 'text-2xl sm:text-3xl font-kurdish' : 'text-3xl sm:text-4xl font-outfit'
                    }`}
                  >
                   {language === 'ku' ? stat.value_ku : stat.value_en}
                  </span>
                  <span className="text-sm font-semibold text-slate-200 mt-0.5">
                    {t(stat.label_ku, stat.label_en)}
                  </span>
                  {(stat.sublabel_ku || stat.sublabel_en) && (
                    <span className="text-xs text-slate-400 font-light mt-0.5">
                      {t(stat.sublabel_ku || '', stat.sublabel_en || '')}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
