import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Camera,
  ChefHat,
  Cpu,
  Factory,
  GraduationCap,
  Heart,
  Languages,
  MapPin,
  Trophy,
  MoveHorizontal,
  Sparkles,
} from 'lucide-react';
import { AmbientBackground, StatRow, NextChapter } from '../components/PageChrome';

const stats = [
  { value: '2', label: 'Countries, one journey', detail: 'Bacolod → Kaohsiung' },
  { value: '5+', label: 'Years working', detail: 'Operations, analytics, engineering' },
  { value: '2,000+', label: 'People supported', detail: 'Real-time workforce analytics' },
  { value: '7', label: 'Projects built', detail: 'Desktop, mobile, AI, hardware' },
];

const journey = [
  {
    place: 'Bacolod City',
    title: 'Where it started',
    text: 'Working since Grade 12 — technical support, risk operations, and real-time analytics for global teams.',
  },
  {
    place: 'CHMSU',
    title: 'Engineering foundation',
    text: 'BS Computer Engineering: embedded systems, AIoT prototypes, and a vision-guided capstone.',
  },
  {
    place: 'iReply',
    title: 'Leading a team',
    text: 'Project Manager for 10 interns building a digital signage & PA controller.',
  },
  {
    place: 'Kaohsiung, Taiwan',
    title: 'The current chapter',
    text: 'INTENSE scholar at Cheng Shiu University with ASE, studying equipment engineering and Mandarin.',
  },
];

const explore = [
  {
    to: '/about',
    icon: <Heart size={20} />,
    title: 'About',
    text: 'The person behind the systems — journey, competencies, and life beyond engineering.',
  },
  {
    to: '/projects',
    icon: <Cpu size={20} />,
    title: 'Projects',
    text: 'ESP32 security, an AI agent, pedestrian safety, and enterprise signage — click any card for the story.',
  },
  {
    to: '/experience',
    icon: <Factory size={20} />,
    title: 'Experience',
    text: 'From support queues to semiconductor equipment, with the receipts to match.',
  },
  {
    to: '/gallery',
    icon: <Camera size={20} />,
    title: 'Gallery',
    text: 'Field logs from DevFest and capstone defense to relocating to Taiwan.',
  },
];

const nowLearning = [
  'Semiconductor packaging & processing',
  'Electronics circuits & embedded systems',
  'Taiwanese Mandarin — 華語文一',
  'How equipment, process, and people meet on the fab floor',
];


