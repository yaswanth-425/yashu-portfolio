'use client';

import { motion } from 'motion/react';
import { MARQUEE_SKILLS } from '@/app/data/portfolio';

export default function Marquee() {
  const items = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS];
  return (
    <div className="relative py-10 md:py-14 border-y border-white/[0.06] overflow-hidden bg-black">
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(90deg, #000 0%, transparent 12%, transparent 88%, #000 100%)',
        }}
      />
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        className="flex gap-10 md:gap-16 whitespace-nowrap"
      >
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-10 md:gap-16">
            <span className="font-serif text-5xl md:text-7xl italic font-light text-white/70 hover:text-white transition-colors">
              {item}
            </span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-violet-300/40 flex-shrink-0"
            >
              <path
                d="M12 2L13.5 10.5L22 12L13.5 13.5L12 22L10.5 13.5L2 12L10.5 10.5L12 2Z"
                fill="currentColor"
              />
            </svg>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
