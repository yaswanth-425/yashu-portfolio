'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { NAV_ITEMS } from '@/app/data/portfolio';

export default function Nav() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const pos = window.scrollY + window.innerHeight / 3;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (pos >= top && pos < bottom) {
            setActive(item.id);
            break;
          }
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const updateTime = () => {
      const now = new Date();
      const opts: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      };
      setTime(`${new Intl.DateTimeFormat('en-GB', opts).format(now)} IST`);
    };
    updateTime();
    const tInt = setInterval(updateTime, 30_000);

    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(tInt);
    };
  }, []);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Top bar — meta info */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-[90] pointer-events-none"
      >
        <div className="flex items-center justify-between px-6 md:px-10 py-5 text-[10px] uppercase tracking-[0.3em] text-white/50">
          <div className="pointer-events-auto flex items-center gap-3">
            <span className="font-serif text-base italic text-white/90 normal-case tracking-normal">
              ny<span className="text-violet-300">.</span>
            </span>
            <span className="hidden sm:inline">— Portfolio 26'</span>
          </div>
          <div className="hidden md:flex items-center gap-6 pointer-events-auto">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Hyderabad
            </span>
            <span className="tabular-nums">{time || '—:—'}</span>
          </div>
        </div>
      </motion.div>

      {/* Floating center nav */}
      <motion.nav
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95]"
      >
        <div
          className={`flex items-center gap-1 p-1.5 rounded-full border border-white/[0.08] backdrop-blur-2xl transition-colors ${
            scrolled ? 'bg-black/60' : 'bg-white/[0.03]'
          }`}
          style={{
            boxShadow: '0 20px 60px -20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="relative px-3 md:px-5 py-2 md:py-2.5 rounded-full text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium transition-colors"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white text-black"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`relative ${isActive ? 'text-black' : 'text-white/65 hover:text-white'}`}
                >
                  <span className="hidden md:inline text-[8px] mr-1.5 opacity-60">{item.num}</span>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
}
