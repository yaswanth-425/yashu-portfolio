'use client';

import { motion } from 'motion/react';
import { PROFILE } from '@/app/data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] overflow-hidden">
      {/* Gigantic background name */}
      <div className="relative px-6 md:px-12 pt-20 pb-10">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="overflow-hidden"
          >
            <h3 className="font-serif italic font-light text-[18vw] md:text-[14vw] leading-[0.9] tracking-[-0.05em] bg-gradient-to-b from-white/40 via-white/10 to-transparent bg-clip-text text-transparent select-none">
              {PROFILE.fullName.split(' ').slice(-1)[0]}.
            </h3>
          </motion.div>

          <div className="mt-12 grid md:grid-cols-3 gap-8 md:gap-12 pb-10 border-b border-white/[0.06]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3">Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm md:text-base text-white/85 hover:text-white transition-colors break-all"
              >
                {PROFILE.email}
              </a>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3">Phone</p>
              <a
                href={`tel:${PROFILE.phoneRaw}`}
                className="text-sm md:text-base text-white/85 hover:text-white transition-colors"
              >
                {PROFILE.phone}
              </a>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3">Socials</p>
              <div className="flex flex-col gap-1.5 text-sm md:text-base">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white transition-colors w-fit"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 hover:text-white transition-colors w-fit"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 text-xs text-white/40">
            <div className="flex items-center gap-3">
              <span className="font-serif italic text-lg text-white/70 normal-case">
                ny<span className="text-violet-300">.</span>
              </span>
              <span>© 2026 — Designed & built with care</span>
            </div>
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Available for work
              </span>
              <span>Hyderabad · IN</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
