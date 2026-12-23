import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHeader, StatRow, SectionHead, NextChapter } from '../components/PageChrome';
import { aboutJourney, competencies, humanSide } from '../data/content';

const nowLearning = [
  'Semiconductor packaging & processing',
  'Electronics circuits & embedded systems',
  'Taiwanese Mandarin — 華語文一',
  'How equipment, process, and people meet on the fab floor',
];

const facts = [
  ['Now', 'Post-Baccalaureate Equipment Engineering, Cheng Shiu University'],
  ['Program', 'INTENSE — Ministry of Education × ASE'],
  ['Degree', 'BS Computer Engineering, CHMSU'],
  ['From', 'Bacolod City, Negros Occidental, Philippines'],
  ['Languages', 'English · Filipino · Mandarin (learning)'],
];

export default function About() {
  return (
    <div>
      <PageHeader chapter="02" eyebrow="About Me · 關於我" title="Kumusta, I’m Joshua" accent="柯亞哲"
        chips={['INTENSE Scholar', 'Equipment Engineering', 'BS Computer Engineering', 'Mandarin Learner']}>
        A Computer Engineer from Bacolod City, now based in Kaohsiung, Taiwan — learning how
        semiconductors are made, and how the equipment behind them works. My path runs from
        enterprise operations and AIoT prototypes to the fab floor.
      </PageHeader>

      <div className="grid gap-12 lg:grid-cols-[1fr_20rem]">
        <section className="max-w-2xl space-y-5 text-[1.05rem] leading-relaxed text-[#45413A]">
          <h2 className="text-3xl text-[#1C1A17] md:text-4xl">From operations floors to the fab floor</h2>
          <p>My journey is a bit unconventional. I worked while studying — scaling from technical
            support to real-time analytics for operations supporting 2,000+ employees across the
            Philippines and El Salvador, including risk and threat management for VISA/STAR
            chargebacks. So I don’t just know how to build technology; I understand how enterprise
            systems behave at scale, and how real people use them under pressure.</p>
          <p>That systems mindset now points at semiconductors. At Cheng Shiu University I’m studying
            equipment engineering — photolithography, thin films, etching, packaging, and
            interconnects — while bringing my background in automation, data, and AIoT hardware with me.</p>
          <p>The goal is simple to say and hard to earn: become an equipment engineer who understands
            the machine, the process, the data, and the people — in English, and increasingly, in Mandarin.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/projects" className="btn">See my projects <ArrowRight size={15} /></Link>
            <Link to="/gallery" className="btn btn-ghost">Journey gallery</Link>
          </div>
        </section>
        <aside className="border-t-[3px] border-[#1C1A17] pt-6">
          <h2 className="serif text-2xl">Joshua C. Cordova</h2>
          <p className="mt-1 text-sm text-[#6B6459]">Equipment Engineering student &amp; Computer Engineer</p>
          <p className="kicker mt-4">In Taiwan · Studying &amp; Building</p>
          <dl className="mt-6">
            {facts.map(([k, v]) => (
              <div key={k} className="border-t border-[#E7DFCE] py-3">
                <dt className="kicker kicker-ink">{k}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="pt-14">
        <StatRow stats={[
          { value: '2', label: 'Countries, one journey', detail: 'Bacolod → Kaohsiung' },
          { value: '5+', label: 'Years in operations', detail: 'Working since Grade 12' },
          { value: '2,000+', label: 'People supported', detail: 'Real-time workforce analytics' },
          { value: '10', label: 'Interns led', detail: 'Project Manager at iReply' },
        ]} />
      </div>

      <section className="py-8 md:py-12">
        <SectionHead no="02A" label="Journey" title="The road so far" />
        {aboutJourney.map((j, i) => (
          <article key={j.title} className="grid gap-2 border-t border-[#DDD3BF] py-8 md:grid-cols-[5rem_16rem_1fr] md:gap-8">
            <p className="serif text-lg text-[#6B6459]">{String(i + 1).padStart(2, '0')}</p>
            <div>
              <p className="kicker kicker-ink">{j.period}</p>
              <h3 className="mt-1 text-2xl leading-tight">{j.title}</h3>
            </div>
            <p className="max-w-2xl leading-relaxed text-[#45413A]">{j.text}</p>
          </article>
        ))}
        <div className="border-t border-[#DDD3BF]" />
      </section>

      <section className="py-8 md:py-12">
        <SectionHead no="02B" label="Competencies" title="What I bring" />
        <div className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
          {competencies.map((c) => (
            <div key={c.name} className="border-t border-[#DDD3BF] py-6">
              <h3 className="text-xl">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#45413A]">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-12 py-8 md:grid-cols-2 md:py-12">
        <div>
          <h2 className="text-3xl">Right now I’m learning</h2>
          <ul className="mt-5">
            {nowLearning.map((n) => (
              <li key={n} className="border-t border-[#E7DFCE] py-3 text-[#45413A]">— {n}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-3xl">Beyond the engineering</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {humanSide.map((h) => (
              <div key={h.title} className="border-t border-[#E7DFCE] pt-4">
                <h3 className="text-lg">{h.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-[#45413A]">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NextChapter chapter="03 · Experience" title="The work, in order"
        text="Professional experience, education, and recognition — separated and complete."
        to="/experience" cta="Open experience" />
    </div>
  );
}
