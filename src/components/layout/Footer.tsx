import React from 'react';
import { SiteContent, SiteSettings, CompanyDivision } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { KwexaLogo } from '../brand/KwexaLogo';
import { NAV_ITEMS } from '../../data/statsData';
import { Phone, Mail, MapPin, Globe, ArrowUp, ShieldCheck } from 'lucide-react';

interface FooterProps {
  content: SiteContent['footer'];
  settings: SiteSettings;
  divisions: CompanyDivision[];
}

export const Footer: React.FC<FooterProps> = ({ content, settings, divisions }) => {
  const { language, setLanguage, isRtl, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="main-footer" className="bg-[#03060d] border-t border-[#c59d48]/20 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 start-1/2 -translate-x-1/2 w-3/4 h-32 bg-[#c59d48]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-slate-800/80">
          {/* Brand & Slogan Column */}
          <div className="lg:col-span-4 flex flex-col items-start text-start">
            <KwexaLogo size="md" showText={true} />
            <p className="mt-4 text-xs sm:text-sm text-slate-400 font-light leading-relaxed max-w-sm">
              {t(content.about_snippet_ku, content.about_snippet_en)}
            </p>

            <div className="mt-6 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#e5be60]" />
              <span>{t('دامەزراوە لە ساڵی ٢٠٢١ لە هەولێر', 'Established in 2021 | Erbil, Kurdistan')}</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 text-start">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#fce881] mb-4">
              {t(content.quick_links_ku, content.quick_links_en)}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className="hover:text-[#fce881] transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-[#c59d48]/50">›</span>
                    <span>{t(item.label_ku, item.label_en)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 8 Divisions List */}
          <div className="lg:col-span-2 text-start">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#fce881] mb-4">
              {t(content.divisions_title_ku, content.divisions_title_en)}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              {divisions.slice(0, 6).map((div) => (
                <li key={div.id}>
                  <a
                    href="#divisions"
                    onClick={(e) => scrollToSection(e, '#divisions')}
                    className="hover:text-[#fce881] transition-colors"
                  >
                    {t(div.name_ku, div.name_en)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3 text-start">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#fce881] mb-4">
              {t(content.contact_title_ku, content.contact_title_en)}
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <a
                href={`tel:${settings.phone}`}
                className="flex items-center gap-2.5 hover:text-[#fce881] transition-colors dir-ltr justify-start sm:justify-start"
              >
                <Phone className="w-4 h-4 text-[#e5be60] flex-shrink-0" />
                <span className="font-mono">{settings.phone}</span>
              </a>

              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2.5 hover:text-[#fce881] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#e5be60] flex-shrink-0" />
                <span className="truncate">{settings.email}</span>
              </a>

              <div className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-[#e5be60] flex-shrink-0 mt-0.5" />
                <span>
                  {t(
                    'شەقامی گوڵان ١٢١ بەختیاری، هەولێر',
                    settings.address
                  )}
                </span>
              </div>
            </div>

            {/* Language Switcher in Footer */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => setLanguage(language === 'ku' ? 'en' : 'ku')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-800 hover:border-[#c59d48]/40 bg-slate-900/60 text-xs font-semibold text-slate-300 hover:text-[#fce881] transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#e5be60]" />
                <span>{language === 'ku' ? 'English Version' : 'وەشانی کوردی'}</span>
              </button>

              <button
                onClick={scrollToTop}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-[#fce881] hover:border-[#c59d48]/40 transition-colors"
                aria-label="Scroll to Top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center sm:text-start">
          <div>
            © {new Date().getFullYear()} {t(content.rights_ku, content.rights_en)}
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>Erbil • Kurdistan Region • Iraq</span>
            <span>•</span>
            <span className="font-mono text-[#d4af55]">Hawkar H. K. Rasul (CEO)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
