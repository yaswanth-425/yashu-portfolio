'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const duration = 2200;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setShow(false);
          setTimeout(onDone, 900);
        }, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] bg-[#070707] flex items-end justify-between px-6 md:px-12 pb-10 md:pb-14"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Background gradient orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 0.5, scale: 1 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-br from-violet-600/20 via-fuchsia-500/10 to-transparent blur-[120px]"
          />

          {/* Top label */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute top-8 left-6 md:left-12 flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-white/50">
              Portfolio / 2026
            </span>
          </motion.div>

          {/* Center name reveal */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="overflow-hidden">
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-[10vw] md:text-[7vw] leading-none tracking-tighter font-light text-white/90"
              >
                Yaswanth
              </motion.div>
            </div>
          </div>

          {/* Counter bottom left */}
          <div className="relative z-10 flex items-end gap-3">
            <span className="font-serif text-[20vw] md:text-[14vw] leading-[0.85] font-light text-white tabular-nums">
              {count.toString().padStart(2, '0')}
            </span>
            <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-white/40 pb-6 md:pb-10">
              %
            </span>
          </div>

          {/* Progress bar bottom right */}
          <div className="relative z-10 hidden md:flex flex-col items-end gap-3 pb-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">
              Loading experience
            </span>
            <div className="w-[260px] h-px bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-violet-400 via-fuchsia-400 to-orange-300"
                initial={{ width: 0 }}
                animate={{ width: `${count}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
