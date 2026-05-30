'use client';

import { motion } from 'motion/react';
import { Mail, Phone, ArrowUpRight, MapPin, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '@/app/data/portfolio';
import SectionLabel from './SectionLabel';
import Magnetic from './Magnetic';

// Inline brand icons (lucide doesn't ship Github/Linkedin in this version)
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      console.error('Copy failed', e);
    }
  };

  const cards = [
    {
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      Icon: Mail,
      accent: 'from-violet-500/20 to-fuchsia-500/10',
    },
    {
      label: 'Phone',
      value: PROFILE.phone,
      href: `tel:${PROFILE.phoneRaw}`,
      Icon: Phone,
      accent: 'from-emerald-500/20 to-cyan-500/10',
    },
    {
      label: 'LinkedIn',
      value: PROFILE.linkedinHandle,
      href: PROFILE.linkedin,
      Icon: LinkedinIcon,
      accent: 'from-blue-500/20 to-indigo-500/10',
    },
    {
      label: 'GitHub',
      value: PROFILE.githubHandle,
      href: PROFILE.github,
      Icon: GithubIcon,
      accent: 'from-orange-500/20 to-rose-500/10',
    },
  ];

  return (
    <section id="contact" className="relative px-6 md:px-12 py-28 md:py-40 overflow-hidden">
      {/* Background orbs */}
      <motion.div
        animate={{ x: [0, 120, 0], y: [0, -80, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/4 w-[700px] h-[700px] rounded-full bg-violet-600/10 blur-[140px]"
      />
      <motion.div
        animate={{ x: [0, -120, 0], y: [0, 80, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] rounded-full bg-fuchsia-600/10 blur-[140px]"
      />

      <div className="relative max-w-[1400px] mx-auto ">
  <SectionLabel num="05" label="Contact / Let's talk" />


  {/* CONTACT CARDS */}
  <div className="grid md:grid-cols-2 gap-5 mt-24 mb-24">
    {cards.map((c, i) => (
      <motion.a
        key={c.label}
        href={c.href}
        target={c.href.startsWith("http") ? "_blank" : undefined}
        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: i * 0.08 }}
        className="
          group relative
          p-6 md:p-7
          rounded-3xl
          bg-white/[0.03]
          backdrop-blur-xl
          border border-white/10
          hover:border-white/20
          transition-all duration-500
          overflow-hidden
        "
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${c.accent}
          opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
        />

        <div className="relative flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center">
                <c.Icon className="w-5 h-5 text-white" />
              </div>

              <span className="text-[11px] uppercase tracking-[0.25em] text-white/50">
                {c.label}
              </span>
            </div>

            <p className="text-lg md:text-xl font-medium text-white break-all">
              {c.value}
            </p>
          </div>

          <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
        </div>
      </motion.a>
    ))}
  </div>

  {/* BUTTONS */}
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="flex flex-col md:flex-row md:items-center gap-5"
  >
    <Magnetic strength={0.2}>
      <a
        href={`mailto:${PROFILE.email}`}
        data-cursor="hover"
        className="
          group flex items-center gap-3
          px-7 py-4
          bg-white
          text-black
          rounded-full
          text-xs
          uppercase
          tracking-[0.2em]
          font-medium
        "
      >
        Get in touch

        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </a>
    </Magnetic>

    <button
      onClick={copyEmail}
      data-cursor="hover"
      className="
        group flex items-center gap-3
        px-7 py-4
        border border-white/15
        hover:border-white/40
        rounded-full
        text-xs
        uppercase
        tracking-[0.2em]
        font-medium
        transition-colors
      "
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-300" />
          Copied
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          Copy Email
        </>
      )}
    </button>

    <div className="flex items-center gap-2 text-xs text-white/45 md:ml-auto">
      <MapPin className="w-3.5 h-3.5" />
      Based in {PROFILE.location}
    </div>
  </motion.div>
</div>
    </section>
  );
}

