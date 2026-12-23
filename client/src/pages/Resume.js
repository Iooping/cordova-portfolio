import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Printer, Sparkles } from 'lucide-react';

const sections = [
  {
    title: 'Education',
    items: [
      {
        role: 'Post-Baccalaureate Degree in Equipment Engineering',
        org: 'Cheng Shiu University — Kaohsiung, Taiwan · INTENSE Program (Ministry of Education × ASE)',
        date: 'Sep 2026 – Present',
        bullets: [
          'Coursework: semiconductor packaging and processing, electronics circuits, embedded systems; processes including photolithography, PVD/CVD thin films, plasma etching, and ion implantation.',
          'Taiwanese Mandarin (華語文一) — beginner.',
        ],
      },
      {
        role: 'Bachelor of Science in Computer Engineering',
        org: 'Carlos Hilado Memorial State University (CHMSU) — Alijis Campus, Bacolod City',
        date: '2022 – 2026',
        bullets: [
          'Capstone: “Pedestrian Lane with Dynamic Line-by-Line Illumination for Night-Time Safety” — Raspberry Pi 4, NoIR night-vision imaging, and a custom YOLO11n detection model; defended May 2026.',
        ],
      },
    ],
  },
  {
    title: 'Professional Experience',
    items: [
      {
        role: 'Systems Engineering Intern — Project Manager & Team Lead',
        org: 'iReply Back Office Services Inc. — Bacolod City, Philippines',
        date: 'Feb – Apr 2026',
        bullets: [
          'Led a 10-member intern team through a 300-hour mentorship, architecting a Remote Digital Signage & Public Address (PA) Controller.',
          'Integrated a React CMS, Node.js/Firebase backend, and Raspberry Pi edge players for synchronized content and real-time emergency PA interrupts.',
          'VoIP/NOC operations: Netsapiens configuration, softphone integration, and Yealink SIP-T46G troubleshooting.',
        ],
      },
      {
        role: 'Digital Marketing & Operations Support Specialist',
        org: 'STAR Network Foundation (via Doneverse) — Remote',
        date: 'Oct 2025 – Apr 2026',
        bullets: [
          'Guardian of the Monday.com system of record; technical builds for funnels, order forms, and CRM automation in GoHighLevel and Kajabi.',
          'SOPs, surveys, and first-pass copy for lead magnets and email nurture sequences.',
        ],
      },
      {
        role: 'Digital Marketing Virtual Assistant (DMVA)',
        org: 'Doneverse (formerly Outsourced Doers) — Remote',
        date: 'Sep 2025 – Aug 2026',
        bullets: [
          'Technical builds for marketing funnels in GoHighLevel and Kajabi: order forms, upsell pages, backend CRM automation workflows.',
          'End-to-end email campaigns and cold outreach, LinkedIn SEO management, and social media scheduling.',
        ],
      },
      {
        role: 'Workforce Management — Real-Time Analyst',
        org: 'Ubiquity (Client: OURO) — Bacolod City, Philippines',
        date: 'Apr 2024 – Apr 2025',
        bullets: [
          'Real-time adherence, volume, and service levels for 2,000+ employees across 17 business lines for a major US fintech client.',
          'Performance reporting for leadership in the Philippines and El Salvador; Top 5% Workforce Manager performer (Pro5.ai).',
        ],
      },
      {
        role: 'Risk Operations Analyst',
        org: 'Ubiquity (Client: CHIME) — Bacolod City, Philippines',
        date: 'May 2022 – Apr 2024',
        bullets: [
          'High-risk transactions, VISA/STAR chargeback disputes, and fraud detection for a leading US fintech.',
          'Weekly risk-analysis presentations to executive stakeholders; standardized fraud-prevention procedures.',
        ],
      },
      {
        role: 'Customer Care Specialist / Technical Support Agent',
        org: 'iQor & Panasiatic Solutions — Philippines',
        date: 'Apr 2021 – May 2022',
        bullets: [
          'Tier 1 diagnostics for mobile hardware, connectivity, and provisioning under PCI-DSS standards. Awarded Top Agent for Q4.',
        ],
      },
    ],
  },
  {
    title: 'Selected Projects',
    items: [
      {
        role: 'File Assistant & Study Buddy — Personal Windows Software',
        org: 'Open source — github.com/Iooping/FileAssistant · github.com/Iooping/StudyBuddy',
        date: 'Dec 2026',
        bullets: [
          'File Assistant: smart file sorting, storage analytics, and external-drive support. Study Buddy: notes with AI flashcards/quizzes, PDF export, Mandarin practice tools, and free offline lecture transcription (faster-whisper). Python/CustomTkinter, shipped as Windows apps.',
        ],
      },
      {
        role: 'Pedestrian Lane with Dynamic Line-by-Line Illumination — Capstone Thesis',
        org: 'CHMSU — defended May 2026',
        date: '2025 – 2026',
        bullets: [
          'Night-time pedestrian safety system: Raspberry Pi 4, NoIR night-vision imaging, custom YOLO11n detection, and line-by-line LED illumination that follows the pedestrian.',
        ],
      },
      {
        role: 'ESP32-CAM Home Security System',
        org: 'CHMSU CpE Project',
        date: '2025',
        bullets: [
          'Presence-based monitoring with ESP32-CAM and reed switches; privacy-preserving frame-differencing and GPIO alerts.',
        ],
      },
      {
        role: 'Cordova AI Creatives (CAiC) — AI Agent & Automation',
        org: 'Founder & Lead Developer — Bacolod City, Philippines',
        date: '2025 – Present',
        bullets: [
          'Client-facing AI agent with LangChain, Gemini, and ADK; modular prompts, early RAG and multimodal hooks.',
        ],
      },
    ],
  },
];

