import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Camera,
  ChefHat,
  Code2,
  Cpu,
  Database,
  Factory,
  GraduationCap,
  Heart,
  Languages,
  MapPin,
  Sparkles,
  Trophy,
  Workflow,
} from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

const chips = [
  'INTENSE Scholar',
  'Equipment Engineering',
  'BS Computer Engineering',
  'Mandarin Learner',
];

const stats = [
  { value: '2', label: 'Countries, one journey', detail: 'Bacolod → Kaohsiung' },
  { value: '5+', label: 'Years in operations', detail: 'Working since Grade 12' },
  { value: '2,000+', label: 'People supported', detail: 'Real-time workforce analytics' },
  { value: '10', label: 'Interns led', detail: 'Project Manager at iReply' },
];

const journey = [
  {
    period: 'Where it started',
    title: 'Bacolod City, Philippines',
    text: 'I started working in the BPO industry in Grade 12 and grew from Tier 1 Technical Support into real-time analytics, risk operations, and workforce management. That taught me how large systems behave when real people depend on them.',
  },
  {
    period: 'Engineering foundation',
    title: 'BS Computer Engineering — CHMSU',
    text: 'At Carlos Hilado Memorial State University, I built the hardware and software side: embedded systems, AIoT prototypes, full-stack tools, and a capstone pedestrian-safety system using Raspberry Pi vision and dynamic illumination.',
  },
  {
    period: 'February – April 2026',
    title: 'Systems Engineering Internship — iReply',
    text: 'I led a 10-member intern team as Project Manager, building a centralized digital signage and public-address controller that connects a React CMS, a Node.js/Firebase backend, and Raspberry Pi endpoints.',
  },
  {
    period: 'September 2026 — now',
    title: 'Kaohsiung, Taiwan — INTENSE Program',
    text: 'As an INTENSE Program scholar backed by Taiwan’s Ministry of Education and ASE, I’m pursuing post-baccalaureate Equipment Engineering at Cheng Shiu University — now studying semiconductor processes at the microscopic level while learning Mandarin and building a life in Taiwan.',
  },
];

const competencies = [
  {
    icon: <Factory size={20} />,
    name: 'Semiconductor Processes',
    desc: 'Photolithography, PVD/CVD thin films, plasma etching, ion implantation',
  },
  {
    icon: <Cpu size={20} />,
    name: 'Packaging & Equipment',
    desc: 'Electronic packaging, interconnects, equipment engineering fundamentals',
  },
  {
    icon: <Code2 size={20} />,
    name: 'Embedded & AIoT',
    desc: 'ESP32, Raspberry Pi, sensors, C++, edge hardware prototypes',
  },
  {
    icon: <Workflow size={20} />,
    name: 'Software & Automation',
    desc: 'React, Node.js, Python, workflow architecture, SOPs, systems of record',
  },
  {
    icon: <Database size={20} />,
    name: 'Data & Operations',
    desc: 'SQL, ETL, Looker, real-time reporting, workforce analytics',
  },
  {
    icon: <BrainCircuit size={20} />,
    name: 'AI Workflows',
    desc: 'LangChain, Gemini API, RAG pipelines, agentic automation',
  },
];

const nowLearning = [
  'Semiconductor packaging & processing',
  'Electronics circuits & embedded systems',
  'Taiwanese Mandarin — 華語文一',
  'How equipment, process, and people meet on the fab floor',
];

const humanSide = [
  {
    icon: <Trophy size={18} />,
    title: 'On the court',
    text: 'Volleyball and badminton — my reset button after long study days.',
  },
  {
    icon: <ChefHat size={18} />,
    title: 'In the kitchen',
    text: 'I invent recipes. Chicken Inasal and Sinigang from home; 水餃 and 牛肉麵 in Taiwan.',
  },
  {
    icon: <Camera size={18} />,
    title: 'Under the sky',
    text: 'Mountains, beaches, unfamiliar cities — and astrophotography when the night is clear.',
  },
  {
    icon: <Heart size={18} />,
    title: 'On paper',
    text: 'Drawing and painting, plus games with friends when the schedule allows.',
  },
];