function Skyline({ variant }) {
  // Decorative silhouettes only — no photos. Bacolod: low skyline + cane/mountain
  // ridges. Kaohsiung: harbour towers incl. a tall stepped tower silhouette.
  if (variant === 'bacolod') {
    return (
      <svg aria-hidden="true" viewBox="0 0 800 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[62%] w-full opacity-70">
        <path d="M0 210 L120 120 L240 185 L360 90 L500 175 L620 115 L800 200 L800 260 L0 260 Z" fill="rgba(122,102,72,.35)" />
        <path d="M0 260 L0 205 L70 205 L70 175 L120 175 L120 215 L190 215 L190 160 L235 160 L235 220 L330 220 L330 185 L405 185 L405 225 L500 225 L500 170 L555 170 L555 218 L650 218 L650 190 L720 190 L720 225 L800 225 L800 260 Z" fill="rgba(84,70,50,.55)" />
        {Array.from({ length: 26 }).map((_, i) => (
          <rect key={i} x={28 + (i * 29) % 740} y={196 + (i * 13) % 34} width="4" height="5" fill="rgba(250,247,242,.8)" />
        ))}
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 800 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[72%] w-full opacity-80">
      <path d="M0 260 L0 215 L60 215 L60 150 L105 150 L105 222 L165 222 L165 120 L205 120 L205 228 L285 228 L285 165 L340 165 L340 232 L430 232 L430 95 L452 60 L474 95 L474 232 L560 232 L560 140 L615 140 L615 225 L690 225 L690 175 L745 175 L745 228 L800 228 L800 260 Z" fill="rgba(36,64,124,.45)" />
      <path d="M0 248 Q200 236 400 248 T800 248 L800 260 L0 260 Z" fill="rgba(36,64,124,.25)" />
      {Array.from({ length: 34 }).map((_, i) => (
        <rect key={i} x={36 + (i * 23) % 730} y={140 + (i * 17) % 82} width="4" height="5" fill="rgba(250,247,242,.85)" />
      ))}
    </svg>
  );
}

function TwoWorldsSlider() {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);
  const dragging = useRef(false);

  const update = (clientX) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(92, Math.max(8, pct)));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55 }}
      className="glass mb-6 rounded-[2rem] border-[#E3DCCE] p-5 md:p-7"
      aria-label="Bacolod and Kaohsiung — drag to compare Joshua's two worlds"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-[#24407C]">Two worlds · drag the handle</p>
          <h2 className="text-2xl font-semibold text-[#1C1A17] md:text-3xl">Two worlds, <span className="text-[#24407C]">one journey</span></h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E3DCCE] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#45413A]">
          <MoveHorizontal size={13} className="text-[#35579E]" /> Bacolod ⇄ Kaohsiung
        </span>
      </div>

      <div
        ref={ref}
        role="slider"
        tabIndex={0}
        aria-label="Reveal Bacolod or Kaohsiung"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)} percent Bacolod revealed`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') { e.preventDefault(); setPos((v) => Math.max(8, v - 4)); }
          if (e.key === 'ArrowRight') { e.preventDefault(); setPos((v) => Math.min(92, v + 4)); }
        }}
        onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); update(e.clientX); }}
        onPointerMove={(e) => { if (dragging.current) update(e.clientX); }}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
        className="worlds-slider relative h-[340px] cursor-ew-resize select-none overflow-hidden rounded-[1.6rem] border border-[#E3DCCE] sm:h-[380px]"
      >
        {/* Kaohsiung — base layer (right / now) */}
        <div className="absolute inset-0 bg-[linear-gradient(150deg,#EDF1F7_0%,#DCE4F0_55%,#CBD8EA_100%)]">
          <Skyline variant="kaohsiung" />
          <div className="absolute right-5 top-5 max-w-[46%] text-right sm:right-7 sm:top-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#24407C]">Now · 22.62° N, 120.31° E</p>
            <h3 className="mt-1 text-3xl font-semibold tracking-tight text-[#1C1A17] sm:text-5xl">KAOHSIUNG <span className="text-[#24407C]">高雄</span></h3>
            <p className="mt-2 hidden text-sm leading-relaxed text-[#24407C]/85 sm:block">INTENSE scholar at Cheng Shiu University with ASE — equipment engineering, semiconductors, and Mandarin, one chapter at a time.</p>
            <div className="mt-3 hidden flex-wrap justify-end gap-1.5 md:flex">
              {['INTENSE', 'ASE', '華語文一'].map((t) => (
                <span key={t} className="rounded-full border border-[#C9D2E4] bg-[#24407C] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#24407C]">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bacolod — clipped layer (left / roots) */}
        <div className="absolute inset-0 bg-[linear-gradient(150deg,#F5EFE3_0%,#EBDFC9_55%,#DECFB2_100%)]"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Skyline variant="bacolod" />
          <div className="absolute left-5 top-5 max-w-[46%] sm:left-7 sm:top-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#35579E]">Roots · 10.67° N, 122.95° E</p>
            <h3 className="mt-1 text-3xl font-semibold tracking-tight text-[#1C1A17] sm:text-5xl">BACOLOD</h3>
            <p className="mt-2 hidden text-sm leading-relaxed text-[#45413A] sm:block">City of Smiles, Negros Occidental — working since Grade 12, BS Computer Engineering at CHMSU, and the operations floors that taught me systems.</p>
            <div className="mt-3 hidden flex-wrap gap-1.5 md:flex">
              {['CHMSU CpE', 'iReply', 'Chicken Inasal'].map((t) => (
                <span key={t} className="rounded-full border border-[#24407C]/35 bg-[#24407C]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#35579E]">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Handle */}
        <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${pos}%` }}>
          <span className="absolute inset-y-0 -left-px w-[2px] bg-gradient-to-b from-[#24407C] via-[#E3DCCE] to-[#35579E] shadow-sm" />
          <span className=" absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#24407C] text-[#FAF7F2] shadow-xl shadow-[#1C1A17]/10">
            <MoveHorizontal size={20} />
          </span>
        </div>
        <span className="pointer-events-none absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#35579E]">← Roots</span>
        <span className="pointer-events-none absolute bottom-4 right-5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#24407C]">Now →</span>
      </div>
      <p className="mt-4 text-center text-xs text-[#6B6459]">Drag, tap, or use ← → arrow keys — from Bacolod City, Philippines to Kaohsiung, Taiwan.</p>
    </motion.section>
  );
}

