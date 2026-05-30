'use client';

import { motion } from 'motion/react';
import { PROFILE, STATS } from '@/app/data/portfolio';
import SectionLabel from './SectionLabel';
import RevealText from './RevealText';

export default function About() {
  return (
    <section id="work" className="relative px-6 md:px-12 py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel num="01" label="About / Intro" />

        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-8">
            <RevealText
              as="h2"
              text="Building real production"
              className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] tracking-[-0.02em] text-white"
            />
            <RevealText
              as="h2"
              text="apps — not just demos."
              delay={0.15}
              className="font-serif text-4xl md:text-6xl lg:text-7xl font-light italic leading-[1.05] tracking-[-0.02em] bg-gradient-to-r from-violet-200 via-fuchsia-200 to-orange-200 bg-clip-text text-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-10 md:mt-14 max-w-2xl text-base md:text-lg text-white/65 leading-relaxed font-light"
            >
              {PROFILE.summary}
            </motion.p>
          </div>

          {/* Side meta card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-4 md:pt-6"
          >
            <div className="relative p-6 md:p-7 rounded-3xl bg-white/[0.02] border border-white/[0.07] backdrop-blur-xl overflow-hidden">
              <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-violet-500/15 blur-3xl" />
              <div className="relative space-y-5 text-sm">
                <Row label="Name" value={PROFILE.fullName} />
                <Row label="Role" value={PROFILE.role} />
                <Row label="Base" value={PROFILE.location} />
                <Row label="Status" value="Open to work" highlight />
                <Row label="Focus" value="React · Java · Flutter" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px mt-20 md:mt-28 bg-white/[0.06] border border-white/[0.06] rounded-3xl overflow-hidden">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-[#070707] p-7 md:p-10 hover:bg-white/[0.02] transition-colors group"
            >
              <div className="font-serif text-5xl md:text-7xl font-light tracking-tight leading-none">
                {stat.value}
              </div>
              <div className="mt-5 md:mt-8">
                <div className="text-xs uppercase tracking-[0.2em] text-white/80">{stat.label}</div>
                <div className="text-xs text-white/40 mt-1 font-light">{stat.sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-white/[0.06] last:border-0 last:pb-0">
      <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">{label}</span>
      <span
        className={`text-sm font-light text-right ${
          highlight ? 'text-emerald-300' : 'text-white/85'
        }`}
      >
        {value}
      </span>
    </div>
  );
}
