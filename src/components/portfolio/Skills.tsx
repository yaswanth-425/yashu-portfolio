'use client';

import { motion } from 'motion/react';
import { SKILL_GROUPS } from '@/app/data/portfolio';
import SectionLabel from './SectionLabel';
import RevealText from './RevealText';

export default function Skills() {
  return (
    <section id="stack" className="relative px-6 md:px-12 py-28 md:py-40">
      {/* bg accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-violet-600/[0.06] blur-[140px]" />
      </div>

      <div className="relative max-w-[1400px] mx-auto">
        <SectionLabel num="02" label="Stack / Toolkit" />

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <div>
            <RevealText
              as="h2"
              text="Tools I reach for"
              className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] tracking-[-0.02em]"
            />
            <RevealText
              as="h2"
              text="every single day."
              delay={0.15}
              className="font-serif italic text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] tracking-[-0.02em] text-white/50"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-xs text-sm text-white/55 leading-relaxed font-light"
          >
            From Core Java fundamentals to modern frontend frameworks — a stack built across 9+
            months of internships.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {SKILL_GROUPS.map((group, i) => {
            const spans = [
              'md:col-span-3',
              'md:col-span-3',
              'md:col-span-2',
              'md:col-span-2',
              'md:col-span-2',
              'md:col-span-6',
            ];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`${spans[i] ?? 'md:col-span-3'} group relative p-7 md:p-9 rounded-3xl bg-white/[0.025] border border-white/[0.07] hover:border-white/[0.18] transition-all duration-500 overflow-hidden`}
              >
                {/* Hover gradient */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${group.accent}`}
                />
                {/* Top noise sheen */}
                <div
                  className="absolute -top-1/2 left-0 right-0 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background:
                      'radial-gradient(ellipse at top, rgba(255,255,255,0.06), transparent 60%)',
                  }}
                />

                <div className="relative flex items-start justify-between mb-8">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 tabular-nums">
                    {group.id} / {String(SKILL_GROUPS.length).padStart(2, '0')}
                  </span>
                  <span className="text-xs text-white/30">{group.items.length} items</span>
                </div>

                <h3 className="relative font-serif text-3xl md:text-4xl font-light tracking-tight mb-6">
                  {group.title}
                </h3>

                <div className="relative flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-xs rounded-full bg-black/40 border border-white/[0.08] text-white/75 hover:text-white hover:border-white/25 transition-colors font-light backdrop-blur-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