export default function Home() {
  return (
    <div className="relative overflow-hidden py-4 md:py-6">
      <AmbientBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-1 md:px-2">
        <motion.header initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="relative mb-10">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className=" rounded-full bg-[#24407C] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FAF7F2]">Chapter 01</span>
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-[#24407C]">
              <Sparkles size={15} /> Home // 首頁 — start the journey
            </span>
            <span className="hidden h-px flex-1 bg-gradient-to-r from-[#24407C]/50 via-[#35579E] to-transparent sm:block" />
          </div>

          <div className="relative" aria-label="Joshua Cordova, 柯亞哲">
            <h1 className="hero-giant relative">
              <span className=" text-[#1C1A17]">Joshua Cordova</span>
            </h1>
            <div className="relative -mt-2 flex flex-wrap items-end gap-x-5 gap-y-2 sm:-mt-4">
              <span className="hero-giant-zh font-semibold text-[#1C1A17]" lang="zh-Hant">柯亞哲</span>
            </div>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-[#1C1A17] md:text-4xl">
              Building systems,{' '}
              <span className="text-[#1C1A17]">learning semiconductors</span>
            </p>
          </div>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#45413A] md:text-lg">
            Kumusta, I’m <span className="font-bold text-[#1C1A17]">Joshua Cordova 柯亞哲</span> — a
            Computer Engineer from Bacolod City, now based in{' '}
            <span className="font-bold text-[#1C1A17]">Kaohsiung, Taiwan</span>. I bring five years of
            operations, analytics, and automation into the world of semiconductor equipment.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {['INTENSE Scholar', 'Equipment Engineering', 'BS Computer Engineering', 'Mandarin Learner'].map((chip) => (
              <span key={chip} className="rounded-full border border-[#24407C]/30 bg-[#24407C]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#35579E] transition-colors hover:border-[#C9D2E4] hover:text-[#24407C]">{chip}</span>
            ))}
          </div>
        </motion.header>

        {/* Hero: story + current chapter */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass relative overflow-hidden rounded-[2rem] border-[#E3DCCE] p-7 md:p-9 lg:col-span-7"
          >
            <h2 className="relative mb-4 text-2xl font-semibold tracking-tight text-[#1C1A17] md:text-3xl">
              From operations floors to the fab floor
            </h2>
            <div className="relative space-y-4 leading-relaxed text-[#45413A]">
              <p>
                I worked while studying — scaling from technical support to real-time analytics
                for operations supporting <span className="font-semibold text-[#1C1A17]">2,000+
                employees</span>, then leading a 10-person intern team building hardware-software
                systems.
              </p>
              <p>
                Now that systems mindset points at semiconductors: packaging, processing,
                equipment, and the data that ties them together — in English, and increasingly,
                in Mandarin.
              </p>
            </div>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="flex items-center gap-2 rounded-xl bg-[#24407C] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF7F2] shadow-lg shadow-[#1C1A17]/10 transition-all hover:bg-[#1C1A17]"
              >
                See my projects <ArrowRight size={15} />
              </Link>
              <Link
                to="/resume"
                className="glass flex items-center gap-2 rounded-xl border-[#E3DCCE] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#3E3A33] transition-all hover:border-[#24407C]/40 hover:text-[#35579E]"
              >
                Check resume <ArrowRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="glass flex items-center gap-2 rounded-xl border-[#E3DCCE] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#3E3A33] transition-all hover:border-[#24407C]/40 hover:text-[#35579E]"
              >
                Contact me <ArrowRight size={15} />
              </Link>
            </div>
          </motion.section>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="relative overflow-hidden rounded-[2rem] border border-[#24407C]/25 bg-gradient-to-br from-[#F3EEE5] via-[#F7F3EC] to-[#EDE6D8] p-7 md:p-8 lg:col-span-5"
          >
            <span className="relative inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-green-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
              Current chapter · Kaohsiung
            </span>
            <h2 className="relative mt-4 flex items-start gap-3 text-xl font-semibold leading-tight text-[#1C1A17] md:text-2xl">
              <GraduationCap size={26} className="mt-0.5 shrink-0 text-[#35579E]" />
              INTENSE Scholar — Equipment Engineering
            </h2>
            <p className="relative mt-3 text-sm leading-relaxed text-[#45413A]">
              Post-baccalaureate studies at Cheng Shiu University, backed by Taiwan’s Ministry of
              Education and ASE — photolithography, thin films, etching, packaging, and
              interconnects.
            </p>
            <div className="relative mt-5 flex flex-wrap gap-2">
              {['Photolithography', 'PVD / CVD', 'Plasma Etching', 'Packaging', 'Mandarin 華語文一'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#24407C]/30 bg-[#24407C]/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#35579E]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
            <p className="relative mt-5 flex items-center gap-2 text-sm text-[#6B6459]">
              <MapPin size={15} className="text-[#24407C]" /> Kaohsiung, Taiwan — originally
              Bacolod City, Philippines
            </p>
          </motion.aside>
        </div>

        <StatRow stats={stats} />

        <TwoWorldsSlider />

        {/* Journey strip */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="glass mb-6 rounded-[2rem] border-[#E3DCCE] p-7 md:p-9"
        >
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-[#24407C]">Follow the path ↓</p>
          <h2 className="mb-8 text-2xl font-semibold text-[#1C1A17]">The journey so far — Bacolod to the fab floor</h2>
          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <span className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-[#24407C] via-[#35579E] to-[#24407C] opacity-50 lg:block" />
            {journey.map((step, index) => (
              <div key={step.place} className="relative">
                <span className=" relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#24407C] to-[#35579E] font-mono text-sm font-semibold text-[#FAF7F2]">
                  {index + 1}
                </span>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#24407C]">
                  {step.place}
                </p>
                <h3 className="mt-1 font-semibold text-[#1C1A17]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B6459]">{step.text}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Explore + now learning */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="lg:col-span-7"
          >
            <h2 className="mb-5 font-mono text-sm uppercase tracking-[0.25em] text-[#6B6459]">
              Explore the site
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {explore.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="glass group rounded-3xl border-[#E3DCCE] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#24407C]/35"
                >
                  <div className="mb-4 w-fit rounded-2xl bg-[#FAF7F2]/80 p-3 text-[#6B6459] transition-all group-hover:text-[#24407C] group-hover:shadow-sm">
                    {item.icon}
                  </div>
                  <h3 className="flex items-center gap-2 font-semibold text-[#1C1A17] group-hover:text-[#35579E]">
                    {item.title}
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6B6459]">{item.text}</p>
                </Link>
              ))}
            </div>
          </motion.section>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="rounded-[2rem] border border-[#C9D2E4] bg-gradient-to-br from-[#F3EEE5] via-[#F7F3EC] to-[#EDE6D8] p-7 md:p-8"
            >
              <h2 className="mb-5 flex items-center gap-3 text-xl font-semibold text-[#1C1A17]">
                <BookOpen size={20} className="text-[#35579E]" /> Right now, I’m learning
              </h2>
              <ul className="space-y-3.5">
                {nowLearning.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#45413A]"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#24407C]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 rounded-2xl border border-[#E3DCCE] bg-[#FFFFFF] px-4 py-3 text-sm text-[#45413A]">
                <Languages size={16} className="shrink-0 text-[#24407C]" />
                你好，我是柯亞哲。很高興認識你！
                <span className="text-xs text-[#6B6459]">(still practicing!)</span>
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="glass flex-1 rounded-[2rem] border-[#E3DCCE] p-7 md:p-8"
            >
              <h2 className="mb-4 text-xl font-semibold text-[#1C1A17]">Beyond the engineering</h2>
              <div className="space-y-3.5 text-sm leading-relaxed text-[#6B6459]">
                <p className="flex items-start gap-3">
                  <Trophy size={16} className="mt-0.5 shrink-0 text-[#24407C]" />
                  Volleyball and badminton — my reset button after long study days.
                </p>
                <p className="flex items-start gap-3">
                  <ChefHat size={16} className="mt-0.5 shrink-0 text-[#24407C]" />
                  I invent recipes: Chicken Inasal and Sinigang from home; 水餃 and 牛肉麵 in
                  Taiwan.
                </p>
                <p className="flex items-start gap-3">
                  <Camera size={16} className="mt-0.5 shrink-0 text-[#24407C]" />
                  Mountains, beaches, unfamiliar cities — and astrophotography when the night is
                  clear.
                </p>
              </div>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#24407C] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF7F2] transition-all hover:bg-[#1C1A17]"
              >
                More about me <ArrowRight size={15} />
              </Link>
            </motion.section>
          </div>
        </div>

        <NextChapter chapter="02 · About" title="Meet the person behind the systems"
          text="The full story — working through college, leading teams, and crossing an ocean to study semiconductors."
          to="/about" cta="Continue to About" />
      </div>
    </div>
  );
}
