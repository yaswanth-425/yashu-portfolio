'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowUpRight, Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '@/app/data/portfolio';
import SectionLabel from './SectionLabel';
import RevealText from './RevealText';

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0.05, 0.85], ['0%', '100%']);

  return (
    <section id="journey" ref={ref} className="relative px-6 md:px-12 py-28 md:py-40">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel num="03" label="Journey / Experience" />

        <div className="mb-16 md:mb-24">
          <RevealText
            as="h2"
            text="Three internships."
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] tracking-[-0.02em]"
          />
          <RevealText
            as="h2"
            text="Real shipped code."
            delay={0.15}
            className="font-serif italic text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] tracking-[-0.02em] bg-gradient-to-r from-violet-200 via-fuchsia-200 to-orange-200 bg-clip-text text-transparent"
          />
        </div>

        <div className="relative grid md:grid-cols-12 gap-10">
          {/* Timeline rail (desktop) */}
          <div className="hidden md:block md:col-span-1 relative">
            <div className="sticky top-32 h-[60vh]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-white/[0.08]" />
              <motion.div
                style={{ height: lineHeight }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-violet-400 via-fuchsia-400 to-orange-300"
              />
            </div>
          </div>

          <div className="md:col-span-11 space-y-6">
            {EXPERIENCES.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp, index }: { exp: (typeof EXPERIENCES)[number]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative p-7 md:p-10 rounded-3xl bg-white/[0.025] border border-white/[0.07] hover:border-white/[0.18] transition-all duration-500 overflow-hidden"
      data-cursor="hover"
    >
      {/* Gradient halo */}
      <div
        className={`absolute -top-1/2 -right-1/4 w-[600px] h-[600px] rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-700 bg-gradient-to-br ${exp.color} blur-[140px]`}
      />

      <div className="relative grid md:grid-cols-12 gap-6 md:gap-8">
        {/* Left meta */}
        <div className="md:col-span-3 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center backdrop-blur-sm">
              <Briefcase className="w-4 h-4 text-white/70" />
            </div>
            {exp.status === 'current' && (
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[10px] uppercase tracking-[0.15em] text-emerald-300">
                  Now
                </span>
              </span>
            )}
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">Period</p>
            <p className="text-sm text-white/85 mt-1 font-light">{exp.period}</p>
            <p className="text-xs text-white/40 mt-0.5">{exp.duration}</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/50">
            <MapPin className="w-3 h-3" />
            <span>{exp.location}</span>
          </div>
        </div>

        {/* Main */}
        <div className="md:col-span-9 space-y-6">
          <div className="flex items-start justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl md:text-4xl font-light leading-tight tracking-tight">
                {exp.role}
              </h3>
              <p
                className={`mt-2 text-sm md:text-base bg-gradient-to-r ${exp.color} bg-clip-text text-transparent font-medium italic`}
              >
                {exp.company}
              </p>
            </div>
            <div className="w-11 h-11 rounded-full border border-white/[0.12] flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-all flex-shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>

          <ul className="space-y-2.5">
            {exp.points.map((point, j) => (
              <li key={j} className="flex gap-3 text-sm text-white/65 leading-relaxed font-light">
                <span className="text-white/30 mt-1 tabular-nums">0{j + 1}</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 pt-2">
            {exp.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-[11px] rounded-full bg-black/40 border border-white/[0.08] text-white/65 font-light"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
