import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { IntroAnimation } from './components/intro/IntroAnimation';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { DivisionsSection } from './components/sections/DivisionsSection';
import { DepartmentsSection } from './components/sections/DepartmentsSection';
import { CeoSection } from './components/sections/CeoSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { SupabaseSchemaModal } from './components/modals/SupabaseSchemaModal';
import { fetchSiteData } from './services/contentService';
import { SiteContent, SiteSettings, StatisticItem, CompanyDivision, KeyDepartment, LeadershipInfo } from './types';
import { INITIAL_CONTENT, INITIAL_SETTINGS, INITIAL_LEADERSHIP } from './data/initialContent';
import { INITIAL_STATS } from './data/statsData';
import { INITIAL_DIVISIONS } from './data/divisionsData';
import { INITIAL_DEPARTMENTS } from './data/departmentsData';

const MainAppContent: React.FC = () => {
  const { language } = useLanguage();
  const [introFinished, setIntroFinished] = useState(false);
  const [schemaModalOpen, setSchemaModalOpen] = useState(false);
  const [preselectedDivision, setPreselectedDivision] = useState('');

  const [siteData, setSiteData] = useState<{
    settings: SiteSettings;
    content: SiteContent;
    stats: StatisticItem[];
    divisions: CompanyDivision[];
    departments: KeyDepartment[];
    leadership: LeadershipInfo;
    isLive: boolean;
  }>({
    settings: INITIAL_SETTINGS,
    content: INITIAL_CONTENT,
    stats: INITIAL_STATS,
    divisions: INITIAL_DIVISIONS,
    departments: INITIAL_DEPARTMENTS,
    leadership: INITIAL_LEADERSHIP,
    isLive: false,
  });

  useEffect(() => {
    fetchSiteData().then((data) => {
      setSiteData(data);
    });
  }, []);

  function t(arg0: string, arg1: string): React.ReactNode {
    throw new Error('Function not implemented.');
  }

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 selection:bg-[#c59d48] selection:text-[#050811] relative">
      {/* Cinematic Logo Opening Animation */}
      {!introFinished && (
        <IntroAnimation onComplete={() => setIntroFinished(true)} />
      )}

      {/* Main Luxury Sticky Navbar */}
      <Navbar onOpenSchemaModal={() => setSchemaModalOpen(true)} />

      {/* Main Corporate Page Flow */}
      <main id="main-content">
        {/* Hero Section & Statistics */}
        <HeroSection content={siteData.content.hero} stats={siteData.stats} />

        {/* About Section */}
        <AboutSection content={siteData.content.about} />

        {/* 8 Company Divisions */}
        <DivisionsSection
          divisions={siteData.divisions}
          onSelectDivision={(divName) => setPreselectedDivision(divName)}
        />

        {/* 4 Core Internal Departments */}
        <DepartmentsSection departments={siteData.departments} />

        {/* CEO & Leadership */}
        <CeoSection leadership={siteData.leadership} />
        {/* Our Logo Section */}
<div id="our-logo" className="py-20 px-6 text-center">

  {/* Title */}
  <h2 className="text-4xl font-bold text-[#e5be60] mb-12">
    {language === 'ku' ? 'لۆگۆی ئێمە' : 'Our Logo'}
  </h2>

  {/* Single Flip Card */}
  <div className="flex justify-center">

    <LogoFlipCard
      language={language}
    />

  </div>

</div>
        {/* Direct Contact & Inquiries */}
        <ContactSection
          content={siteData.content.contact}
          settings={siteData.settings}
          divisions={siteData.divisions}
          preselectedDivision={preselectedDivision}
        />
      </main>

      {/* Corporate Footer */}
      <Footer
        content={siteData.content.footer}
        settings={siteData.settings}
        divisions={siteData.divisions}
      />

      {/* Supabase Schema & SQL Migration Modal */}
      <SupabaseSchemaModal
        isOpen={schemaModalOpen}
        onClose={() => setSchemaModalOpen(false)}
      />
    </div>
  );
};
interface LogoFlipCardProps {
  language: string;
}

function LogoFlipCard({ language }: LogoFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className="w-full max-w-[650px] h-[520px] cursor-pointer"
      style={{ perspective: '1400px' }}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className={`
          relative
          w-full
          h-full
          transition-transform
          duration-700
          ease-in-out
          [transform-style:preserve-3d]
          ${isFlipped ? '[transform:rotateY(180deg)]' : ''}
        `}
      >

        {/* ================= FRONT - LOGO 1 ================= */}
        <div
          className="
            absolute
            inset-0
            rounded-3xl
            border
            border-[#e5be60]/30
            bg-[#0b1222]
            p-6
            sm:p-8
            shadow-2xl
            [backface-visibility:hidden]
            flex
            items-center
            justify-center
            
          "
        >

          {/* ئەمە container ـی ناوخۆیە */}
          <div
            className="
              w-full
              h-full
              flex
              flex-col
              items-center
              justify-center
            "
          >

            {/* Logo */}
            <img
              src="https://yjlxobyuacukjqomudxw.supabase.co/storage/v1/object/public/our-logo/our-logo1.jpg"
              alt={
                language === 'ku'
                  ? 'لۆگۆی یەکەم'
                  : 'First Logo'
              }
              className="
                w-full
                max-h-[390px]
                lg:max-h-[330px]
                object-contain
                rounded-2xl
                flex-shrink-0
              "
            />

            {/* Button */}
            {!isFlipped && (
  <div
    className="
  absolute
  bottom-6
  left-1/2
  -translate-x-1/2
  px-6
  py-2.5
  rounded-full
  bg-[#050811]/90
  border
  border-[#e5be60]/40
  text-[#e5be60]
  text-sm
  shadow-lg
  backdrop-blur-sm
  z-10
  whitespace-nowrap
"
  >
    {language === 'ku' ? 'کلیک بکە' : 'Click to flip'}
  </div>
)}

          </div>
        </div>


        {/* ================= BACK - LOGO 2 ================= */}
        <div
          className="
            absolute
            inset-0
            rounded-3xl
            border
            border-[#e5be60]/30
            bg-[#0b1222]
            p-6
            sm:p-8
            shadow-2xl
            [backface-visibility:hidden]
            [transform:rotateY(180deg)]
            flex
            items-center
            justify-center
          "
        >

          {/* ئەمەش هەمان container ـە */}
          <div
            className="
              w-full
              h-full
              flex
              flex-col
              items-center
              justify-center
            "
          >

            {/* Logo 2 */}
            <img
              src="https://yjlxobyuacukjqomudxw.supabase.co/storage/v1/object/public/our-logo/our-logo2.png"
              alt={
                language === 'ku'
                  ? 'لۆگۆی دووەم'
                  : 'Second Logo'
              }
              className="
                w-full
                max-h-[390px]
                lg:max-h-[330px]
                object-contain
                rounded-2xl
                flex-shrink-0
              "
            />

            {isFlipped && (
  <div
    className="
  absolute
  bottom-6
  left-1/2
  -translate-x-1/2
  px-6
  py-2.5
  rounded-full
  bg-[#050811]/90
  border
  border-[#e5be60]/40
  text-[#e5be60]
  text-sm
  shadow-lg
  backdrop-blur-sm
  z-10
  whitespace-nowrap
"
  >
    {language === 'ku'
      ? 'کلیک بکە'
      : 'Click to flip back'}
  </div>
)}

          </div>
        </div>

      </div>
    </div>
  );
}
export default function App() {
  return (
    <LanguageProvider>
      <MainAppContent />
    </LanguageProvider>
  );
}
