import React, { useState, useEffect } from 'react';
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

export default function App() {
  return (
    <LanguageProvider>
      <MainAppContent />
    </LanguageProvider>
  );
}
