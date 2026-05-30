'use client';

import { motion } from 'motion/react';
import { GraduationCap, Trophy, Award, Languages as LangIcon } from 'lucide-react';
import { EDUCATION, HONORS, LANGUAGES } from '@/app/data/portfolio';
import SectionLabel from './SectionLabel';
import RevealText from './RevealText';

export default function Education() {
  return (
    <section className="relative px-6 md:px-12 py-28 md:py-40 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">
      <div className="max-w-[1400px] mx-auto">
        <SectionLabel num="04" label="Education / Honors" />

        <div className="mb-16 md:mb-20">
          <RevealText
            as="h2"
            text="The foundation."
            className="font-serif text-4xl md:text-6xl lg:text-7xl font-light leading-[1.05] tracking-[-0.02em]"
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Education timeline */}
          <div className="lg:col-span-7 space-y-4">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="group relative p-6 md:p-8 rounded-3xl bg-white/[0.025] border border-white/[0.07] hover:border-white/[0.18] transition-all duration-500 overflow-hidden"
              >
                <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-violet-500/[0.08] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative flex items-start gap-4 md:gap-6">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center flex-shrink-0 mt-1">
                    <GraduationCap className="w-4 h-4 md:w-5 md:h-5 text-violet-200" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 tabular-nums">
                        0{i + 1}
                      </span>
                      <span className="text-xs text-white/45">{edu.period}</span>
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl font-light leading-snug tracking-tight">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-white/55 mt-1.5 italic font-light">
                      {edu.school} · {edu.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Honors + Languages */}
          <div className="lg:col-span-5 space-y-4">
            {/* Honors */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7 }}
              className="relative p-7 md:p-8 rounded-3xl bg-gradient-to-br from-amber-500/[0.08] to-transparent border border-white/[0.07] overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-amber-400/15 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-6 text-[10px] uppercase tracking-[0.25em] text-amber-200/80">
                  <Trophy className="w-3.5 h-3.5" />
                  Honors & Awards
                </div>
                <div className="space-y-5">
                  {HONORS.map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 pb-5 last:pb-0 border-b border-white/[0.06] last:border-0"
                    >
                      <div className="w-9 h-9 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        {h.icon === 'trophy' ? (
                          <Trophy className="w-3.5 h-3.5 text-amber-300" />
                        ) : (
                          <Award className="w-3.5 h-3.5 text-amber-300" />
                        )}
                      </div>
                      <div>
                        <p className="font-serif text-xl font-light tracking-tight">{h.title}</p>
                        <p className="text-xs text-white/55 mt-1 italic font-light">{h.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative p-7 md:p-8 rounded-3xl bg-gradient-to-br from-fuchsia-500/[0.06] to-transparent border border-white/[0.07] overflow-hidden"
            >
              <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-fuchsia-400/15 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-6 text-[10px] uppercase tracking-[0.25em] text-fuchsia-200/80">
                  <LangIcon className="w-3.5 h-3.5" />
                  Languages
                </div>
                <div className="space-y-5">
                  {LANGUAGES.map((lang, i) => (
                    <div key={lang.name}>
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="font-serif text-lg font-light">{lang.name}</span>
                        <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                          {lang.level}
                        </span>
                      </div>
                      <div className="relative h-px bg-white/[0.08] overflow-hidden">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: lang.percent / 100 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1.2,
                            delay: 0.2 + i * 0.1,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="absolute inset-0 origin-left bg-gradient-to-r from-violet-300 via-fuchsia-300 to-orange-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
