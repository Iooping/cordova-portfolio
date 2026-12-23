import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AmbientBackground, NextChapter } from '../components/PageChrome';
import {
  Activity,
  ArrowRight,
  Award,
  Factory,
  GraduationCap,
  Headset,
  MapPin,
  Network,
  ShieldAlert,
  Sparkles,
  Terminal,
} from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

const stats = [
  { value: '5+', label: 'Years working', detail: 'Since Grade 12, alongside studies' },
  { value: '2,000+', label: 'Employees supported', detail: 'Across 17 lines of business' },
  { value: '10', label: 'Interns led', detail: 'As Project Manager at iReply' },
  { value: 'Top 5%', label: 'WFM performer', detail: 'Recognized via Pro5.ai' },
];

const experiences = [
  {
    role: 'Systems Engineering Intern — Project Manager & Team Lead',
    entity: 'iReply Back Office Services Inc.',
    date: 'Feb – Apr 2026',
    location: 'Bacolod City, PH',
    icon: <Terminal size={20} className="text-[#24407C]" />,
    description:
      'Led a 10-member intern team through a 300-hour software development mentorship. We architected a Remote Digital Signage & PA Controller — a React CMS, Node.js/Firebase state backend, and Raspberry Pi edge players capable of real-time emergency public-address interrupts.',
    highlights: ['10-person team', '300-hour internship', 'Hardware + full-stack'],
    tags: ['React / CMS', 'Node.js', 'Firebase', 'Raspberry Pi', 'AIoT'],
  },
  {
    role: 'Digital Marketing & Operations Specialist',
    entity: 'STAR Network Foundation (via Doneverse)',
    date: 'Oct 2025 – Apr 2026',
    location: 'Remote',
    icon: <Network size={20} className="text-[#24407C]" />,
    description:
      'Operational backbone for the Reaching & Rooted team: guardian of the Monday.com system of record, technical builds for funnels and order forms in GoHighLevel and Kajabi, and SOPs that turn complex processes into repeatable, scalable workflows.',
    highlights: ['Workflow architecture', 'CRM automation', 'SOP development'],
    tags: ['GoHighLevel', 'Kajabi', 'Monday.com', 'CRM Automation'],
  },
  {
    role: 'Digital Marketing Virtual Assistant (DMVA)',
    entity: 'Doneverse (formerly Outsourced Doers)',
    date: 'Sep 2025 – Aug 2026',
    location: 'Remote',
    icon: <Network size={20} className="text-cyan-400" />,
    description:
      'Technical builds for marketing funnels in GoHighLevel and Kajabi — order forms, upsell pages, and backend CRM automation — plus end-to-end email campaigns, cold outreach, LinkedIn SEO, and social scheduling that drive lead capture and brand visibility.',
    highlights: ['Funnel engineering', 'CRM automation', 'Email campaigns'],
    tags: ['GoHighLevel', 'Kajabi', 'SEO', 'Automation'],
  },
  {
    role: 'WFM Real-Time Analyst',
    entity: 'Ubiquity — Client: OURO',
    date: 'Apr 2024 – Apr 2025',
    location: 'Philippines / El Salvador operations',
    icon: <Activity size={20} className="text-green-400" />,
    description:
      'Managed real-time adherence, call volume, and service levels for 2,000+ employees across 17 business lines for a major US fintech client, producing performance reports for executive leadership in the Philippines and El Salvador.',
    highlights: ['2,000+ employees', '17 business lines', 'Executive reporting'],
    tags: ['Workforce Management', 'Data Analytics', 'Forecasting'],
  },
  {
    role: 'Risk Operations Analyst',
    entity: 'Ubiquity — Client: CHIME',
    date: 'May 2022 – Apr 2024',
    location: 'Philippines',
    icon: <ShieldAlert size={20} className="text-red-400" />,
    description:
      'Handled high-risk financial transactions, VISA/STAR chargeback disputes, and fraud detection. Delivered weekly risk-analysis presentations to executive stakeholders and helped standardize fraud-prevention procedures.',
    highlights: ['Fraud detection', 'Chargeback disputes', 'Compliance'],
    tags: ['Risk Analysis', 'Fintech Compliance', 'Anomaly Detection'],
  },
  {
    role: 'Tier 1 Technical Support',
    entity: 'iQor & Panasiatic Solutions',
    date: 'Apr 2021 – May 2022',
    location: 'Philippines',
    icon: <Headset size={20} className="text-purple-400" />,
    description:
      'Awarded Top Agent for Q4 at Panasiatic (Tracfone / PagePlus / Total Wireless) and supported METRO by T-Mobile customers at iQor. Provided technical troubleshooting for mobile hardware, network connectivity, and provisioning failures, managing high-tension accounts under strict PCI-DSS standards. This is where the systems mindset started.',
    highlights: ['Top Agent — Q4', 'PCI-DSS', 'Hardware diagnostics'],
    tags: ['Tech Diagnostics', 'Telecommunications', 'Customer Operations'],
  },
];