export default function About() {
  return (
    <div className="relative overflow-hidden py-4 md:py-6">
      {/* Warm ambient background — layered, not a void */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#d4af37]/15 blur-[110px]" />
      <div className="pointer-events-none absolute top-1/3 -left-24 h-[380px] w-[380px] rounded-full bg-blue-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-[320px] w-[320px] rounded-full bg-orange-400/10 blur-[130px]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(212,175,55,0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'linear-gradient(to bottom, black 0%, transparent 45%, transparent 70%, black 100%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, black 0%, transparent 45%, transparent 70%, black 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-1 md:px-2">
        {/* Header */}
        <motion.div {...fadeUp} transition={{ duration: 0.55 }} className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <Sparkles size={16} className="text-[#d4af37]" />
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#d4af37]">
              About Me // 關於我
            </span>
          </div>
          <h1 className="text-4xl font-black leading-[0.95] tracking-tighter md:text-6xl">
            Kumusta, I’m Joshua{' '}
            <span className="gold-glow bg-gradient-to-r from-[#d4af37] via-[#f3cf7a] to-[#d4af37] bg-clip-text text-transparent">
              柯亞哲
            </span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg">
            A Computer Engineer from Bacolod City, now based in{' '}
            <span className="font-bold text-white">Kaohsiung, Taiwan</span>, learning how
            semiconductors are made — and how the equipment behind them works. My path runs
            from enterprise operations and AIoT prototypes to the fab floor.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {chips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-[#f3cf7a]"
              >
                {chip}
              </span>
            ))}
            <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-gray-300">
              <MapPin size={12} className="text-[#d4af37]" /> Kaohsiung, Taiwan
            </span>
          </div>
        </motion.div>

        {/* Story + identity card */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.section
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="glass relative overflow-hidden rounded-[2rem] border-white/10 p-7 md:p-9 lg:col-span-7"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#d4af37]/10 blur-3xl" />
            <h2 className="relative mb-4 text-2xl font-black tracking-tight text-white">
              From operations floors to the fab floor
            </h2>
            <div className="relative space-y-4 leading-relaxed text-gray-300">
              <p>
                My journey is a bit unconventional. I worked while studying — scaling from
                technical support to real-time analytics for operations supporting{' '}
                <span className="font-semibold text-white">2,000+ employees</span> across the
                Philippines and El Salvador, including risk and threat management for
                VISA/STAR chargebacks. So I don’t just know how to build technology; I
                understand how enterprise systems behave at scale, and how real people use
                them under pressure.
              </p>
              <p>
                That systems mindset now points at semiconductors. At{' '}
                <span className="font-semibold text-white">Cheng Shiu University</span> through
                the <span className="font-semibold text-white">INTENSE Program</span> with{' '}
                <span className="font-semibold text-white">ASE</span>, I’m studying equipment
                engineering — photolithography, thin films, etching, packaging, and
                interconnects — while bringing my background in automation, data, and AIoT
                hardware with me.
              </p>
              <p>
                The goal is simple to say and hard to earn: become an equipment engineer who
                understands the machine, the process, the data, and the people — in English,
                and increasingly, in Mandarin.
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
                to="/gallery"
                className="glass flex items-center gap-2 rounded-xl border-white/15 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-gray-200 transition-all hover:border-[#d4af37]/40 hover:text-[#f3cf7a]"
              >
                Journey gallery <ArrowRight size={15} />
              </Link>
            </div>
          </motion.section>

          <motion.aside
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="relative overflow-hidden rounded-[2rem] border border-[#d4af37]/25 bg-gradient-to-br from-[#1a1405] via-[#0d0d0d] to-[#071120] p-7 md:p-8 lg:col-span-5"
          >
            <div className="pointer-events-none absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl" />
            <div className="relative flex items-start gap-5">
              <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-3xl border border-[#d4af37]/40 bg-[#d4af37]/10 shadow-[0_0_35px_rgba(212,175,55,0.25)]">
                <span className="text-2xl font-black tracking-tighter text-[#f3cf7a]">JC</span>
                <span className="text-[10px] font-bold tracking-[0.3em] text-gray-400">柯亞哲</span>
              </div>
              <div>
                <h2 className="text-xl font-black leading-tight text-white">
                  Joshua C. Cordova
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-gray-400">
                  Equipment Engineering student & Computer Engineer
                </p>
                <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-green-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                  In Taiwan · Studying & Building
                </span>
              </div>
            </div>

            <dl className="relative mt-7 space-y-3.5 text-sm">
              {[
                ['Now', 'Post-Baccalaureate Equipment Engineering, Cheng Shiu University'],
                ['Program', 'INTENSE — Ministry of Education × ASE'],
                ['Degree', 'BS Computer Engineering, CHMSU'],
                ['From', 'Bacolod City, Negros Occidental, Philippines'],
                ['Languages', 'English · Filipino · Mandarin (learning)'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0"
                >
                  <dt className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-widest text-[#d4af37]">
                    {label}
                  </dt>
                  <dd className="leading-relaxed text-gray-200">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        </div>

        {/* Stats */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4"
          aria-label="Journey highlights"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-3xl border-white/10 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/35 md:p-6"
            >
              <p className="gold-glow text-3xl font-black tracking-tight text-[#f3cf7a] md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-bold text-white">{stat.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-gray-400">{stat.detail}</p>
            </div>
          ))}
        </motion.section>

        {/* Journey timeline + now learning */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.section
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="glass rounded-[2rem] border-white/10 p-7 md:p-9 lg:col-span-7"
          >
            <h2 className="mb-7 flex items-center gap-3 text-xl font-black text-white">
              <GraduationCap size={20} className="text-[#d4af37]" /> The journey so far
            </h2>
            <ol className="relative space-y-7 border-l border-[#d4af37]/25 pl-7">
              {journey.map((step) => (
                <li key={step.title} className="relative">
                  <span className="absolute -left-[35px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#050505] bg-[#d4af37] shadow-[0_0_14px_rgba(212,175,55,0.7)]" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#d4af37]">
                    {step.period}
                  </p>
                  <h3 className="mt-1 font-black text-white">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{step.text}</p>
                </li>
              ))}
            </ol>
          </motion.section>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.section
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-[#071120] via-[#0a0a0a] to-[#141005] p-7 md:p-8"
            >
              <h2 className="mb-5 flex items-center gap-3 text-xl font-black text-white">
                <BookOpen size={20} className="text-[#f3cf7a]" /> Right now, I’m learning
              </h2>
              <ul className="space-y-3.5">
                {nowLearning.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-300">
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
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="glass flex-1 rounded-[2rem] border-white/10 p-7 md:p-8"
            >
              <h2 className="mb-3 text-xl font-black text-white">Where this is going</h2>
              <p className="text-sm leading-relaxed text-gray-400">
                I want to work where hardware, process, and software meet — semiconductor
                equipment and packaging, with automation and data as force multipliers. If
                you’re building in that space in Taiwan, I’d love to connect.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#d4af37] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-black transition-all hover:bg-white"
              >
                Let’s connect <ArrowRight size={15} />
              </Link>
            </motion.section>
          </div>
        </div>

        {/* Competencies */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.36 }}
          className="mb-6"
        >
          <h2 className="mb-5 font-mono text-sm uppercase tracking-[0.25em] text-gray-400">
            Core competencies
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {competencies.map((skill) => (
              <div
                key={skill.name}
                className="glass group flex gap-4 rounded-3xl border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/35"
              >
                <div className="h-fit shrink-0 rounded-2xl bg-[#050505]/80 p-3 text-gray-400 transition-all group-hover:text-[#d4af37] group-hover:shadow-[0_0_18px_rgba(212,175,55,0.25)]">
                  {skill.icon}
                </div>
                <div>
                  <h3 className="text-sm font-black tracking-wide text-white">{skill.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-400">{skill.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Human side */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#141005] via-[#0d0d0d] to-[#071120] p-7 md:p-9"
        >
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#d4af37]/10 blur-3xl" />
          <h2 className="relative mb-2 flex items-center gap-3 text-xl font-black text-white">
            <Heart size={20} className="text-[#f3cf7a]" /> Beyond the engineering
          </h2>
          <p className="relative mb-6 max-w-2xl text-sm leading-relaxed text-gray-400">
            The work matters, but so does the life around it. A few things that keep me
            curious, grounded, and happily fed:
          </p>
          <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {humanSide.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/35"
              >
                <div className="mb-3 w-fit rounded-xl bg-[#d4af37]/10 p-2.5 text-[#f3cf7a]">
                  {item.icon}
                </div>
                <h3 className="text-sm font-black text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-400">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
