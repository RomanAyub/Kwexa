import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KwexaLogo } from '../brand/KwexaLogo';
import { NAV_ITEMS } from '../../data/statsData';
import { useLanguage } from '../../context/LanguageContext';
import { Menu, X, Phone, Globe, Database, ChevronDown } from 'lucide-react';

interface NavbarProps {
  onOpenSchemaModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSchemaModal }) => {
  const { language, setLanguage, isRtl, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Detect active section
      const sections = ['hero', 'about', 'divisions', 'departments', 'leadership', 'contact'];
      const scrollPos = window.scrollY + 180;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav py-3 shadow-2xl shadow-black/40'
          : 'bg-gradient-to-b from-[#050811]/90 via-[#050811]/60 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="flex items-center gap-2 group transition-opacity hover:opacity-95"
            aria-label="Kwexa Group Home"
          >
            <KwexaLogo size="sm" showText={true} />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1.5 2xl:gap-3" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const targetSection = item.href.replace('#', '');
              const isActive = activeSection === targetSection;

              return (
                <a
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`relative px-3 py-1.5 text-xs lg:text-sm font-medium tracking-wide rounded-md transition-all duration-200 ${
                    isActive
                      ? 'text-[#fce881] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  {t(item.label_ku, item.label_en)}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 inset-x-2 h-[2px] bg-gradient-to-r from-[#c59d48] via-[#fce881] to-[#c59d48] rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action Utilities (Language Switcher, Schema Inspector & Contact CTA) */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Switcher */}
            <button
              id="language-switcher-btn"
              onClick={() => setLanguage(language === 'ku' ? 'en' : 'ku')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c59d48]/25 bg-slate-900/60 text-xs font-semibold text-slate-200 hover:border-[#c59d48]/60 hover:bg-slate-800/80 transition-all duration-200 cursor-pointer"
              title={language === 'ku' ? 'Switch to English' : 'گۆڕین بۆ کوردی'}
            >
              <Globe className="w-3.5 h-3.5 text-[#e5be60]" />
              <span>{language === 'ku' ? 'English' : 'کوردی'}</span>
            </button>

            {/* Supabase Schema / Architecture modal trigger */}
            {onOpenSchemaModal && (
              <button
                id="db-schema-btn"
                onClick={onOpenSchemaModal}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-700/60 bg-slate-900/40 text-xs text-slate-300 hover:text-[#e5be60] hover:border-[#c59d48]/40 transition-all duration-200 cursor-pointer"
                title="View Supabase Architecture & SQL Migrations"
              >
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden xl:inline text-[11px] font-mono">Supabase</span>
              </button>
            )}

            {/* Primary Phone / Contact CTA */}
            <a
              id="nav-contact-cta"
              href="tel:+9647504215555"
              className="gold-gradient-btn flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold text-[#050811] shadow-lg shadow-amber-950/20 hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t('پەیوەندی بە دەستەوە بکە', 'Direct Call')}</span>
            </a>
          </div>

          {/* Mobile Menu & Language Toggle Bar */}
          <div className="flex xl:hidden items-center gap-2">
            {/* Quick Language Toggle on Mobile */}
            <button
              onClick={() => setLanguage(language === 'ku' ? 'en' : 'ku')}
              className="flex items-center gap-1 px-2 py-1 rounded-md border border-[#c59d48]/30 bg-slate-900/80 text-xs font-bold text-[#e5be60]"
              aria-label="Toggle language"
            >
              <Globe className="w-3 h-3" />
              <span>{language === 'ku' ? 'EN' : 'کوردی'}</span>
            </button>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/80 text-slate-200 hover:text-[#e5be60] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-[#070c18]/95 backdrop-blur-2xl border-b border-[#c59d48]/20 px-4 py-6 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="px-4 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800/80 hover:text-[#fce881] transition-colors flex items-center justify-between"
                >
                  <span>{t(item.label_ku, item.label_en)}</span>
                  <span className="text-xs text-[#c59d48]/60">→</span>
                </a>
              ))}

              <div className="pt-4 mt-2 border-t border-slate-800/80 flex flex-col gap-3">
                <a
                  href="tel:+9647504215555"
                  className="gold-gradient-btn flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-bold text-[#050811]"
                >
                  <Phone className="w-4 h-4" />
                  <span>+964 750 421 5555</span>
                </a>

                {onOpenSchemaModal && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenSchemaModal();
                    }}
                    className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-slate-700 bg-slate-800/50 text-xs text-slate-300"
                  >
                    <Database className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Supabase Schema & Settings</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