const education = [
  {
    title: 'Post-Baccalaureate Equipment Engineering',
    entity: 'Cheng Shiu University — Kaohsiung, Taiwan',
    date: 'Sep 2026 – Present',
    text: 'INTENSE Program scholar backed by Taiwan’s Ministry of Education and ASE. Coursework across semiconductor packaging and processing, electronics circuits, embedded systems, and Taiwanese Mandarin (華語文一).',
    tags: ['INTENSE', 'ASE', 'Semiconductor', 'Mandarin'],
  },
  {
    title: 'BS Computer Engineering',
    entity: 'Carlos Hilado Memorial State University',
    date: '2022 – 2026',
    text: 'Capstone: “Pedestrian Lane with Dynamic Line-by-Line Illumination for Night-Time Safety” — Raspberry Pi 4, NoIR night vision, and a custom YOLO11n detection model, defended May 2026. ICpEP School Edition Business Manager, AY 2025–2026.',
    tags: ['Embedded Systems', 'Computer Vision', 'AIoT'],
  },
  {
    title: 'Google Professional Certificates',
    entity: 'Google',
    date: 'Completed',
    text: 'UX Design, Cybersecurity, IT Support, Business Intelligence, and AI Essentials — plus Agile Project Management (HP LIFE), Advanced Commands in Linux, TOEIC Listening & Reading 935 (ETS, Mar 2026), EF SET English C1 Advanced, Cisco Networking Basics, MATLAB Data Analysis, LinkedIn Learning project-management certificates, and Top 5% Performer recognition as a Workforce Manager via Pro5.ai. GDG Bacolod: DevFest 2023–2025, Build with AI 2025–2026, I/O Extended 2025.',
    tags: ['UX Design', 'Cybersecurity', 'IT Support', 'Business Intelligence'],
  },
];

const threads = [
  {
    title: 'Systems at scale',
    text: 'From 2,000-person operations to fab equipment, I care about how the whole system behaves — not just one part.',
  },
  {
    title: 'Data under pressure',
    text: 'Real-time analytics and risk work taught me to spot anomalies early and decide with evidence.',
  },
  {
    title: 'Hardware + software',
    text: 'Embedded prototypes, edge devices, and full-stack tools — I build across the boundary.',
  },
  {
    title: 'Leading people',
    text: 'Project-managing a 10-person team showed me that clear systems make good teams faster.',
  },
];

function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.35em] text-[#24407C]">{eyebrow}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-[#24407C]/50 via-[#E3DCCE] to-transparent" />
      </div>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#1C1A17] md:text-4xl">{title}</h2>
      {text ? <p className="mt-3 max-w-2xl leading-relaxed text-[#6B6459]">{text}</p> : null}
    </div>
  );
}

