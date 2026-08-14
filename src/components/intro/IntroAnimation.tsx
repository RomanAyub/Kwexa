import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KwexaLogo } from '../brand/KwexaLogo';
import { useLanguage } from '../../context/LanguageContext';

interface IntroAnimationProps {
  onComplete: () => void;
}

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const { language } = useLanguage();
  const [phase, setPhase] = useState<'reveal' | 'expand' | 'transitioning' | 'done'>('reveal');

  useEffect(() => {
    // Check if user has reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    // Step 1: Reveal logo & glow
    const t1 = setTimeout(() => {
      setPhase('expand');
    }, 700);

    // Step 2: Smooth transition toward navbar position
    const t2 = setTimeout(() => {
      setPhase('transitioning');
    }, 1800);

    // Step 3: Complete intro and unmount overlay
    const t3 = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 2400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        id="intro-animation-overlay"
        initial={{ opacity: 1 }}
        animate={{
          opacity: phase === 'transitioning' ? 0 : 1,
        }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#050811] overflow-hidden pointer-events-none"
      >
        {/* Subtle Background Radial Gold Flare */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-gradient-to-br from-[#c59d48]/15 via-[#c59d48]/5 to-transparent blur-3xl pointer-events-none" />

        {/* Outer Circular Pulse Rings */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{
            scale: phase === 'expand' ? 1.25 : 1,
            opacity: phase === 'expand' ? 0.3 : 0.6,
          }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          className="absolute w-80 h-80 rounded-full border border-[#c59d48]/20"
        />
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{
            scale: phase === 'expand' ? 1.5 : 0.9,
            opacity: phase === 'expand' ? 0.15 : 0.4,
          }}
          transition={{ duration: 1.6, ease: 'easeOut', delay: 0.1 }}
          className="absolute w-96 h-96 rounded-full border border-[#e5be60]/15"
        />

        {/* Central Logo Container */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 15 }}
          animate={{
            scale: phase === 'transitioning' ? 0.4 : 1,
            y: phase === 'transitioning' ? -220 : 0,
            opacity: phase === 'transitioning' ? 0.2 : 1,
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center justify-center text-center z-10 px-6"
        >
          <KwexaLogo
  size="hero"
  showText={false}
  id="intro-logo"
  className="scale-[0.75] sm:scale-100 lg:scale-[1.15]"
/>

          {/* <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-6 flex flex-col items-center"
          >
            <h1 className="text-3xl sm:text-4xl font-cinzel font-bold gold-gradient-text tracking-[0.25em] drop-shadow-md">
              KWÊXA GROUP
            </h1>
            <p className="mt-2 text-sm sm:text-base font-kurdish text-[#d4af55] tracking-widest opacity-90">
              {language === 'ku' ? 'كوێخا گرووپ • هێزێکە لە یەکگرتن و سەرکەوتن' : 'Strength in Unity & Corporate Excellence'}
            </p>
          </motion.div> */}

          {/* Golden Horizontal Accent Line */}
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 140, opacity: 0.8 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-[#e5be60] to-transparent mt-4"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