const skills = [
  ['Semiconductor & Equipment', 'Photolithography, PVD/CVD thin films, plasma etching, ion implantation, electronic packaging & interconnects, equipment engineering fundamentals.'],
  ['Embedded & AIoT', 'ESP32, Raspberry Pi, sensors, GPIO, C++, edge prototyping, computer vision (YOLO).'],
  ['Software & Automation', 'Python, React, Node.js, Next.js, SQL, Bash, Firebase, LangChain, Gemini API, RAG, agentic workflows, GitHub.'],
  ['Data & Operations', 'EDA, ETL concepts, Looker / Looker Studio, dashboarding, real-time monitoring, forecasting, workforce management, process optimization.'],
  ['Networking & Security', 'TCP/IP, DNS, Cisco Networking Basics, SIEM/IDS concepts, threat detection, PCI-DSS.'],
  ['Tools & Platforms', 'Excel (Advanced + VBA), Google Workspace, Monday.com, GoHighLevel, Kajabi, Zendesk, Jupyter, Linux, Windows.'],
];

export default function Resume() {
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    company: '',
    role: '',
  });

  const track = (name) => {
    if (typeof window !== 'undefined' && window.va) window.va('event', { name });
  };

  const downloadPdf = async () => {
    const { default: resumePdfBase64 } = await import('../data/resumePdf');
    const bytes = Uint8Array.from(atob(resumePdfBase64), (c) => c.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Joshua_Cordova_Resume.pdf';
    a.click();
    URL.revokeObjectURL(url);
  };

  const submitForm = async (e) => {
    e.preventDefault();
    setStatus('Sending…');
    track('resume_download_request');
    try {
      await fetch('https://formsubmit.co/ajax/joshuacondezcordova29@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: 'Resume download — ' + form.firstName + ' ' + form.lastName + ' (' + form.company + ')',
          'First name': form.firstName,
          'Last name': form.lastName,
          Phone: form.phone,
          Email: form.email,
          Company: form.company,
          Role: form.role,
        }),
      });
    } catch (err) {
      // Download still proceeds; details may not have been recorded.
    }
    setStatus('Thank you — your download is starting.');
    downloadPdf();
  };

  const field =
    'w-full rounded-xl border border-white/15 bg-[#050505]/60 px-4 py-3 text-sm text-gray-100 placeholder:text-gray-500 focus:border-[#d4af37]/60 focus:outline-none';

  return (
    <div className="relative overflow-hidden py-4 md:py-6">
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#d4af37]/15 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-blue-500/15 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-1 md:px-2">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-6 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <div className="mb-3 flex items-center gap-3">
              <Sparkles size={16} className="text-[#d4af37]" />
              <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#d4af37]">
                Resume // 履歷
              </span>
            </div>
            <h1 className="text-4xl font-black tracking-tighter md:text-5xl">
              The{' '}
              <span className="gold-glow bg-gradient-to-r from-[#d4af37] via-[#f3cf7a] to-[#d4af37] bg-clip-text text-transparent">
                updated
              </span>{' '}
              resume
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400">
              Current as of December 2026 — Taiwan chapter included. Print it or save it as a
              PDF straight from your browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowForm((v) => !v)}
              className="flex items-center gap-2 rounded-xl bg-[#d4af37] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-black shadow-lg shadow-[#d4af37]/20 transition-all hover:bg-white"
            >
              <Download size={15} /> Download PDF
            </button>
            <button
              onClick={() => window.print()}
              className="glass flex items-center gap-2 rounded-xl border-white/15 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-gray-200 transition-all hover:border-[#d4af37]/40 hover:text-[#f3cf7a]"
            >
              <Printer size={15} /> Print
            </button>
          </div>
        </motion.div>

        {showForm && (
          <form
            onSubmit={submitForm}
            className="glass mb-6 rounded-[1.5rem] border-white/10 p-6 md:p-8"
          >
            <h2 className="text-lg font-black text-white">A fair trade 🤝</h2>
            <p className="mt-1 text-sm leading-relaxed text-gray-400">
              Tell me who’s downloading and the PDF is yours. I’ll only use this to know
              who’s interested in my work — no spam, ever.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <input required aria-label="First name" placeholder="First name *" className={field} value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
              <input required aria-label="Last name" placeholder="Last name *" className={field} value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
              <input required aria-label="Phone number" type="tel" placeholder="Phone number *" className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <input required aria-label="Email" type="email" placeholder="Email *" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <input required aria-label="Company" placeholder="Company / organization *" className={field} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              <input required aria-label="Your role" placeholder="Your role (e.g. Recruiter, Hiring Manager) *" className={field} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
            </div>
            <button
              type="submit"
              className="mt-5 flex items-center gap-2 rounded-xl bg-[#d4af37] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-black transition-all hover:bg-white"
            >
              <Download size={15} /> Send &amp; download resume
            </button>
            {status && <p className="mt-3 text-sm text-[#f3cf7a]">{status}</p>}
          </form>
        )}

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="rounded-[1.5rem] bg-[#fdfcf8] p-7 text-[#1a1a1a] shadow-2xl md:p-11"
        >
          <header className="text-center">
            <h2 className="text-3xl font-black tracking-tight md:text-4xl">
              JOSHUA C. CORDOVA <span className="whitespace-nowrap">柯亞哲</span>
            </h2>
            <p className="mt-2 text-sm font-bold text-[#9a7b1e] md:text-base">
              Equipment Engineering · Semiconductor &amp; AIoT · Systems Automation
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Kaohsiung, Taiwan ·{' '}
              <a className="underline decoration-[#d4af37] underline-offset-2" href="mailto:joshuacondezcordova29@gmail.com">
                joshuacondezcordova29@gmail.com
              </a>
            </p>
            <p className="mt-1 text-sm text-gray-600">
              <a className="underline decoration-[#d4af37] underline-offset-2" href="https://www.linkedin.com/in/joshua-cordova-445442247" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              {' · '}
              <a className="underline decoration-[#d4af37] underline-offset-2" href="https://github.com/Iooping" target="_blank" rel="noopener noreferrer">GitHub</a>
              {' · '}
              <a className="underline decoration-[#d4af37] underline-offset-2" href="https://cordova-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer">Portfolio</a>
            </p>
          </header>

          <section className="mt-7">
            <h3 className="border-b-2 border-[#d4af37] pb-1.5 text-sm font-black uppercase tracking-[0.15em] text-[#9a7b1e]">
              Summary
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed">
              Computer Engineer and INTENSE Program scholar pursuing post-baccalaureate
              Equipment Engineering at Cheng Shiu University in Kaohsiung, Taiwan, backed by
              Taiwan’s Ministry of Education and ASE. Five years across enterprise operations,
              real-time analytics, risk management, and workflow automation — including
              supporting 2,000+ employees across 17 business lines — now bridging semiconductor
              processes and packaging with AIoT hardware, data, and agentic automation. Learning
              Taiwanese Mandarin (華語文一).
            </p>
          </section>

          {sections.map((section) => (
            <section key={section.title} className="mt-7">
              <h3 className="border-b-2 border-[#d4af37] pb-1.5 text-sm font-black uppercase tracking-[0.15em] text-[#9a7b1e]">
                {section.title}
              </h3>
              <div className="mt-4 space-y-5">
                {section.items.map((item) => (
                  <div key={item.role}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h4 className="font-black leading-snug">{item.role}</h4>
                      <span className="whitespace-nowrap text-sm font-bold text-[#9a7b1e]">
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm italic text-gray-600">{item.org}</p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">
                      {item.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section className="mt-7">
            <h3 className="border-b-2 border-[#d4af37] pb-1.5 text-sm font-black uppercase tracking-[0.15em] text-[#9a7b1e]">
              Technical Skills
            </h3>
            <div className="mt-3 space-y-2 text-[15px] leading-relaxed">
              {skills.map(([label, text]) => (
                <p key={label}>
                  <strong>{label}:</strong> {text}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-7">
            <h3 className="border-b-2 border-[#d4af37] pb-1.5 text-sm font-black uppercase tracking-[0.15em] text-[#9a7b1e]">
              Certifications &amp; Development
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed">
              TOEIC Listening &amp; Reading — 935, ETS (Mar 2026) · Workforce Manager Certificate — Top 5% Performer, Pro5.ai (Sep 2024) · Google
              Professional Certificates: UX Design, IT Support, Business Intelligence,
              Cybersecurity (2025) · EF SET English C1 Advanced, 70/100 (Aug 2025) · Cisco
              Networking Basics (Aug 2025) · MATLAB Data Analysis, MathWorks (Nov 2024)
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-gray-600">
              GDG Bacolod: DevFest 2023–2025; Build with AI (2025–2026); Google I/O Extended (Aug 2025) · LinkedIn Learning: Project Management Foundations, Stakeholder Management, Building Team Trust (Jan 2026) · Safety Officer I, DOLE (Nov 2025).
            </p>
          </section>

          <section className="mt-7">
            <h3 className="border-b-2 border-[#d4af37] pb-1.5 text-sm font-black uppercase tracking-[0.15em] text-[#9a7b1e]">
              Languages
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed">
              English — TOEIC 935 · C1 Advanced (EF SET) · Filipino — native · Mandarin Chinese — beginner
              (華語文一, learning)
            </p>
          </section>
        </motion.article>
      </div>
    </div>
  );
}
