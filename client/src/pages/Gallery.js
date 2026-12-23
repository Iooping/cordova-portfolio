import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { galleryCategories, galleryEntries } from '../data/galleryData';
import { PageHeader, StatRow, NextChapter } from '../components/PageChrome';

function Cover({ entry, className }) {
  const [err, setErr] = useState(false);
  if (err || !entry.coverImage) {
    return (
      <div role="img" aria-label={entry.title}
        className={`flex items-center justify-center bg-[#F1EADD] text-[.65rem] uppercase tracking-[.3em] text-[#6B6459] ${className}`}>
        Field Log
      </div>
    );
  }
  return <img src={entry.coverImage} alt={entry.title} loading="lazy" decoding="async"
    onError={() => setErr(true)} className={className} />;
}

export default function Gallery() {
  const [cat, setCat] = useState('All');
  const [selected, setSelected] = useState(null);
  const entries = cat === 'All' ? galleryEntries : galleryEntries.filter((e) => e.category === cat);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : 'unset';
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = 'unset'; window.removeEventListener('keydown', onKey); };
  }, [selected]);

  return (
    <div>
      <PageHeader chapter="05" eyebrow="Gallery · 相簿" title="Journey" accent="field logs"
        chips={['Career & Awards', 'Events & Seminars', 'Academic & R&D', 'Travels']}>
        Milestones across engineering, community, career, and travels — from Bacolod community
        events to relocating to Taiwan. Open any entry to read the full story.
      </PageHeader>

      <StatRow stats={[
        { value: '8', label: 'Field logs', detail: 'Stories behind the milestones' },
        { value: '2', label: 'Countries', detail: 'Philippines → Taiwan' },
        { value: '2025–26', label: 'Seasons covered', detail: 'DevFest to INTENSE relocation' },
        { value: '4', label: 'Categories', detail: 'Career, events, research, travels' },
      ]} />

      <div className="mb-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-[#DDD3BF] pb-4" role="group" aria-label="Filter by category">
        {galleryCategories.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
            className={`text-[.72rem] font-semibold uppercase tracking-[.22em] ${cat === c ? 'text-[#24407C] underline underline-offset-8' : 'text-[#6B6459] hover:text-[#1C1A17]'}`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((e, i) => (
          <article key={e.id}>
            <button type="button" onClick={() => setSelected(e)} className="group block w-full text-left" aria-haspopup="dialog">
              <Cover entry={e} className="aspect-[4/3] w-full object-cover" />
              <p className="kicker kicker-ink mt-4">
                {String(i + 1).padStart(2, '0')} · {e.category}
              </p>
              <h2 className="mt-1 text-2xl leading-snug group-hover:text-[#24407C]">{e.title}</h2>
              <p className="mt-1 text-sm text-[#6B6459]">{e.date} · {e.location}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#45413A]">{e.excerpt}</p>
            </button>
          </article>
        ))}
      </div>

      <NextChapter chapter="06 · Contact" title="Let’s connect"
        text="Semiconductor equipment, AIoT systems, automation, and life in Taiwan."
        to="/contact" cta="Open contact" />

      {selected && (
        <div className="fixed inset-0 z-[200] flex items-end justify-center bg-[#1C1A17]/60 sm:items-center sm:p-6"
          onClick={() => setSelected(null)}>
          <div role="dialog" aria-modal="true" aria-label={selected.title}
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto bg-[#FAF7F2]"
            onClick={(e) => e.stopPropagation()}>
            <Cover entry={selected} className="aspect-[16/9] w-full object-cover" />
            <div className="p-7 md:p-12">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="kicker">{selected.id} · {selected.category}</p>
                  <h2 className="mt-3 text-4xl leading-tight">{selected.title}</h2>
                  <p className="mt-2 text-sm uppercase tracking-[.2em] text-[#6B6459]">
                    {selected.date} · {selected.location}
                  </p>
                </div>
                <button type="button" onClick={() => setSelected(null)} aria-label="Close entry"
                  className="shrink-0 border border-[#DDD3BF] p-2 hover:bg-white"><X size={20} /></button>
              </div>
              <div className="mt-6 space-y-4 leading-relaxed text-[#45413A]">
                {(Array.isArray(selected.story) ? selected.story : [selected.story]).map((p, i) => <p key={i}>{p}</p>)}
              </div>
              {selected.tags && (
                <div className="mt-8 flex flex-wrap gap-2 border-t border-[#DDD3BF] pt-6">
                  {selected.tags.map((t) => <span key={t} className="pill">{t}</span>)}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
