'use client';

import { motion } from 'motion/react';

export default function SectionLabel({ num, label }: { num: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="flex items-center gap-4 mb-10 md:mb-16"
    >
      <span className="text-[10px] uppercase tracking-[0.35em] text-white/40 tabular-nums">
        {num}
      </span>
      <span className="w-12 h-px bg-white/20" />
      <span className="text-[10px] uppercase tracking-[0.35em] text-white/60 font-medium">
        {label}
      </span>
    </motion.div>
  );
}
