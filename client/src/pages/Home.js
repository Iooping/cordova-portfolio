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
        <path d="M0 210 L120 120 L240 185 L360 90 L500 175 L620 115 L800 200 L800 260 L0 260 Z" fill="rgba(20,12,2,.55)" />
        <path d="M0 260 L0 205 L70 205 L70 175 L120 175 L120 215 L190 215 L190 160 L235 160 L235 220 L330 220 L330 185 L405 185 L405 225 L500 225 L500 170 L555 170 L555 218 L650 218 L650 190 L720 190 L720 225 L800 225 L800 260 Z" fill="rgba(5,4,2,.88)" />
        {Array.from({ length: 26 }).map((_, i) => (
          <rect key={i} x={28 + (i * 29) % 740} y={196 + (i * 13) % 34} width="4" height="5" fill="rgba(243,207,122,.75)" />
        ))}
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 800 260" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[72%] w-full opacity-80">
      <path d="M0 260 L0 215 L60 215 L60 150 L105 150 L105 222 L165 222 L165 120 L205 120 L205 228 L285 228 L285 165 L340 165 L340 232 L430 232 L430 95 L452 60 L474 95 L474 232 L560 232 L560 140 L615 140 L615 225 L690 225 L690 175 L745 175 L745 228 L800 228 L800 260 Z" fill="rgba(2,6,16,.9)" />
      <path d="M0 248 Q200 236 400 248 T800 248 L800 260 L0 260 Z" fill="rgba(37,99,235,.35)" />
      {Array.from({ length: 34 }).map((_, i) => (
        <rect key={i} x={36 + (i * 23) % 730} y={140 + (i * 17) % 82} width="4" height="5" fill="rgba(147,197,253,.8)" />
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
      className="glass mb-6 rounded-[2rem] border-white/10 p-5 md:p-7"
      aria-label="Bacolod and Kaohsiung — drag to compare Joshua's two worlds"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-blue-300">Signature interaction · drag the handle</p>
          <h2 className="text-2xl font-black text-white md:text-3xl">Two worlds, <span className="bg-gradient-to-r from-[#d4af37] to-blue-400 bg-clip-text text-transparent">one journey</span></h2>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-gray-300">
          <MoveHorizontal size={13} className="text-[#f3cf7a]" /> Bacolod ⇄ Kaohsiung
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
        className="worlds-slider relative h-[340px] cursor-ew-resize select-none overflow-hidden rounded-[1.6rem] border border-white/10 sm:h-[380px]"
      >
        {/* Kaohsiung — base layer (right / now) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(59,130,246,.5),transparent_42%),linear-gradient(150deg,#071a33_0%,#0a2547_45%,#05080f_100%)]">
          <div className="circuit-bg absolute inset-0 opacity-70" />
          <Skyline variant="kaohsiung" />
          <div className="absolute right-5 top-5 max-w-[46%] text-right sm:right-7 sm:top-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-blue-300">Now · 22.62° N, 120.31° E</p>
            <h3 className="mt-1 text-3xl font-black tracking-tight text-white sm:text-5xl">KAOHSIUNG <span className="text-blue-300">高雄</span></h3>
            <p className="mt-2 hidden text-sm leading-relaxed text-blue-100/85 sm:block">INTENSE scholar at Cheng Shiu University with ASE — equipment engineering, semiconductors, and Mandarin, one chapter at a time.</p>
            <div className="mt-3 hidden flex-wrap justify-end gap-1.5 md:flex">
              {['INTENSE', 'ASE', '華語文一'].map((t) => (
                <span key={t} className="rounded-full border border-blue-300/30 bg-blue-400/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-blue-200">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bacolod — clipped layer (left / roots) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_15%,rgba(212,175,55,.55),transparent_45%),linear-gradient(150deg,#2a1a04_0%,#4a2c07_42%,#0d0802_100%)]"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Skyline variant="bacolod" />
          <div className="absolute left-5 top-5 max-w-[46%] sm:left-7 sm:top-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#f3cf7a]">Roots · 10.67° N, 122.95° E</p>
            <h3 className="mt-1 text-3xl font-black tracking-tight text-white sm:text-5xl">BACOLOD</h3>
            <p className="mt-2 hidden text-sm leading-relaxed text-amber-100/85 sm:block">City of Smiles, Negros Occidental — working since Grade 12, BS Computer Engineering at CHMSU, and the operations floors that taught me systems.</p>
            <div className="mt-3 hidden flex-wrap gap-1.5 md:flex">
              {['CHMSU CpE', 'iReply', 'Chicken Inasal'].map((t) => (
                <span key={t} className="rounded-full border border-[#d4af37]/35 bg-[#d4af37]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f3cf7a]">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Handle */}
        <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${pos}%` }}>
          <span className="absolute inset-y-0 -left-px w-[2px] bg-gradient-to-b from-[#d4af37] via-white to-blue-500 shadow-[0_0_18px_rgba(212,175,55,.8)]" />
          <span className="animate-pulse-ring absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d4af37] text-black shadow-xl shadow-black/50">
            <MoveHorizontal size={20} />
          </span>
        </div>
        <span className="pointer-events-none absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.25em] text-[#f3cf7a]">← Roots</span>
        <span className="pointer-events-none absolute bottom-4 right-5 font-mono text-[10px] uppercase tracking-[0.25em] text-blue-300">Now →</span>
      </div>
      <p className="mt-4 text-center text-xs text-gray-500">Drag, tap, or use ← → arrow keys — from Bacolod City, Philippines to Kaohsiung, Taiwan.</p>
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
            <span className="animate-pulse-ring rounded-full bg-[#d4af37] px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-black">Chapter 01</span>
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-[#d4af37]">
              <Sparkles size={15} /> Home // 首頁 — start the journey
            </span>
            <span className="hidden h-px flex-1 bg-gradient-to-r from-[#d4af37]/50 via-blue-500/40 to-transparent sm:block" />
          </div>

          <div className="relative" aria-label="Joshua Cordova, 柯亞哲">
            <span aria-hidden="true" className="text-outline-blue pointer-events-none absolute -top-8 right-0 hidden select-none font-black uppercase leading-none tracking-tighter opacity-60 lg:block lg:text-[7rem]">Cordova</span>
            <h1 className="hero-giant relative font-black uppercase">
              <span className="gold-glow bg-gradient-to-r from-[#d4af37] via-[#f3cf7a] to-blue-400 bg-clip-text text-transparent">Joshua</span>
            </h1>
            <div className="relative -mt-2 flex flex-wrap items-end gap-x-5 gap-y-2 sm:-mt-4">
              <span className="hero-giant-zh font-black text-white" lang="zh-Hant">柯亞哲</span>
              <span className="text-outline-gold select-none pb-2 text-4xl font-black uppercase tracking-tight sm:text-6xl" aria-hidden="true">Cordova</span>
            </div>
            <p className="mt-4 text-2xl font-black tracking-tight text-white md:text-4xl">
              Building systems,{' '}
              <span className="bg-gradient-to-r from-[#d4af37] via-[#f3cf7a] to-blue-400 bg-clip-text text-transparent">learning semiconductors</span>
            </p>
          </div>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg">
            Kumusta, I’m <span className="font-bold text-white">Joshua Cordova 柯亞哲</span> — a
            Computer Engineer from Bacolod City, now based in{' '}
            <span className="font-bold text-white">Kaohsiung, Taiwan</span>. I bring five years of
            operations, analytics, and automation into the world of semiconductor equipment.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {['INTENSE Scholar', 'Equipment Engineering', 'BS Computer Engineering', 'Mandarin Learner'].map((chip) => (
              <span key={chip} className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#f3cf7a] transition-colors hover:border-blue-400/50 hover:text-blue-200">{chip}</span>
            ))}
          </div>
        </motion.header>

        {/* Hero: story + current chapter */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass relative overflow-hidden rounded-[2rem] border-white/10 p-7 md:p-9 lg:col-span-7"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#d4af37]/10 blur-3xl" />
            <h2 className="relative mb-4 text-2xl font-black tracking-tight text-white md:text-3xl">
              From operations floors to the fab floor
            </h2>
            <div className="relative space-y-4 leading-relaxed text-gray-300">
              <p>
                I worked while studying — scaling from technical support to real-time analytics
                for operations supporting <span className="font-semibold text-white">2,000+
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
                className="flex items-center gap-2 rounded-xl bg-[#d4af37] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-black shadow-lg shadow-[#d4af37]/20 transition-all hover:bg-white"
              >
                See my projects <ArrowRight size={15} />
              </Link>
              <Link
                to="/resume"
                className="glass flex items-center gap-2 rounded-xl border-white/15 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-gray-200 transition-all hover:border-[#d4af37]/40 hover:text-[#f3cf7a]"
              >
                Check resume <ArrowRight size={15} />
              </Link>
              <Link
                to="/contact"
                className="glass flex items-center gap-2 rounded-xl border-white/15 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-gray-200 transition-all hover:border-[#d4af37]/40 hover:text-[#f3cf7a]"
              >
                Contact me <ArrowRight size={15} />
              </Link>
            </div>
          </motion.section>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="relative overflow-hidden rounded-[2rem] border border-[#d4af37]/25 bg-gradient-to-br from-[#1a1405] via-[#0d0d0d] to-[#071120] p-7 md:p-8 lg:col-span-5"
          >
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-green-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
              Current chapter · Kaohsiung
            </span>
            <h2 className="relative mt-4 flex items-start gap-3 text-xl font-black leading-tight text-white md:text-2xl">
              <GraduationCap size={26} className="mt-0.5 shrink-0 text-[#f3cf7a]" />
              INTENSE Scholar — Equipment Engineering
            </h2>
            <p className="relative mt-3 text-sm leading-relaxed text-gray-300">
              Post-baccalaureate studies at Cheng Shiu University, backed by Taiwan’s Ministry of
              Education and ASE — photolithography, thin films, etching, packaging, and
              interconnects.
            </p>
            <div className="relative mt-5 flex flex-wrap gap-2">
              {['Photolithography', 'PVD / CVD', 'Plasma Etching', 'Packaging', 'Mandarin 華語文一'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#f3cf7a]"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
            <p className="relative mt-5 flex items-center gap-2 text-sm text-gray-400">
              <MapPin size={15} className="text-[#d4af37]" /> Kaohsiung, Taiwan — originally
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
          className="glass mb-6 rounded-[2rem] border-white/10 p-7 md:p-9"
        >
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.3em] text-blue-300">Follow the path ↓</p>
          <h2 className="mb-8 text-2xl font-black text-white">The journey so far — Bacolod to the fab floor</h2>
          <div className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <span className="pointer-events-none absolute left-0 right-0 top-5 hidden h-px bg-gradient-to-r from-[#d4af37] via-blue-500 to-[#d4af37] opacity-50 lg:block" />
            {journey.map((step, index) => (
              <div key={step.place} className="relative">
                <span className="animate-pulse-ring relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#d4af37] to-blue-600 font-mono text-sm font-black text-black">
                  {index + 1}
                </span>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4af37]">
                  {step.place}
                </p>
                <h3 className="mt-1 font-black text-white">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{step.text}</p>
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
            <h2 className="mb-5 font-mono text-sm uppercase tracking-[0.25em] text-gray-400">
              Explore the site
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {explore.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="glass group rounded-3xl border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/35"
                >
                  <div className="mb-4 w-fit rounded-2xl bg-[#050505]/80 p-3 text-gray-400 transition-all group-hover:text-[#d4af37] group-hover:shadow-[0_0_18px_rgba(212,175,55,0.25)]">
                    {item.icon}
                  </div>
                  <h3 className="flex items-center gap-2 font-black text-white group-hover:text-[#f3cf7a]">
                    {item.title}
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{item.text}</p>
                </Link>
              ))}
            </div>
          </motion.section>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-[#071120] via-[#0a0a0a] to-[#141005] p-7 md:p-8"
            >
              <h2 className="mb-5 flex items-center gap-3 text-xl font-black text-white">
                <BookOpen size={20} className="text-[#f3cf7a]" /> Right now, I’m learning
              </h2>
              <ul className="space-y-3.5">
                {nowLearning.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-gray-300"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d4af37]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-gray-300">
                <Languages size={16} className="shrink-0 text-[#d4af37]" />
                你好，我是柯亞哲。很高興認識你！
                <span className="text-xs text-gray-500">(still practicing!)</span>
              </p>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="glass flex-1 rounded-[2rem] border-white/10 p-7 md:p-8"
            >
              <h2 className="mb-4 text-xl font-black text-white">Beyond the engineering</h2>
              <div className="space-y-3.5 text-sm leading-relaxed text-gray-400">
                <p className="flex items-start gap-3">
                  <Trophy size={16} className="mt-0.5 shrink-0 text-[#d4af37]" />
                  Volleyball and badminton — my reset button after long study days.
                </p>
                <p className="flex items-start gap-3">
                  <ChefHat size={16} className="mt-0.5 shrink-0 text-[#d4af37]" />
                  I invent recipes: Chicken Inasal and Sinigang from home; 水餃 and 牛肉麵 in
                  Taiwan.
                </p>
                <p className="flex items-start gap-3">
                  <Camera size={16} className="mt-0.5 shrink-0 text-[#d4af37]" />
                  Mountains, beaches, unfamiliar cities — and astrophotography when the night is
                  clear.
                </p>
              </div>
              <Link
                to="/about"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#d4af37] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-black transition-all hover:bg-white"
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
