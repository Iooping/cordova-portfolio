import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

// Shared design system v2 — guided journey chrome for every tab:
// animated circuit/wafer ambience, chapter headers, scroll reveals,
// count-up stats, and a "next chapter" guide at the foot of each page.

export function AmbientBackground() {
  return (
    <>
      <div className="circuit-bg pointer-events-none absolute inset-x-0 top-0 h-[560px]" />
      <div className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#d4af37]/15 blur-[110px]" />
      <div className="pointer-events-none absolute top-1/3 -left-24 h-[400px] w-[400px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[320px] w-[320px] rounded-full bg-orange-400/10 blur-[130px]" />
      <svg
        aria-hidden="true"
        className="animate-spin-slow pointer-events-none absolute -right-28 -top-28 h-[340px] w-[340px] opacity-[0.13]"
        viewBox="0 0 200 200" fill="none"
      >
        <circle cx="100" cy="100" r="96" stroke="#d4af37" strokeWidth="1" />
        <circle cx="100" cy="100" r="72" stroke="#3b82f6" strokeWidth="1" />
        <circle cx="100" cy="100" r="48" stroke="#d4af37" strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return (
            <line key={i} x1={100 + 48 * Math.cos(a)} y1={100 + 48 * Math.sin(a)}
              x2={100 + 96 * Math.cos(a)} y2={100 + 96 * Math.sin(a)} stroke="#f3cf7a" strokeWidth="0.7" />
          );
        })}
      </svg>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage: 'radial-gradient(rgba(212,175,55,0.13) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 45%, transparent 72%, black 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 45%, transparent 72%, black 100%)',
        }}
      />
    </>
  );
}

export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageHeader({ eyebrow, title, accent, children, chips, chapter }) {
  return (
    <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="mb-10">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        {chapter && (
          <span className="animate-pulse-ring rounded-full bg-[#d4af37] px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-black">
            {chapter}
          </span>
        )}
        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-[#d4af37]">
          <Sparkles size={15} /> {eyebrow}
        </span>
        <span className="hidden h-px flex-1 bg-gradient-to-r from-[#d4af37]/50 via-blue-500/40 to-transparent sm:block" />
      </div>
      <h1 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-tighter md:text-6xl">
        {title}{' '}
        {accent && (
          <span className="gold-glow bg-gradient-to-r from-[#d4af37] via-[#f3cf7a] to-blue-400 bg-clip-text text-transparent">
            {accent}
          </span>
        )}
      </h1>
      {children && <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg">{children}</p>}
      {chips && chips.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2.5">
          {chips.map((chip) => (
            <span key={chip} className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#f3cf7a] transition-colors hover:border-blue-400/50 hover:text-blue-200">
              {chip}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function CountUp({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const match = String(value).match(/^([\d,]+)(.*)$/);
    if (!inView || !match) return undefined;
    const target = parseInt(match[1].replace(/,/g, ''), 10);
    const suffix = match[2] || '';
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1200, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(target * eased).toLocaleString('en-US') + suffix);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);
  return <span ref={ref}>{display}</span>;
}

export function StatRow({ stats }) {
  return (
    <section className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4" aria-label="Highlights">
      {stats.map((stat, i) => (
        <Reveal key={stat.label} delay={i * 0.08}>
          <div className="glass shine h-full rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#d4af37]/40 md:p-6">
            <p className="gold-glow text-3xl font-black tracking-tight text-[#f3cf7a] md:text-4xl">
              <CountUp value={stat.value} />
            </p>
            <p className="mt-1.5 text-sm font-bold text-white">{stat.label}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-gray-400">{stat.detail}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

export function NextChapter({ chapter, title, text, to, cta }) {
  return (
    <Reveal className="mt-10">
      <Link
        to={to}
        className="gradient-border group relative flex flex-col gap-4 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1a1405] via-[#0b0f18] to-[#071120] p-7 transition-transform duration-300 hover:-translate-y-1 md:flex-row md:items-center md:justify-between md:p-9"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-blue-300">Next chapter · {chapter}</p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-white md:text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-300">{text}</p>
        </div>
        <span className="relative inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#d4af37] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-black shadow-lg shadow-[#d4af37]/25 transition-all group-hover:gap-3.5 group-hover:bg-white">
          {cta} <ArrowRight size={15} />
        </span>
      </Link>
    </Reveal>
  );
}
