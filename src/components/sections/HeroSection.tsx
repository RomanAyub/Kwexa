import React from 'react';
import { motion } from 'motion/react';
import { SiteContent, StatisticItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { HqBuildingIllustration } from '../brand/HqBuildingIllustration';
import { StatsBar } from './StatsBar';
import { ArrowLeft, ArrowRight, Building2, Sparkles, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  content: SiteContent['hero'];
  stats: StatisticItem[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content, stats }) => {
  const { language, isRtl, t } = useLanguage();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-28 sm:pt-36 pb-16 lg:pb-24 overflow-hidden">
      {/* Background Atmosphere Lights */}
      <div className="absolute top-1/4 -start-40 w-96 h-96 rounded-full bg-[#c59d48]/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -end-40 w-[500px] h-[500px] rounded-full bg-blue-900/15 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-start"
          >
            {/* Top Brand Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-[#c59d48]/35 text-xs font-semibold text-[#fce881] shadow-lg mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#e5be60]" />
              <span>{t(content.badge_ku, content.badge_en)}</span>
              <span className="w-1 h-1 rounded-full bg-[#c59d48]" />
              <span className="text-slate-300 font-normal">
                {t(content.established_ku, content.established_en)}
              </span>
            </div>

            {/* Main Kurdish Headline */}
            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.25] sm:leading-[1.2]">
              <span className="block font-kurdish text-4xl sm:text-5xl xl:text-6xl gold-gradient-text drop-shadow-sm mb-2">
                {t(content.title_ku, content.title_en)}
              </span>
              <span className="block text-slate-100 font-kurdish text-2xl sm:text-4xl xl:text-5xl font-semibold">
                {t(content.slogan_ku, content.slogan_en)}
              </span>
            </h1>

            {/* Establishment Subtitle Pill */}
            <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#d4af55] bg-amber-950/20 border-s-2 border-[#c59d48] px-3 py-1.5 rounded-e-md">
              <ShieldCheck className="w-4 h-4 text-[#e5be60] flex-shrink-0" />
              <span>{t(content.established_ku, content.established_en)}</span>
            </div>

            {/* Supporting Description Paragraph */}
            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-light">
              {t(content.description_ku, content.description_en)}
            </p>

            {/* Action CTAs */}
            <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 w-full sm:w-auto">
              {/* Primary CTA - About Us */}
              <button
                id="hero-cta-about"
                onClick={() => scrollTo('about')}
                className="gold-gradient-btn flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-xl text-sm sm:text-base font-bold text-[#050811] shadow-xl shadow-amber-950/30 cursor-pointer w-full sm:w-auto"
              >
                <span>{t(content.cta_about_ku, content.cta_about_en)}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              {/* Secondary CTA - Explore Divisions */}
              <button
                id="hero-cta-divisions"
                onClick={() => scrollTo('divisions')}
                className="flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-[#c59d48]/50 transition-all duration-300 cursor-pointer w-full sm:w-auto"
              >
                <Building2 className="w-4 h-4 text-[#e5be60]" />
                <span>{t(content.cta_divisions_ku, content.cta_divisions_en)}</span>
              </button>
            </div>
          </motion.div>

          {/* Headquarters Illustration Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <HqBuildingIllustration />
          </motion.div>
        </div>
      </div>

      {/* Statistics Bar Overlay */}
      <StatsBar stats={stats} />
    </section>
  );
};
