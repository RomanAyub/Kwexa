import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KwexaLogo } from '../brand/KwexaLogo';
import { NAV_ITEMS } from '../../data/statsData';
import { useLanguage } from '../../context/LanguageContext';
import { Menu, X, Phone, Globe,  ChevronDown } from 'lucide-react';

interface NavbarProps {
  onOpenSchemaModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const { language, setLanguage, isRtl, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Detect active section
      const sections = ['hero', 'about', 'divisions', 'departments', 'leadership',  'our-logo', 'contact'];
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

  const scrollToSection = (
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string
) => {
  e.preventDefault();

  const targetId = href.replace('#', '');

  // داخستنی Drawer
  setMobileMenuOpen(false);

  // دوای داخستنی Drawer، بچۆ بۆ Section ـەکە
  setTimeout(() => {
    const element = document.getElementById(targetId);

    if (!element) return;

    const navbarHeight = 90;

    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: elementPosition - navbarHeight,
      behavior: 'smooth',
    });
  }, 100);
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
          {/* Brand Logo + Company Name */}
<a
  href="#hero"
  onClick={(e) => scrollToSection(e, '#hero')}
  className="
    flex
    items-center
    gap-3
    sm:gap-4
    group
    transition-opacity
    hover:opacity-95
    min-w-0
  "
  aria-label="Kwêxa Group"
>
  {/* Logo */}
  <div className="shrink-0">
    <KwexaLogo size="lg" showText={false} />
  </div>

  
</a>
{/* Center Company Info + Actions */}
<div className="absolute left-1/2 -translate-x-1/2 w-max flex items-center justify-center gap-3">

  {/* Company Name */}
  <div className="flex flex-col items-center justify-center text-center">
    {language === 'ku' ? (
      <>
        <span
          className="
            text-[#fce881]
            font-kurdish
            font-bold
            text-[13px]
            sm:text-base
            md:text-lg
            leading-tight
            whitespace-nowrap
          "
        >
          گروپی کۆمپانیاکانی کوێخا
        </span>

        <span
          className="
            text-slate-300
            font-kurdish
            text-[11px]
            sm:text-sm
            md:text-base
            leading-tight
            mt-1
            whitespace-nowrap
          "
        >
          بۆ بازرگانی گشتی سنوردار
        </span>
      </>
    ) : (
      <>
        <span
          className="
            text-[#fce881]
            font-sans
            font-semibold
            text-[13px]
            sm:text-base
            md:text-lg
            leading-tight
            whitespace-nowrap
          "
        >
          Kwêxa Group Companies
        </span>

        <span
          className="
            text-slate-300
            font-sans
            text-[11px]
            sm:text-sm
            md:text-base
            leading-tight
            mt-1
            whitespace-nowrap
          "
        >
          for General Trading Ltd
        </span>
      </>
    )}
  </div>

  {/* Language + Contact */}
  <div className="flex items-center gap-3">

    {/* Language */}
    <button
  id="language-switcher-btn"
  onClick={() => setLanguage(language === 'ku' ? 'en' : 'ku')}
  className="
    flex
    items-center
    justify-center
    p-2
    rounded-lg
    border
    border-[#c59d48]/25
    bg-slate-900/60
    text-slate-200
    hover:border-[#c59d48]/60
    hover:bg-slate-800/80
    transition-all
    duration-200
    cursor-pointer
  "
  title={language === 'ku' ? 'Switch to English' : 'گۆڕین بۆ کوردی'}
>
  <Globe className="w-4 h-4 text-[#e5be60]" />
</button>

    {/* Contact */}
    <a
      id="nav-contact-cta"
      href="tel:+9647504215555"
      className="
  hidden
  lg:flex
  gold-gradient-btn
  items-center
  gap-2
  px-4
  py-2
  rounded-lg
  text-xs
  font-bold
  text-[#050811]
  shadow-lg
  shadow-amber-950/20
  hover:scale-[1.02]
  active:scale-[0.98]
  transition-transform
"
    >
      <Phone className="w-3.5 h-3.5" />

      <span>
        {t('پەیوەندی بکە', 'Direct Call')}
      </span>
    </a>

  </div>

</div>

          {/* Desktop Navigation Links */}
          <nav className="hidden" aria-label="Main Navigation">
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
          

          {/* Mobile Menu & Language Toggle Bar */}
          <div className="flex items-center gap-2">
            {/* Quick Language Toggle on Mobile */}
            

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
className=" relative z-50 pointer-events-auto max-h-[calc(100vh-80px)] overflow-y-auto bg-[#070c18]/95 backdrop-blur-3xl border-b border-[#c59d48]/20 px-4 py-6 shadow-2xl"          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                 key={item.id}
                 href={item.href}
 onClick={(e) => scrollToSection(e, item.href)}
   className="relative z-50 pointer-events-auto px-4 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-slate-800/80 hover:text-[#fce881] transition-colors flex items-center justify-between "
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

  <span dir="ltr" className="font-sans">
    +964 750 421 5555
  </span>
</a>

                {/* {onOpenSchemaModal && (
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
                )} */}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
