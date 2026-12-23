import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SectionHead, StatRow } from '../components/PageChrome';
import { projects, experiences, education } from '../data/content';
import { galleryEntries } from '../data/galleryData';

/* Home = the whole story on one page. Deep-link routes keep the full chapters. */

const stats = [
  { value: '2', label: 'Countries, one journey', detail: 'Bacolod → Kaohsiung' },
  { value: '5+', label: 'Years working', detail: 'Operations, analytics, engineering' },
  { value: '2,000+', label: 'People supported', detail: 'Real-time workforce analytics' },
  { value: '7', label: 'Projects built', detail: 'Desktop, mobile, AI, hardware' },
];

const journey = [
  { place: 'Bacolod City', title: 'Where it started', text: 'Working since Grade 12 — technical support, risk operations, and real-time analytics for global teams.' },
  { place: 'CHMSU', title: 'Engineering foundation', text: 'BS Computer Engineering: embedded systems, AIoT prototypes, and a vision-guided capstone.' },
  { place: 'iReply', title: 'Leading a team', text: 'Project Manager for 10 interns building a digital signage & PA controller.' },
  { place: 'Kaohsiung, Taiwan', title: 'The current chapter', text: 'INTENSE scholar at Cheng Shiu University with ASE, studying equipment engineering and Mandarin.' },
];