export default function Experience() {
  return (
    <div className="relative overflow-hidden py-8 md:py-12">
      <AmbientBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-1 md:px-2">
        {/* Header */}
        <motion.div {...fadeUp} transition={{ duration: 0.55 }} className="mb-14 md:mb-16">
          <div className="mb-3 flex items-center gap-3">
            <Sparkles size={16} className="text-[#24407C]" />
            <span className=" rounded-full bg-[#24407C] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#FAF7F2]">Chapter 03</span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#24407C]">
              Experience // 經歷
            </span>
          </div>
          <h1 className="text-4xl font-semibold leading-[0.95] tracking-tighter md:text-6xl">
            From support queues{' '}
            <span className=" bg-gradient-to-r from-[#24407C] via-[#35579E] to-[#24407C] bg-clip-text text-transparent">
              to semiconductor equipment
            </span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#45413A] md:text-lg">
            Five years of operations, analytics, and engineering — starting in Bacolod City,
            now continuing in <span className="font-bold text-[#1C1A17]">Kaohsiung, Taiwan</span>.
            Every role taught me something I still use.
          </p>
        </motion.div>

        {/* Featured: current chapter */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="relative mb-10 overflow-hidden rounded-[2rem] border border-[#24407C]/30 bg-gradient-to-br from-[#F3EEE5] via-[#F7F3EC] to-[#EDE6D8] p-8 md:p-12"
        >
          <div className="relative grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-green-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                Current chapter · Sep 2026 – Present
              </span>
              <h2 className="mt-4 flex items-start gap-3 text-2xl font-semibold leading-tight text-[#1C1A17] md:text-3xl">
                <Factory size={28} className="mt-1 shrink-0 text-[#35579E]" />
                INTENSE Scholar — Equipment Engineering in Taiwan
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-[#45413A]">
                Post-baccalaureate Equipment Engineering at{' '}
                <span className="font-semibold text-[#1C1A17]">Cheng Shiu University</span>, backed
                by Taiwan’s Ministry of Education and{' '}
                <span className="font-semibold text-[#1C1A17]">ASE</span> through the INTENSE
                Program. I’m transitioning from software and embedded systems into
                semiconductor manufacturing — learning how chips are packaged, processed, and
                tested, while adapting to life and Mandarin studies in Kaohsiung.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  'Photolithography',
                  'PVD / CVD Thin Films',
                  'Plasma Etching',
                  'Ion Implantation',
                  'Electronic Packaging',
                  'Mandarin 華語文一',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#24407C]/30 bg-[#24407C]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#35579E]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3 lg:col-span-4">
              {[
                ['Program', 'INTENSE — MOE × ASE'],
                ['School', 'Cheng Shiu University'],
                ['Base', 'Kaohsiung, Taiwan'],
                ['Focus', 'Equipment · Packaging · Process'],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-[#E3DCCE] bg-white/[0.04] px-5 py-3.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#24407C]">
                    {label}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#1C1A17]">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Stats */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mb-24 grid grid-cols-2 gap-5 md:gap-6 lg:grid-cols-4"
          aria-label="Experience highlights"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-3xl border-[#E3DCCE] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#24407C]/35 md:p-6"
            >
              <p className=" text-3xl font-semibold tracking-tight text-[#35579E] md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#1C1A17]">{stat.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#6B6459]">{stat.detail}</p>
            </div>
          ))}
        </motion.section>

        {/* Professional experience */}
        <section aria-label="Professional experience" className="mb-24 md:mb-28">
          <SectionHeader eyebrow="03A · Professional" title="Professional experience" text="The work itself — five years of operations, analytics, marketing systems, and engineering leadership." />
          <motion.section
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mx-auto max-w-4xl"
          >
            <div className="relative">
              <div className="absolute bottom-4 left-[27px] top-4 w-[2px] bg-gradient-to-b from-[#24407C] via-[#E3DCCE] to-transparent" />
              <div className="flex flex-col gap-8">
                {experiences.map((exp) => (
                  <article key={exp.role} className="group relative flex gap-5 md:gap-7">
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#E3DCCE] bg-[#FAF7F2] transition-all duration-500 group-hover:border-[#24407C] group-hover:shadow-sm">
                      {exp.icon}
                    </div>
                    <div className="glass relative flex-1 overflow-hidden rounded-[1.75rem] border-[#E3DCCE] p-7 transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#24407C]/30 md:p-9">
                      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FFFFFF] blur-3xl transition-colors duration-500 group-hover:bg-[#24407C]/10" />
                      <div className="relative">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="max-w-md text-lg font-semibold leading-snug text-[#1C1A17] transition-colors group-hover:text-[#35579E] md:text-xl">
                            {exp.role}
                          </h3>
                          <span className="whitespace-nowrap rounded-full border border-[#24407C]/25 bg-[#24407C]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-[#35579E]">
                            {exp.date}
                          </span>
                        </div>
                        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-widest text-[#6B6459]">
                          {exp.entity}
                          <span className="flex items-center gap-1 font-mono text-[10px] normal-case tracking-normal text-[#6B6459]">
                            <MapPin size={11} className="text-[#24407C]" /> {exp.location}
                          </span>
                        </p>
                        <p className="mt-3.5 text-sm leading-relaxed text-[#6B6459]">
                          {exp.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {exp.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="flex items-center gap-1.5 rounded-lg bg-[#24407C]/10 px-2.5 py-1 text-[11px] font-semibold text-[#35579E]"
                            >
                              <Award size={11} /> {highlight}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E3DCCE] pt-4">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-[#E3DCCE] bg-[#FAF7F2]/50 px-2.5 py-1 font-mono text-[10px] text-[#45413A]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </motion.section>
        </section>

        {/* Education & credentials — distinct band */}
        <section aria-label="Education and credentials" className="relative mb-24 overflow-hidden rounded-[2.5rem] border border-[#C9D2E4] bg-gradient-to-br from-[#F3EEE5] via-[#F7F3EC] to-[#F3EEE5] p-8 md:mb-28 md:p-12">
          <div className="relative">
          <SectionHeader eyebrow="03B · Education" title="Education & credentials" text="Degrees and certifications — kept separate from the work history so each story breathes." />
            <motion.section
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.22 }}
            >
              <h2 className="sr-only">
                <GraduationCap size={20} className="text-[#24407C]" /> Education & credentials
              </h2>
              <div className="grid gap-6 md:grid-cols-2 md:gap-8">
                {education.map((item) => (
                  <div key={item.title} className="rounded-3xl border border-[#E3DCCE] bg-white/[0.03] p-6 transition-all duration-300 hover:border-[#C9D2E4] md:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-semibold leading-snug text-[#1C1A17]">{item.title}</h3>
                      <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-[#24407C]">
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-bold uppercase tracking-widest text-[#6B6459]">
                      {item.entity}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6B6459]">{item.text}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#E3DCCE] bg-[#FAF7F2]/50 px-2.5 py-1 font-mono text-[10px] text-[#45413A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          </div>
        </section>

        <div className="mb-24 grid grid-cols-1 gap-8 md:mb-28 lg:grid-cols-2">
            <motion.section
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.26 }}
              className="relative overflow-hidden rounded-[2rem] border border-[#C9D2E4] bg-gradient-to-br from-[#F3EEE5] via-[#F7F3EC] to-[#EDE6D8] p-8 md:p-10"
            >
              <h2 className="mb-2 text-xl font-semibold text-[#1C1A17]">Threads through it all</h2>
              <p className="mb-6 text-sm leading-relaxed text-[#6B6459]">
                Different industries, same habits — the ones I’m bringing into semiconductor
                equipment engineering:
              </p>
              <div className="space-y-4">
                {threads.map((thread) => (
                  <div
                    key={thread.title}
                    className="rounded-2xl border border-[#E3DCCE] bg-white/[0.04] p-5 transition-all duration-300 hover:border-[#24407C]/35"
                  >
                    <h3 className="text-sm font-semibold text-[#35579E]">{thread.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6B6459]">{thread.text}</p>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="glass rounded-[2rem] border-[#E3DCCE] p-8 md:p-10"
            >
              <h2 className="mb-3 text-xl font-semibold text-[#1C1A17]">Want the proof?</h2>
              <p className="text-sm leading-relaxed text-[#6B6459]">
                The projects page shows what I’ve built; the gallery shows the journey behind
                it — from Bacolod community events to relocating to Taiwan.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/projects"
                  className="flex items-center gap-2 rounded-xl bg-[#24407C] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF7F2] transition-all hover:bg-[#1C1A17]"
                >
                  See projects <ArrowRight size={15} />
                </Link>
                <Link
                  to="/contact"
                  className="glass flex items-center gap-2 rounded-xl border-[#E3DCCE] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-[#3E3A33] transition-all hover:border-[#24407C]/40 hover:text-[#35579E]"
                >
                  Let’s connect <ArrowRight size={15} />
                </Link>
              </div>
            </motion.section>
        </div>

        {/* Commendations */}
        <section aria-label="Commendations and recognition" className="mb-20 md:mb-24">
          <SectionHeader eyebrow="03C · Recognition" title="Commendations & recognition" text="Kind words from the people I’ve worked for — and the awards that came with them." />
            <motion.section
              {...fadeUp}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="glass rounded-[2rem] border-[#E3DCCE] p-8 md:p-10"
            >
              <h2 className="sr-only">
                <Sparkles size={20} className="text-[#24407C]" /> Commendations &amp; recognition
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {[
                  {
                    quote: 'I do love your talent Joshua… GREAT JOB!',
                    name: 'Dr. James “Jamie” Huysman',
                    role: 'Founder & Executive Director, STAR Network — on the STAR CRUISE funnel',
                  },
                  {
                    quote:
                      'That is great Josh… any and all activities that play to your expertise and professional background. That is a huge need for our organization. Stay Gold.',
                    name: 'Dr. James “Jamie” Huysman',
                    role: 'STAR Network — 19 email templates + 3 workflow automations delivered',
                  },
                  {
                    quote:
                      'What a rockstar!!! Great job on knocking out all of those emails and workflow so quickly, you’re awesome.',
                    name: 'Cat Lopez',
                    role: 'STAR Network core team',
                  },
                  {
                    quote:
                      'Without reservation, I wholeheartedly recommend Mr. Joshua Cordova… I am confident that he will represent our university with integrity.',
                    name: 'Engr. Joe Marie D. Dormido, DIT',
                    role: 'Dean, College of Computer Studies, CHMSU',
                  },
                ].map((item) => (
                  <figure
                    key={item.quote}
                    className="rounded-2xl border border-[#E3DCCE] bg-white/[0.04] p-6 transition-all duration-300 hover:border-[#24407C]/35 md:p-7"
                  >
                    <blockquote className="text-sm italic leading-relaxed text-[#3E3A33]">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-3">
                      <span className="block text-sm font-semibold text-[#35579E]">{item.name}</span>
                      <span className="block text-xs text-[#6B6459]">{item.role}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {['Top Agent — Q4, Panasiatic', 'Top 5% WFM Performer, Pro5.ai', 'TOEIC 935, ETS'].map(
                  (badge) => (
                    <span
                      key={badge}
                      className="flex items-center gap-1.5 rounded-lg bg-[#24407C]/10 px-2.5 py-1 text-[11px] font-semibold text-[#35579E]"
                    >
                      <Award size={11} /> {badge}
                    </span>
                  )
                )}
              </div>
            </motion.section>
        </section>
        <NextChapter chapter="04 · Projects" title="See what I built along the way" text="Seven shipped projects — offline Mandarin translator, ESP32 security, YOLO pedestrian safety, and more." to="/projects" cta="Continue to Projects" />
      </div>
    </div>
  );
}
