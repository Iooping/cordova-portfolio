import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

// Shared page chrome so every tab has the same warm, filled feel:
// layered gold/blue/amber glows, a subtle dot grid, and a human header.
export function AmbientBackground() {
  return (
    <>
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#d4af37]/15 blur-[110px]" />
      <div className="pointer-events-none absolute top-1/3 -left-24 h-[380px] w-[380px] rounded-full bg-blue-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[320px] w-[320px] rounded-full bg-orange-400/10 blur-[130px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(212,175,55,0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'linear-gradient(to bottom, black 0%, transparent 45%, transparent 70%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, transparent 45%, transparent 70%, black 100%)',
        }}
      />
    </>
  );
}

export function PageHeader({ eyebrow, title, accent, children, chips }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="mb-8"
    >
      <div className="mb-3 flex items-center gap-3">
        <Sparkles size={16} className="text-[#d4af37]" />
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#d4af37]">
          {eyebrow}
        </span>
      </div>
      <h1 className="text-4xl font-black leading-[0.95] tracking-tighter md:text-6xl">
        {title}{' '}
        {accent && (
          <span className="gold-glow bg-gradient-to-r from-[#d4af37] via-[#f3cf7a] to-[#d4af37] bg-clip-text text-transparent">
            {accent}
          </span>
        )}
      </h1>
      {children && (
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg">
          {children}
        </p>
      )}
      {chips && chips.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2.5">
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#f3cf7a]"
            >
              {chip}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export function StatRow({ stats }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.14 }}
      className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4"
      aria-label="Highlights"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="glass rounded-3xl border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/35 md:p-6"
        >
          <p className="gold-glow text-3xl font-black tracking-tight text-[#f3cf7a] md:text-4xl">
            {stat.value}
          </p>
          <p className="mt-1.5 text-sm font-bold text-white">{stat.label}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-gray-400">{stat.detail}</p>
        </div>
      ))}
    </motion.section>
  );
}