export default function Home() {
  return (
    <div>
      {/* ——— Hero: the name is the design ——— */}
      <header className="fade-up border-b border-[#DDD3BF] pb-14 pt-4 md:pb-20 md:pt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="kicker">Portfolio · 作品集</p>
          <p className="kicker kicker-ink">Bacolod → Kaohsiung · Est. Grade 12</p>
        </div>
        <h1 className="mt-8 text-[clamp(3.4rem,11vw,9rem)] leading-[.95]">
          Joshua<br />Cordova <span className="text-[#24407C]">柯亞哲</span>
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-[1fr_22rem] md:items-end">
          <p className="max-w-2xl text-xl leading-relaxed text-[#45413A] md:text-2xl">
            Building systems, learning semiconductors. A Computer Engineer from Bacolod City,
            now based in Kaohsiung, Taiwan — bringing years of operations, analytics, and
            automation into the world of semiconductor equipment.
          </p>
          <div className="flex flex-wrap gap-2 md:justify-end">
            {['INTENSE Scholar', 'Equipment Engineering', 'BS Computer Engineering', 'Mandarin Learner'].map((c) => (
              <span key={c} className="pill">{c}</span>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/projects" className="btn">See my projects <ArrowRight size={15} /></Link>
          <Link to="/resume" className="btn btn-ghost">Check résumé</Link>
          <Link to="/contact" className="btn btn-ghost">Contact me</Link>
        </div>
      </header>

      <div className="pt-12"><StatRow stats={stats} /></div>

      {/* ——— 01 About summary ——— */}
      <section className="py-10 md:py-16">
        <SectionHead no="01" label="About · 關於我" title="From operations floors to the fab floor" />
        <div className="grid gap-10 md:grid-cols-[1fr_20rem]">
          <div className="max-w-2xl space-y-5 text-[1.05rem] leading-relaxed text-[#45413A]">
            <p>I worked while studying — scaling from technical support to real-time analytics for
              operations supporting <strong className="text-[#1C1A17]">2,000+ employees</strong>, then
              leading a 10-person intern team building hardware-software systems.</p>
            <p>Now that systems mindset points at semiconductors: packaging, processing, equipment,
              and the data that ties them together — in English, and increasingly, in Mandarin.</p>
            <p><Link to="/about" className="textlink">Read the full story →</Link></p>
          </div>
          <aside className="border-t-[3px] border-[#1C1A17] pt-5">
            <p className="kicker">Current chapter · Kaohsiung</p>
            <h3 className="mt-3 text-2xl leading-tight">INTENSE Scholar — Equipment Engineering</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#45413A]">
              Post-baccalaureate studies at Cheng Shiu University, backed by Taiwan’s Ministry of
              Education and ASE — photolithography, thin films, etching, packaging, and interconnects.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Photolithography', 'PVD / CVD', 'Plasma Etching', 'Packaging', 'Mandarin 華語文一'].map((t) => (
                <span key={t} className="pill">{t}</span>
              ))}
            </div>
          </aside>
        </div>
        <ol className="mt-16 grid gap-0 border-t border-[#DDD3BF] md:grid-cols-4">
          {journey.map((s, i) => (
            <li key={s.place} className={`py-7 pr-6 ${i > 0 ? 'border-t border-[#E7DFCE] md:border-l md:border-t-0 md:pl-6' : ''}`}>
              <p className="serif text-lg text-[#24407C]">{String(i + 1).padStart(2, '0')}</p>
              <p className="kicker kicker-ink mt-2">{s.place}</p>
              <h3 className="mt-1 text-xl">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#45413A]">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ——— 02 Selected work ——— */}
      <section className="py-10 md:py-16">
        <SectionHead no="02" label="Selected work · 專案" title="Things I’ve built & shipped">
          Seven projects — personal software, hardware prototypes, AI agents, and enterprise
          systems. Open the index for each full story.
        </SectionHead>
        <div>
          {projects.map((p, i) => (
            <Link key={p.id} to="/projects" className="index-row group" aria-label={`${p.title} — open projects`}>
              <span className="index-num">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="index-title block group-hover:text-[#24407C]">{p.title}</span>
                <span className="mt-2 block max-w-2xl text-[#45413A]">{p.description}</span>
              </span>
              <span className="hidden text-right md:block">
                <span className="kicker kicker-ink block">{p.category}</span>
                <span className="mt-1 block text-sm text-[#6B6459]">{p.status}</span>
              </span>
            </Link>
          ))}
          <div className="border-t border-[#DDD3BF]" />
        </div>
      </section>

      {/* ——— 03 Experience / Education split ——— */}
      <section className="py-10 md:py-16">
        <SectionHead no="03" label="Experience · 經歷" title="Professional, then education" />
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h3 className="kicker mb-2">03A · Professional</h3>
            {experiences.map((e) => (
              <article key={e.role} className="border-t border-[#DDD3BF] py-6">
                <p className="text-sm text-[#6B6459]">{e.date} · {e.location}</p>
                <h4 className="serif mt-1 text-2xl leading-tight">{e.role}</h4>
                <p className="mt-1 font-semibold text-[#24407C]">{e.entity}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#45413A]">{e.description}</p>
              </article>
            ))}
          </div>
          <div>
            <h3 className="kicker mb-2">03B · Education &amp; credentials</h3>
            {education.map((e) => (
              <article key={e.title} className="border-t border-[#DDD3BF] py-6">
                <p className="text-sm text-[#6B6459]">{e.date}</p>
                <h4 className="serif mt-1 text-2xl leading-tight">{e.title}</h4>
                <p className="mt-1 font-semibold text-[#24407C]">{e.entity}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#45413A]">{e.text}</p>
              </article>
            ))}
            <p className="border-t border-[#DDD3BF] pt-6">
              <Link to="/experience" className="textlink">Full experience, threads &amp; commendations →</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ——— 04 Gallery highlights ——— */}
      <section className="py-10 md:py-16">
        <SectionHead no="04" label="Gallery · 相簿" title="Journey field logs">
          Milestones across engineering, community, career, and travels.
        </SectionHead>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {galleryEntries.slice(0, 8).map((g) => (
            <Link key={g.id} to="/gallery" className="group block">
              {g.coverImage
                ? <img src={g.coverImage} alt={g.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                : <div role="img" aria-label={g.title} className="flex aspect-[4/3] w-full items-center justify-center bg-[#F1EADD] text-[.65rem] uppercase tracking-[.3em] text-[#6B6459]">Field Log</div>}
              <p className="kicker kicker-ink mt-3">{g.date} · {g.location}</p>
              <h3 className="mt-1 text-lg leading-snug group-hover:text-[#24407C]">{g.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* ——— 05 Contact ——— */}
      <section className="border-t-[3px] border-[#1C1A17] py-14 md:py-20">
        <p className="kicker">05 · Contact · 聯絡</p>
        <h2 className="mt-4 max-w-3xl text-5xl leading-[1.02] md:text-7xl">Let’s connect.</h2>
        <p className="mt-5 max-w-2xl text-lg text-[#45413A]">
          Based in Kaohsiung, Taiwan. I’m especially happy to talk semiconductor equipment,
          AIoT systems, automation, and life in Taiwan.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="btn">Send a message <ArrowRight size={15} /></Link>
          <a className="btn btn-ghost" href="mailto:joshuacondezcordova29@gmail.com">
            joshuacondezcordova29@gmail.com <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    </div>
  );
}
