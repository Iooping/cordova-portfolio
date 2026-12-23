import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

// Shared design system v2 — guided journey chrome for every tab:
// animated circuit/wafer ambience, chapter headers, scroll reveals,
// count-up stats, and a "next chapter" guide at the foot of each page.

export function AmbientBackground() {
  // Minimalist direction: no ambience layers — cream, whitespace, hairlines.
  return null;
}

export function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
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
          <span className=" rounded-full bg-[#24407C] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FAF7F2]">
            {chapter}
          </span>
        )}
        <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-[#24407C]">
          <Sparkles size={15} /> {eyebrow}
        </span>
        <span className="hidden h-px flex-1 bg-gradient-to-r from-[#24407C]/50 via-[#35579E] to-transparent sm:block" />
      </div>
      <h1 className="max-w-4xl text-4xl font-semibold leading-[0.95] tracking-tighter md:text-6xl">
        {title}{' '}
        {accent && (
          <span className=" text-[#1C1A17]">
            {accent}
          </span>
        )}
      </h1>
      {children && <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#45413A] md:text-lg">{children}</p>}
      {chips && chips.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2.5">
          {chips.map((chip) => (
            <span key={chip} className="rounded-full border border-[#24407C]/30 bg-[#24407C]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#35579E] transition-colors hover:border-[#C9D2E4] hover:text-[#24407C]">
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
          <div className="glass  h-full rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#24407C]/40 md:p-6">
            <p className=" text-3xl font-semibold tracking-tight text-[#35579E] md:text-4xl">
              <CountUp value={stat.value} />
            </p>
            <p className="mt-1.5 text-sm font-bold text-[#1C1A17]">{stat.label}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-[#6B6459]">{stat.detail}</p>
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
        className="border border-[#E3DCCE] group relative flex flex-col gap-4 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F3EEE5] via-[#F7F3EC] to-[#EDE6D8] p-7 transition-transform duration-300 hover:-translate-y-1 md:flex-row md:items-center md:justify-between md:p-9"
      >
        <div className="relative">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#24407C]">Next chapter · {chapter}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1C1A17] md:text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#45413A]">{text}</p>
        </div>
        <span className="relative inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#24407C] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF7F2] shadow-lg shadow-[#1C1A17]/10 transition-all group-hover:gap-3.5 group-hover:bg-[#1C1A17]">
          {cta} <ArrowRight size={15} />
        </span>
      </Link>
    </Reveal>
  );
}
