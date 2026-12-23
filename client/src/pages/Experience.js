import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader, StatRow, SectionHead, NextChapter } from '../components/PageChrome';
import { experiences, education, threads } from '../data/content';

const commendations = [
  { quote: 'I do love your talent Joshua… GREAT JOB!', name: 'Dr. James “Jamie” Huysman', role: 'Founder & Executive Director, STAR Network — on the STAR CRUISE funnel' },
  { quote: 'That is great Josh… any and all activities that play to your expertise and professional background. That is a huge need for our organization. Stay Gold.', name: 'Dr. James “Jamie” Huysman', role: 'STAR Network — 19 email templates + 3 workflow automations delivered' },
  { quote: 'What a rockstar!!! Great job on knocking out all of those emails and workflow so quickly, you’re awesome.', name: 'Cat Lopez', role: 'STAR Network core team' },
  { quote: 'Without reservation, I wholeheartedly recommend Mr. Joshua Cordova… I am confident that he will represent our university with integrity.', name: 'Engr. Joe Marie D. Dormido, DIT', role: 'Dean, College of Computer Studies, CHMSU' },
];

export default function Experience() {
  return (
    <div>
      <PageHeader chapter="03" eyebrow="Experience · 經歷" title="The work," accent="in order"
        chips={['INTENSE · ASE', 'Operations', 'Analytics', 'Automation']}>
        From support queues to semiconductor equipment — professional experience first,
        education second, recognition last. Each story kept separate so it can breathe.
      </PageHeader>

      <StatRow stats={[
        { value: '5+', label: 'Years working', detail: 'Since Grade 12, alongside studies' },
        { value: '2,000+', label: 'Employees supported', detail: 'Across 17 lines of business' },
        { value: '10', label: 'Interns led', detail: 'As Project Manager at iReply' },
        { value: 'Top 5%', label: 'WFM performer', detail: 'Recognized via Pro5.ai' },
      ]} />

      {/* 03A Professional */}
      <section className="py-8 md:py-12">
        <SectionHead no="03A" label="Professional" title="Professional experience" />
        <article className="mb-4 border-t-[3px] border-[#1C1A17] py-8">
          <p className="kicker">Current chapter · Sep 2026 — Present · Kaohsiung, Taiwan</p>
          <h3 className="mt-3 text-3xl leading-tight md:text-4xl">INTENSE Scholar — Equipment Engineering</h3>
          <p className="mt-2 font-semibold text-[#24407C]">Cheng Shiu University × ASE · Taiwan Ministry of Education</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-[#45413A]">
            Post-baccalaureate studies in semiconductor packaging and processing, electronics
            circuits, and embedded systems — photolithography, PVD/CVD thin films, plasma
            etching, ion implantation — while learning Taiwanese Mandarin (華語文一).
          </p>
        </article>
        {experiences.map((e, i) => (
          <article key={e.role} className="grid gap-3 border-t border-[#DDD3BF] py-8 md:grid-cols-[5rem_1fr_14rem] md:gap-8">
            <p className="serif text-lg text-[#6B6459]">{String(i + 1).padStart(2, '0')}</p>
            <div>
              <h3 className="text-2xl leading-tight md:text-3xl">{e.role}</h3>
              <p className="mt-1 font-semibold text-[#24407C]">{e.entity}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-[#45413A]">{e.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.tags.map((t) => <span key={t} className="pill">{t}</span>)}
              </div>
            </div>
            <div className="text-sm text-[#6B6459] md:text-right">
              <p>{e.date}</p><p className="mt-1">{e.location}</p>
              <ul className="mt-3 space-y-1">{e.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
          </article>
        ))}
        <div className="border-t border-[#DDD3BF]" />
      </section>

      {/* 03B Education */}
      <section className="bg-[#F1EADD] px-6 py-12 md:px-10 md:py-16">
        <SectionHead no="03B" label="Education" title="Education & credentials">
          Degrees and certifications — kept separate from the work history so each story breathes.
        </SectionHead>
        <div className="grid gap-10 md:grid-cols-3">
          {education.map((e) => (
            <article key={e.title} className="border-t-[3px] border-[#1C1A17] pt-6">
              <p className="text-sm text-[#6B6459]">{e.date}</p>
              <h3 className="mt-2 text-2xl leading-tight">{e.title}</h3>
              <p className="mt-1 font-semibold text-[#24407C]">{e.entity}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#45413A]">{e.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {e.tags.map((t) => <span key={t} className="pill">{t}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Threads */}
      <section className="py-14 md:py-20">
        <SectionHead no="—" label="Threads" title="Threads through it all">
          Different industries, same habits — the ones I’m bringing into semiconductor equipment engineering.
        </SectionHead>
        <div className="grid gap-0 border-t border-[#DDD3BF] sm:grid-cols-2 lg:grid-cols-4">
          {threads.map((t, i) => (
            <div key={t.title} className={`py-7 pr-6 ${i > 0 ? 'lg:border-l lg:border-[#E7DFCE] lg:pl-6' : ''}`}>
              <h3 className="text-xl">{t.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#45413A]">{t.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/projects" className="btn">See projects <ArrowRight size={15} /></Link>
          <Link to="/contact" className="btn btn-ghost">Let’s connect</Link>
        </div>
      </section>

      {/* 03C Recognition */}
      <section className="py-8 md:py-12">
        <SectionHead no="03C" label="Recognition" title="Commendations & recognition">
          Kind words from the people I’ve worked for — and the awards that came with them.
        </SectionHead>
        <div className="grid gap-x-12 gap-y-12 md:grid-cols-2">
          {commendations.map((c, i) => (
            <figure key={i} className="border-t border-[#DDD3BF] pt-7">
              <blockquote className="serif text-2xl leading-snug">“{c.quote}”</blockquote>
              <figcaption className="mt-4">
                <span className="font-semibold">{c.name}</span>
                <span className="block text-sm text-[#6B6459]">{c.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-2">
          {['Top Agent — Q4 (Panasiatic)', 'Pro5.ai Top 5% WFM', 'TOEIC L&R 935'].map((b) => (
            <span key={b} className="pill">{b}</span>
          ))}
        </div>
      </section>

      <NextChapter chapter="04 · Projects" title="Things I’ve built & shipped"
        text="The proof behind the résumé — seven projects with full stories and source."
        to="/projects" cta="Open projects" />
    </div>
  );
}
