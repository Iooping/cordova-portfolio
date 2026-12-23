import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Shield, Zap, ExternalLink, Code2, X, MonitorCloud, ArrowUpRight, FolderOpen, GraduationCap, Languages, LayoutGrid, List } from 'lucide-react';
import { AmbientBackground, PageHeader, StatRow, NextChapter } from '../components/PageChrome';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [view, setView] = useState('bento'); // 'bento' | 'index'

  const projects = [
    {
      id: "SYS-08",
      title: "TingDong 聽懂",
      category: "Personal Software / Mobile",
      icon: <Languages className="text-[#24407C]" size={28} />,
      status: "Shipped · Android",
      description: "An offline English ⇄ Taiwan Mandarin translator for Android — type or speak, hear it back, no signal required.",
      extendedDetails: [
        "TingDong 聽懂 — 'understand by listening' — is the translator I built for my own life in Kaohsiung. It translates between English and Taiwan Mandarin in Traditional characters, entirely on-device, so it works in airplane mode, on the MRT, or anywhere the signal doesn't reach.",
        "You can type or speak: Mandarin speech is recognized offline and converted to Traditional characters, translations can be read aloud, and the input and result sit side by side so a conversation never has to wait on a loading spinner.",
        "It's built with Kotlin and Jetpack Compose, using on-device ML Kit translation and Vosk speech recognition. The source is public on GitHub and the Android APK is available from the releases page — there's more ahead."
      ],
      features: ["Offline Translation", "Mandarin Voice Input", "Text-to-Speech", "Traditional Characters"],
      tech: ["Kotlin", "Jetpack Compose", "ML Kit", "Vosk", "Offline-first"],
      link: "https://github.com/Iooping/TingDong/releases",
      github: "https://github.com/Iooping/TingDong",
      deployLabel: "Download APK",
      showDeploy: true,
      showSource: true
    },
    {
      id: "SYS-06",
      title: "File Assistant",
      category: "Personal Software / Desktop",
      icon: <FolderOpen className="text-[#24407C]" size={28} />,
      status: "Shipped · Public Source",
      description: "A Windows desktop app that tames messy folders — smart sorting, storage analytics, and external-drive organization with undo.",
      extendedDetails: [
        "File Assistant is personal software I built for my own laptop and now use daily. It classifies files into documents, images, videos, audio, archives, installers, and code, then routes them into contextual subfolders instead of one giant unsorted pile.",
        "A Temporary Sorting Box acts as a drag-and-drop staging area for files headed to chosen target folders, while the storage analytics tab shows which categories, ages, and drives are consuming space. External and USB drives are first-class scan scopes, not an afterthought.",
        "Safety was a design requirement: previews and metadata inspection happen before anything moves, deletes go to the Recycle Bin, and every organizing run is recorded so it can be undone. The full source is public on GitHub."
      ],
      features: ["Smart Sorting", "Storage Analytics", "Undo History", "External Drives"],
      tech: ["Python", "CustomTkinter", "watchdog", "PyInstaller"],
      github: "https://github.com/Iooping/FileAssistant",
      showSource: true
    },
    {
      id: "SYS-07",
      title: "Study Buddy",
      category: "Personal Software / EdTech",
      icon: <GraduationCap className="text-violet-400" size={28} />,
      status: "Shipped · Public Source",
      description: "A Windows study companion that turns class files into organized notes, AI flashcards and quizzes, with Mandarin practice tools.",
      extendedDetails: [
        "Study Buddy is the study system I built for my own degree journey in Taiwan. Notes are organized by semester and notebook in a local SQLite database, and class files — PDF, Word, PowerPoint, Excel, and text — are ingested and arranged into structured daily notes.",
        "From those notes it generates flashcards with SM-2 spaced repetition and quizzes for active recall, renders rich tabbed lesson notes from Markdown and Excel study guides, and exports any note as a printable PDF.",
        "Because I am learning Mandarin alongside semiconductors, it also includes Pinyin breakdowns and Mandarin text-to-speech practice. AI features use my own API key from a local .env file; no key is bundled, and the full source is public on GitHub."
      ],
      features: ["AI Flashcards & Quizzes", "SM-2 Repetition", "Mandarin TTS", "PDF Export"],
      tech: ["Python", "CustomTkinter", "SQLite", "OpenAI API", "PyInstaller"],
      github: "https://github.com/Iooping/StudyBuddy",
      showSource: true
    },
    {
      id: "SYS-01",
      title: "ESP32-CAM Security Protocol",
      category: "AIoT / Hardware",
      icon: <Shield className="text-[#24407C]" size={28} />,
      status: "Completed — Presented Jan 2026",
      description: "Smart home security with ESP32-CAM, reed switch, and PIR motion sensing — auto-arms when the door closes, alarms on intrusion.",
      extendedDetails: [
        "The core objective of this system was to implement security monitoring without compromising privacy. By utilizing a frame-differencing algorithm directly on the ESP32 microcontroller, the system detects motion mathematically without saving or transmitting raw image data.",
        "Three input sensors work together: a reed switch detects door state to automatically arm/disarm the system, a PIR sensor detects motion while armed, and the ESP32-CAM monitors ambient light for low-light accuracy.",
        "On intrusion, three outputs respond: buzzer alarm, red LED visual alert, and ESP32-CAM surveillance capture. Finished and presented as a 4th-year group project in January 2026, with demo video and presentation deck."
      ],
      features: ["Auto Arm/Disarm", "PIR Motion Detection", "Buzzer + LED Alarm"],
      tech: ["ESP32-CAM", "Reed Switch", "PIR Sensor", "C++"],
      github: "https://github.com/Iooping/SmartHome-Security-ESP32CAM",
      showSource: true,
      showDeploy: false,
      showSource: false
    },
    {
      id: "SYS-02",
      title: "CAIC AI Agent",
      category: "Generative AI",
      icon: <Bot className="text-[#24407C]" size={28} />,
      status: "Relaunched · Live",
      description: "Founder-led architecture for a client-facing automation agent leveraging LangChain and the Gemini API. Relaunched December 2026 as the Cordova AI Creatives agency site.",
      extendedDetails: [
        "CAIC is designed to bridge the gap between complex LLM capabilities and streamlined customer service. Built utilizing LangChain, the agent connects directly to the Gemini API to parse, analyze, and respond to user inquiries in real-time.",
        "A major engineering focus was placed on 'Prompt Modularity'. By structuring the system's context window with strict, brand-aligned constraints, the agent provides highly deterministic and safe outputs, eliminating hallucination risks common in standard chatbots.",
        "The architecture is currently being optimized for RAG (Retrieval-Augmented Generation) to allow the agent to pull from specific company databases dynamically."
      ],
      features: ["RAG Architecture", "Prompt Modularity", "Multimodal Hooks"],
      tech: ["LangChain", "Gemini API", "Python", "Node.js"],
      link: "https://iooping.github.io/CAiC/",
      github: "https://github.com/Iooping/CAiC",
      showDeploy: true,
      showSource: true
    },
    {
      id: "SYS-03",
      title: "Dynamic Pedestrian Matrix",
      category: "Engineering Research",
      icon: <Zap className="text-green-400" size={28} />,
      status: "Capstone — Defended May 2026",
      description: "Dynamic line-by-line illumination for night-time pedestrian safety — Raspberry Pi 4, NoIR night vision, custom YOLO11n detection (best mAP@0.5: 0.983).",
      extendedDetails: [
        "This capstone engineering project focuses on reducing low-light accident probabilities through reactive hardware. The system utilizes a grid of sensors to detect pedestrian presence and movement vectors.",
        "A Raspberry Pi 4 with a NoIR camera runs a custom-trained YOLO11n model to detect pedestrians at night, then sequences dynamic ground-level illumination line-by-line — creating a highly visible, active warning zone for approaching vehicles instead of static lighting.",
        "Defended at CHMSU in May 2026. Training results, analysis scripts, and documentation are on GitHub."
      ],
      features: ["Dynamic Illumination", "YOLO11n Detection", "Night Vision"],
      tech: ["Raspberry Pi 4", "YOLO11n", "Python", "NoIR Camera"],
      github: "https://github.com/Iooping/FollowMeLight-Thesis",
      showSource: true
    },
    {
     id: "SYS-05",
      title: "Remote Digital Signage & PA Controller",
     category: "Enterprise AIoT / MERN",
     icon: <MonitorCloud className="text-orange-400" size={28} />, 
      status: "Beta Deployment",
      description: "A centralized media orchestrator designed to manage remote Raspberry Pi endpoints for synchronized audio-visual content.",
     extendedDetails: [
      "Developed under industry mentorship at iReply, this system functions as a Centralized Media Orchestrator. It allows users to manage remote Raspberry Pi 'endpoints' via a web-based CMS to deploy synchronized media loops or emergency audio overrides.",
     "The architecture consists of a React-based CMS for asset orchestration, a Node.js server acting as the 'Source of Truth' for state management, and a Raspberry Pi configured as an event-driven edge media player.",
     "A key engineering challenge was the implementation of real-time event-driven interrupts, allowing the system to break a visual loop for emergency public address (PA) announcements or scheduled advertisements dynamically."
     ],
      features: ["Event-Driven Interrupts", "Asset Orchestration", "Real-time State Management"],
     tech: ["MongoDB", "Express.js", "React", "Node.js", "Raspberry Pi", "WebSockets"],
     github: "https://github.com/IreplyCHMSU-Alijis-2026/CMS",
      showSource: true
    },
  ];

  // Grid Animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  // Prevent scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  return (
    <div className="relative overflow-hidden py-4 md:py-6">
      <AmbientBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-1 md:px-2">
        <PageHeader
          chapter="Chapter 04"
          eyebrow="Projects // 專案"
          title="Things I’ve"
          accent="built & shipped"
          chips={['Personal Software', 'Mobile Apps', 'AIoT Hardware', 'Generative AI', 'Engineering Research', 'Enterprise Systems']}
        >
          Personal desktop and mobile software, hardware prototypes, AI agents, and enterprise systems — each one built to solve a
          real problem. Click any project to open its full story, tech stack, and key features.
        </PageHeader>

        <StatRow
          stats={[
            { value: '7', label: 'Projects', detail: 'Software, mobile, hardware, AI' },
            { value: '10', label: 'Interns led', detail: 'Signage & PA controller team' },
            { value: '5', label: 'Domains', detail: 'Desktop · Mobile · AIoT · GenAI · Full-stack' },
            { value: '2025–26', label: 'Built across', detail: 'Bacolod → Kaohsiung chapter' },
          ]}
        />

        {/* Bento ⇄ Index toggle */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#24407C]">
            04 · Browse the work — {view === 'bento' ? 'bento grid' : 'hover index'}
          </p>
          <div className="glass inline-flex rounded-full border-[#E3DCCE] p-1" role="group" aria-label="Project layout">
            {[
              { key: 'bento', label: 'Bento Grid', icon: <LayoutGrid size={14} /> },
              { key: 'index', label: 'Hover Index', icon: <List size={14} /> },
            ].map((opt) => (
              <button
                key={opt.key}
                type="button"
                aria-pressed={view === opt.key}
                onClick={() => setView(opt.key)}
                className={view === opt.key
                  ? 'nav-active-glow inline-flex items-center gap-2 rounded-full bg-[#24407C] px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-[#FAF7F2] transition-all'
                  : 'inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-[#45413A] transition-all hover:text-[#35579E]'}
              >
                {opt.icon} {opt.label}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {view === 'bento' ? (
            <motion.div
              key="bento"
              variants={containerVariants} initial="hidden" animate="visible" exit={{ opacity: 0, y: -12 }}
              className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  onClick={() => setSelectedProject(project)}
                  className={`glass  group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[2rem] border-[#E3DCCE] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#24407C]/40 hover:shadow-sm ${index === 0 ? 'md:col-span-2 xl:col-span-2' : ''} ${index === 5 ? 'xl:col-span-2' : ''}`}
                >
                  <span aria-hidden="true" className="text-[#E3DCCE] pointer-events-none absolute -right-2 top-3 select-none text-7xl font-semibold opacity-50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-b from-[#24407C]/0 to-[#24407C]/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
                  <div className="relative z-10 mb-6 flex items-start justify-between">
                    <div className="rounded-2xl border border-[#E3DCCE] bg-[#FAF7F2]/60 p-4 transition-all group-hover:bg-[#24407C]/10">
                      {project.icon}
                    </div>
                    <span className="rounded-full border border-[#E3DCCE] bg-[#FAF7F2]/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-[#24407C]">
                      {project.status}
                    </span>
                  </div>
                  <div className="relative z-10 flex-grow">
                    <p className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#24407C]">
                      <Code2 size={12} /> {project.id} · {project.category}
                    </p>
                    <h3 className={`mb-4 font-semibold leading-tight text-[#1C1A17] transition-colors group-hover:text-[#35579E] ${index === 0 ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{project.title}</h3>
                    <p className="mb-5 text-sm leading-relaxed text-[#6B6459]">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, index === 0 ? 5 : 4).map((t) => (
                        <span key={t} className="rounded-md border border-[#E3DCCE] bg-[#FAF7F2]/50 px-2 py-1 font-mono text-[10px] text-[#45413A]">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="relative z-10 mt-auto border-t border-[#E3DCCE] pt-6">
                    <p className="flex items-center justify-between font-mono text-xs text-[#6B6459] transition-colors group-hover:text-[#24407C]">
                      <span>Read the story</span>
                      <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="index"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="glass overflow-hidden rounded-[2rem] border-[#E3DCCE]"
            >
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group relative flex cursor-pointer items-center gap-4 border-b border-[#E3DCCE] px-5 py-5 transition-all duration-300 last:border-b-0 hover:bg-gradient-to-r hover:from-[#24407C]/10 hover:via-[#E3DCCE]/[0.03] hover:to-[#35579E] sm:gap-6 sm:px-7"
                >
                  <span className="font-mono text-sm font-semibold text-[#24407C]">{String(index + 1).padStart(2, '0')}</span>
                  <span className="hidden shrink-0 rounded-2xl border border-[#E3DCCE] bg-[#FAF7F2]/60 p-3 transition-all group-hover:bg-[#24407C]/10 sm:block">{project.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-lg font-semibold text-[#1C1A17] transition-all group-hover:translate-x-1 group-hover:text-[#35579E] sm:text-2xl">{project.title}</span>
                    <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B6459]">{project.id} · {project.category} · {project.status}</span>
                    <span className="mt-2 hidden flex-wrap gap-1.5 md:flex">
                      {project.tech.slice(0, 4).map((t) => (
                        <span key={t} className="rounded-md border border-[#E3DCCE] bg-[#FAF7F2]/50 px-2 py-0.5 font-mono text-[10px] text-[#45413A]">{t}</span>
                      ))}
                    </span>
                  </span>
                  {(project.github || project.link) && (
                    <a
                      href={project.github || project.link}
                      target="_blank" rel="noopener noreferrer"
                      aria-label={`Open ${project.title} externally`}
                      onClick={(e) => e.stopPropagation()}
                      className="shrink-0 rounded-full border border-[#E3DCCE] bg-[#FFFFFF] p-2.5 text-[#45413A] transition-all hover:border-[#24407C]/50 hover:text-[#35579E]"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                  <ArrowUpRight size={18} className="shrink-0 text-[#6B6459] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#24407C]" />
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <NextChapter chapter="05 · Gallery" title="The journey, in field logs" text="Graduation, DevFest, capstone defense, relocating to Taiwan — the photos behind the milestones." to="/gallery" cta="Continue to Gallery" />
      </div>

      {/* 🟢 Popup Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6">
            {/* Dark Overlay (Clicks outside the modal close it) */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#FAF7F2]/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Content Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-[2rem] p-8 md:p-12 border-[#E3DCCE] shadow-2xl shadow-[#1C1A17]/10"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 bg-[#FFFFFF] hover:bg-[#24407C]/20 text-[#6B6459] hover:text-[#24407C] rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-4 mb-8 border-b border-[#E3DCCE] pb-8">
                <div className="p-4 bg-[#FFFFFF] rounded-2xl border border-[#E3DCCE]">
                  {selectedProject.icon}
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-semibold text-[#1C1A17] mb-2">{selectedProject.title}</h2>
                  <div className="flex gap-3 items-center">
                    <span className="text-[#24407C] text-[10px] font-mono uppercase tracking-[0.2em]">{selectedProject.id}</span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                    <span className="text-[#6B6459] text-xs font-mono uppercase tracking-widest">{selectedProject.category}</span>
                  </div>
                </div>
              </div>

              {/* Extended Description Paragraphs */}
              <div className="space-y-6 text-[#45413A] leading-relaxed text-sm md:text-base mb-10">
                {selectedProject.extendedDetails.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                {/* Tech Stack */}
                <div>
                  <h4 className="text-[#24407C] text-xs font-mono uppercase tracking-widest mb-4">Tech Stack Architecture</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, i) => (
                      <span key={i} className="text-xs font-mono border border-[#E3DCCE] px-3 py-1.5 rounded-lg bg-[#FAF7F2]/50 text-[#45413A]">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-[#24407C] text-xs font-mono uppercase tracking-widest mb-4">Key Features</h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-[#45413A]">
                        <div className="w-1.5 h-1.5 bg-[#24407C] rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
<div className="flex flex-wrap gap-4 pt-8 border-t border-[#E3DCCE]">
  
  {/* Conditional Deploy Button */}
  {selectedProject.showDeploy && selectedProject.link && selectedProject.link !== '#' && (
    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#24407C] text-[#FAF7F2] hover:bg-[#1C1A17] text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-xl transition-all">
      <ExternalLink size={16} /> {selectedProject.deployLabel || 'Deploy Module'}
    </a>
  )}

  {/* Conditional View Source Button */}
  {selectedProject.showSource && selectedProject.github && (
    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#FFFFFF] border border-[#E3DCCE] text-[#1C1A17] text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-xl transition-all">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
        <path d="M9 18c-4.51 2-5-2-7-2"></path>
      </svg>
      View Source
    </a>
  )}
</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}