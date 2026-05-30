'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/app/data/portfolio';
import Magnetic from './Magnetic';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-[100svh] flex items-center px-6 md:px-12 overflow-hidden"
    >
      {/* Animated 3D-feel orb */}
      <motion.div
        style={{ scale, opacity }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="relative w-[140vw] md:w-[80vw] aspect-square max-w-[1100px]">
          {/* Core orb */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[20%] rounded-full opacity-60"
            style={{
              background: 'conic-gradient(from 0deg, #8b5cf6, #ec4899, #f97316, #8b5cf6)',
              filter: 'blur(80px)',
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-[10%] rounded-full opacity-30"
            style={{
              background: 'conic-gradient(from 180deg, #06b6d4, #8b5cf6, #ec4899, #06b6d4)',
              filter: 'blur(120px)',
            }}
          />
          {/* Ring outlines */}
          <div className="absolute inset-0 rounded-full border border-white/[0.04]" />
          <div className="absolute inset-[8%] rounded-full border border-white/[0.04]" />
          <div className="absolute inset-[16%] rounded-full border border-white/[0.03]" />
        </div>
      </motion.div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 0%, transparent 75%)',
        }}
      />

      {/* Content */}
      <motion.div style={{ y }} className="relative z-10 max-w-[1400px] mx-auto w-full">
        {/* Status row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="flex items-center gap-3 mb-8 md:mb-12"
        >
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70"
              style={{ animation: 'ping 2s cubic-bezier(0,0,0.2,1) infinite' }}
            />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">
            Available for full-time roles · {PROFILE.location}
          </span>
        </motion.div>

        {/* Big name */}
        <div className="space-y-[-0.04em]">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.7, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-light text-[16vw] md:text-[11vw] lg:text-[10vw] leading-[0.85] tracking-[-0.04em] text-white"
            >
              {PROFILE.firstName}
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.85, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif italic font-light text-[16vw] md:text-[11vw] lg:text-[10vw] leading-[0.85] tracking-[-0.04em] bg-gradient-to-br from-white via-violet-200 to-fuchsia-200 bg-clip-text text-transparent"
            >
              {PROFILE.lastName}.
            </motion.h1>
          </div>
        </div>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mt-10 md:mt-16"
        >
          <div className="max-w-md space-y-3">
            <div className="flex items-start gap-3">
              <ArrowDownRight className="w-4 h-4 text-white/40 mt-1 flex-shrink-0" />
              <p className="text-sm md:text-base text-white/70 leading-relaxed font-light">
                <span className="text-white">{PROFILE.role}</span> crafting fast, responsive web &
                mobile apps. {PROFILE.tagline}.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Magnetic strength={0.25}>
              <button
                onClick={() => go('contact')}
                data-cursor="hover"
                className="group relative px-7 py-4 bg-white text-black rounded-full text-xs uppercase tracking-[0.2em] font-medium overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start a project
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            </Magnetic>
            <Magnetic strength={0.25}>
              <button
                onClick={() => go('work')}
                data-cursor="hover"
                className="px-7 py-4 border border-white/15 hover:border-white/40 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                View work
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-24 right-6 md:right-12 hidden md:flex flex-col items-center gap-3"
      >
        <span
          className="text-[10px] uppercase tracking-[0.3em] text-white/40"
          style={{ writingMode: 'vertical-rl' }}
        >
          Scroll to explore
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>

      <style jsx global>{`
        @keyframes ping {
          75%,
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
