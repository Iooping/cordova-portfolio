import React, { useEffect, useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { PageHeader, StatRow, NextChapter } from '../components/PageChrome';
import { projects } from '../data/content';

export default function Projects() {
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : 'unset';
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = 'unset'; window.removeEventListener('keydown', onKey); };
  }, [selected]);

  return (
    <div>
      <PageHeader chapter="04" eyebrow="Projects · 專案" title="Things I’ve" accent="built & shipped"
        chips={['Personal Software', 'Mobile Apps', 'AIoT Hardware', 'Generative AI', 'Engineering Research', 'Enterprise Systems']}>
        Personal desktop and mobile software, hardware prototypes, AI agents, and enterprise
        systems — each one built to solve a real problem. Open any entry for its full story.
      </PageHeader>

      <StatRow stats={[
        { value: '7', label: 'Projects', detail: 'Software, mobile, hardware, AI' },
        { value: '10', label: 'Interns led', detail: 'Signage & PA controller team' },
        { value: '5', label: 'Domains', detail: 'Desktop · Mobile · AIoT · GenAI · Full-stack' },
        { value: '2025–26', label: 'Built across', detail: 'Bacolod → Kaohsiung chapter' },
      ]} />

      <div role="list" aria-label="Project index">
        {projects.map((p, i) => (
          <button key={p.id} type="button" role="listitem" onClick={() => setSelected(p)}
            className="index-row group" aria-haspopup="dialog">
            <span className="index-num">{String(i + 1).padStart(2, '0')}<span className="block text-xs">{p.id}</span></span>
            <span>
              <span className="index-title block group-hover:text-[#24407C]">{p.title}</span>
              <span className="mt-2 block max-w-2xl text-[#45413A]">{p.description}</span>
              <span className="mt-3 flex flex-wrap gap-2">
                {p.tech.map((t) => <span key={t} className="pill">{t}</span>)}
              </span>
            </span>
            <span className="hidden text-right md:block">
              <span className="kicker kicker-ink block">{p.category}</span>
              <span className="mt-1 block text-sm text-[#6B6459]">{p.status}</span>
              <span className="mt-3 block text-sm font-semibold text-[#24407C]">Read the story →</span>
            </span>
          </button>
        ))}
        <div className="border-t border-[#DDD3BF]" />
      </div>

      <NextChapter chapter="05 · Gallery" title="Journey field logs"
        text="The milestones behind the work — DevFest, capstone defense, graduation, Taiwan."
        to="/gallery" cta="Open gallery" />

      {selected && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center bg-[#1C1A17]/60 p-0 sm:items-center sm:p-6"
          onClick={() => setSelected(null)}>
          <div role="dialog" aria-modal="true" aria-label={selected.title}
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto bg-[#FAF7F2] p-7 md:p-12"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="kicker">{selected.id} · {selected.category}</p>
                <h2 className="mt-3 text-4xl leading-tight md:text-5xl">{selected.title}</h2>
                <p className="mt-2 text-sm uppercase tracking-[.2em] text-[#6B6459]">{selected.status}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close project"
                className="shrink-0 border border-[#DDD3BF] p-2 hover:bg-white"><X size={20} /></button>
            </div>
            <p className="mt-6 text-lg leading-relaxed">{selected.description}</p>
            <div className="mt-6 space-y-4 leading-relaxed text-[#45413A]">
              {selected.extendedDetails.map((d, i) => <p key={i}>{d}</p>)}
            </div>
            <div className="mt-8 grid gap-8 border-t border-[#DDD3BF] pt-6 sm:grid-cols-2">
              <div>
                <h3 className="kicker kicker-ink">Key features</h3>
                <ul className="mt-3 space-y-1.5">
                  {selected.features.map((f) => <li key={f}>— {f}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="kicker kicker-ink">Tech stack</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.tech.map((t) => <span key={t} className="pill">{t}</span>)}
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {selected.showDeploy && selected.link && (
                <a className="btn" href={selected.link} target="_blank" rel="noopener noreferrer">
                  {selected.deployLabel || 'Live site'} <ArrowUpRight size={15} />
                </a>
              )}
              {selected.showSource && selected.github && (
                <a className="btn btn-ghost" href={selected.github} target="_blank" rel="noopener noreferrer">
                  Source on GitHub <ArrowUpRight size={15} />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
