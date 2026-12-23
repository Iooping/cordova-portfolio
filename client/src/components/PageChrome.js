import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

/* Editorial primitives — rebuilt from scratch 2026-12-24.
   Exports kept compatible with pages that still import them. */

export function AmbientBackground() { return null; }

export function Reveal({ children, className }) {
  return <div className={`fade-up ${className || ''}`}>{children}</div>;
}

export function SectionHead({ no, label, title, children }) {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-baseline gap-4">
        <span className="kicker">{no}</span>
        <span className="kicker kicker-ink">{label}</span>
        <span className="h-px flex-1 bg-[#DDD3BF]" aria-hidden="true" />
      </div>
      {title && <h2 className="mt-5 text-4xl leading-[1.05] md:text-6xl">{title}</h2>}
      {children && <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-[#45413A]">{children}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, accent, children, chips, chapter }) {
  return (
    <header className="fade-up mb-14 md:mb-20">
      <div className="flex items-baseline gap-4">
        {chapter && <span className="kicker">{chapter}</span>}
        <span className="kicker kicker-ink">{eyebrow}</span>
        <span className="h-px flex-1 bg-[#DDD3BF]" aria-hidden="true" />
      </div>
      <h1 className="mt-6 max-w-4xl text-5xl leading-[1.02] md:text-7xl">
        {title} {accent && <em className="not-italic text-[#24407C]">{accent}</em>}
      </h1>
      {children && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#45413A]">{children}</p>}
      {chips && chips.length > 0 && (
        <div className="mt-7 flex flex-wrap gap-2">
          {chips.map((c) => <span key={c} className="pill">{c}</span>)}
        </div>
      )}
    </header>
  );
}

export function StatRow({ stats }) {
  return (
    <section aria-label="Highlights" className="mb-16 grid grid-cols-2 border-y border-[#DDD3BF] md:grid-cols-4">
      {stats.map((s, i) => (
        <div key={s.label} className={`py-7 pr-6 ${i > 0 ? 'md:border-l md:border-[#E7DFCE] md:pl-6' : ''}`}>
          <p className="serif text-4xl md:text-5xl">{s.value}</p>
          <p className="mt-2 text-sm font-semibold">{s.label}</p>
          <p className="text-sm text-[#6B6459]">{s.detail}</p>
        </div>
      ))}
    </section>
  );
}

export function NextChapter({ chapter, title, text, to, cta }) {
  return (
    <div className="mt-20 border-t-[3px] border-[#1C1A17] pt-8">
      <p className="kicker">Next · {chapter}</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl md:text-4xl">{title}</h2>
          <p className="mt-2 max-w-xl text-[#45413A]">{text}</p>
        </div>
        <Link to={to} className="btn">{cta} <ArrowRight size={15} /></Link>
      </div>
    </div>
  );
}

export function ExtLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="textlink inline-flex items-center gap-1">
      {children} <ArrowUpRight size={14} />
    </a>
  );
}
