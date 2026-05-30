'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Preloader from '@/components/portfolio/Preloader';
import Nav from '@/components/portfolio/Nav';
import Hero from '@/components/portfolio/Hero';
import Marquee from '@/components/portfolio/Marquee';
import About from '@/components/portfolio/About';
import Skills from '@/components/portfolio/Skills';
import Experience from '@/components/portfolio/Experience';
import Education from '@/components/portfolio/Education';
import Contact from '@/components/portfolio/Contact';
import Footer from '@/components/portfolio/Footer';

export default function PortfolioPage() {
  const [mounted, setMounted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock scroll while preloader is showing
  useEffect(() => {
    if (!mounted) return;
    if (!showContent) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mounted, showContent]);

  if (!mounted) {
    return <div className="min-h-screen bg-[#060606]" />;
  }

  return (
    <div className="relative bg-[#060606] text-white font-inter premium-cursor-host">
      {!showContent && <Preloader onDone={() => setShowContent(true)} />}

     

      {/* Scroll progress */}
      <motion.div
        style={{ scaleX: progressX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300 origin-left z-[120]"
      />

      {/* Grain overlay */}
      <div className="grain-overlay fixed inset-0 pointer-events-none z-[60] opacity-[0.04] mix-blend-overlay" />

      {/* Vignette */}
      <div
        className="fixed inset-0 pointer-events-none z-[55]"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)',
        }}
      />

      <Nav />

      <main className="relative">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
