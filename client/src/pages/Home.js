import React from 'react';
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
} from 'lucide-react';
import { AmbientBackground, PageHeader, StatRow, NextChapter } from '../components/PageChrome';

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

export default function Home() {
  return (
    <div className="relative overflow-hidden py-4 md:py-6">
      <AmbientBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-1 md:px-2">
        <PageHeader
          chapter="Chapter 01"
          eyebrow="Home // 首頁 — start the journey"
          title="Building systems,"
          accent="learning semiconductors"
          chips={[
            'INTENSE Scholar',
            'Equipment Engineering',
            'BS Computer Engineering',
            'Mandarin Learner',
          ]}
        >
          Kumusta, I’m <span className="font-bold text-white">Joshua Cordova 柯亞哲</span> — a
          Computer Engineer from Bacolod City, now based in{' '}
          <span className="font-bold text-white">Kaohsiung, Taiwan</span>. I bring five years of
          operations, analytics, and automation into the world of semiconductor equipment.
        </PageHeader>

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
