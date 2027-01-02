import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Shield, Zap, ExternalLink, Code2, X, MonitorCloud, ArrowUpRight, FolderOpen, GraduationCap, Languages, CircleDot } from 'lucide-react';
import { AmbientBackground, PageHeader, StatRow } from '../components/PageChrome';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: "SYS-11",
      title: "XueDong 學懂",
      category: "Personal Software / Mobile",
      icon: <GraduationCap className="text-sky-400" size={28} />,
      status: "Shipped · Android · v0.10",
      description: "An offline-first Taiwan Mandarin learning app — sign up once, then study the 時代華語 Book 1 path (Intro + Lessons 1–16) with Zhuyin + Pinyin, spaced-repetition review, and a full offline dictionary.",
      extendedDetails: [
        "XueDong 學懂 — 'learn it, understand it' — is the study app I built for learning Taiwan Mandarin (國語, Traditional characters) alongside my degree in Taiwan. It completes the set with TingDong 聽懂 (understand by listening) and KanDong 看懂 (understand by seeing).",
        "The Path curriculum follows 時代華語 Modern Chinese Book 1 — Intro + Lessons 1–16, 781 words and 108 grammar points — with spaced-repetition daily review, mastery tracking, and six quiz types: meaning, listening, reading, tones, grammar fill-in, and sentence application. A 米字格 writing canvas lets you trace characters over a ghost guide and grade yourself into the review queue, and scenario phrases and dialogues cover greetings, convenience stores, ordering food, school, and the MRT.",
        "Sign up once with Google or email, then learning works offline: the full CC-CEDICT dictionary (~126k entries) is bundled in the app with device text-to-speech, and a first-time demo walks new users through the path, quizzes, and writing canvas. Built with Kotlin and Jetpack Compose. The source is public on GitHub and the Android APK (v0.10) is available from the releases page — this series-consistency update matches the icon and styling across TingDong, XueDong, and KanDong exactly."
      ],
      features: ["Book 1 Path (Intro + L1–16)", "Spaced Repetition", "Six Quiz Types", "米字格 Writing Canvas", "Offline Dictionary", "First-Time Demo"],
      tech: ["Kotlin", "Jetpack Compose", "Offline-first", "Spaced Repetition"],
      link: "https://github.com/Iooping/XueDong/releases",
      github: "https://github.com/Iooping/XueDong",
      deployLabel: "Download APK",
      showDeploy: true,
      showSource: true
    },
    {
      id: "SYS-10",
      title: "KanDong 看懂",
      category: "Personal Software / Mobile",
      icon: <Languages className="text-sky-400" size={28} />,
      status: "Shipped · Android · v0.11",
      description: "An offline camera character scanner for Traditional Chinese — point your phone at a sign, menu, or textbook and the meaning, example, and usage appear below in real time.",
      extendedDetails: [
        "KanDong 看懂 — 'understand by seeing' — is the camera scanner I built for reading Chinese around me in Taiwan, inspired by Pleco's live OCR but fully offline and free.",
        "A freely adjustable scan box frames exactly what you want to read — even a tall column of vertical writing, which it detects and reads top-to-bottom. Calm mode keeps one line at a time and holds the selected word steady, while the panel below shows Pinyin, Zhuyin, the English meaning, an example sentence, and how to use the word.",
        "Sign up once with Google or email, then scanning works offline: recognition and the 125,674-entry dictionary run entirely on-device (ML Kit Chinese OCR + CC-CEDICT), with a first-time demo, selection-based history, and in-app update checks when online. Built with Kotlin, Jetpack Compose, and CameraX. The source is public on GitHub and the Android APK (v0.11) is available from the releases page — this series-consistency update matches the icon and styling across TingDong, XueDong, and KanDong exactly."
      ],
      features: ["Live Camera OCR", "Real-Time Meaning", "Example & Usage", "Vertical Writing", "Calm Mode", "Fully Offline"],
      tech: ["Kotlin", "Jetpack Compose", "ML Kit OCR", "CameraX", "Offline-first"],
      link: "https://github.com/Iooping/KanDong/releases",
      github: "https://github.com/Iooping/KanDong",
      deployLabel: "Download APK",
      showDeploy: true,
      showSource: true
    },
    {
      id: "SYS-09",
      title: "Wafer Defect Visualizer",
      category: "Semiconductor / Interactive Web",
      icon: <CircleDot className="text-amber-400" size={28} />,
      status: "Live · Interactive Demo",
      description: "An interactive wafer map that turns defect signatures — edge rings, scratches, clusters, donuts — into live die-yield numbers, connecting process patterns to the tools that cause them.",
      extendedDetails: [
        "Built while studying Equipment Engineering in Taiwan, this visualizer makes wafer defect signatures tangible: pick a pattern, tune defect density and die size, and watch yield respond in real time.",
        "Each signature carries its process story — edge rings point to etch or deposition non-uniformity, scratches to handling, clusters to a particle source, donuts to radial drift — the same pattern-reading fabs use to trace yield loss back to a tool.",
        "It's a single-page canvas app with no dependencies, live on GitHub Pages with public source."
      ],
      features: ["6 Defect Signatures", "Live Yield Stats", "Density & Die-Size Controls", "Process Notes"],
      tech: ["JavaScript", "Canvas", "Semiconductor Yield", "GitHub Pages"],
      link: "https://iooping.github.io/wafer-defect-visualizer/",
      github: "https://github.com/Iooping/wafer-defect-visualizer",
      deployLabel: "Try Live Demo",
      showDeploy: true,
      showSource: true
    },
    {
      id: "SYS-08",
      title: "TingDong 聽懂",
      category: "Personal Software / Mobile",
      icon: <Languages className="text-sky-400" size={28} />,
      status: "Shipped · Android · v0.7.7",
      description: "An offline English ⇄ Taiwan Mandarin translator for Android — sign up once with Google or email, then type or speak at length and hear it back, no signal required.",
      extendedDetails: [
        "TingDong 聽懂 — 'understand by listening' — is the translator I built for my own life in Kaohsiung. It translates between English and Taiwan Mandarin in Traditional characters, entirely on-device, so it works in airplane mode, on the MRT, or anywhere the signal doesn't reach.",
        "You can type or speak: Mandarin speech is recognized offline and converted to Traditional characters, and patient listening waits for an obvious stop instead of cutting you off mid-sentence, so longer speech works in both languages. Translations can be read aloud, and the input and result sit side by side so a conversation never has to wait on a loading spinner.",
        "Accounts use Firebase Authentication (Google or email/password): sign up once while online, stay signed in offline. Switchable Pinyin, a first-time demo, and in-app update checks are included. It's built with Kotlin and Jetpack Compose, using on-device ML Kit translation and Vosk speech recognition. The source is public on GitHub and the Android APK (v0.7.7) is available from the releases page — this series-consistency update matches the icon and styling across TingDong, XueDong, and KanDong exactly."
      ],
      features: ["Offline Translation", "Google Sign-In", "Patient Listening", "Switchable Pinyin", "First-Time Demo", "Traditional Characters"],
      tech: ["Kotlin", "Jetpack Compose", "ML Kit", "Vosk", "Firebase", "Offline-first"],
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
      icon: <FolderOpen className="text-sky-400" size={28} />,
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
      icon: <Shield className="text-[#d4af37]" size={28} />,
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
      icon: <Bot className="text-blue-400" size={28} />,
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
            { value: '10', label: 'Projects', detail: 'Software, mobile, hardware, AI' },
            { value: '10', label: 'Interns led', detail: 'Signage & PA controller team' },
            { value: '5', label: 'Domains', detail: 'Desktop · Mobile · AIoT · GenAI · Full-stack' },
            { value: '2025–26', label: 'Built across', detail: 'Bacolod → Kaohsiung chapter' },
          ]}
        />

        {/* Project Grid */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              variants={cardVariants}
              onClick={() => setSelectedProject(project)}
              className="glass group relative p-8 rounded-[2rem] border-white/10 hover:border-[#d4af37]/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(212,175,55,0.15)] flex flex-col h-full cursor-pointer overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37]/0 to-[#d4af37]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="p-4 bg-[#050505]/60 rounded-2xl border border-white/5 group-hover:bg-[#d4af37]/10 transition-all">
                  {project.icon}
                </div>
                <span className="text-[9px] font-bold uppercase tracking-widest bg-[#050505]/60 text-[#d4af37] px-3 py-1.5 rounded-full border border-white/10">
                  {project.status}
                </span>
              </div>

              <div className="flex-grow relative z-10">
                <p className="text-[#d4af37] text-[10px] font-mono uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                  <Code2 size={12} /> {project.category}
                </p>
                <h3 className="text-2xl font-black mb-4 text-white group-hover:text-[#f3cf7a] transition-colors leading-tight">{project.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-[#050505]/50 px-2 py-1 font-mono text-[10px] text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-white/10 relative z-10">
                <p className="flex items-center justify-between text-xs font-mono text-gray-400 transition-colors group-hover:text-[#d4af37]">
                  <span>Read the story</span>
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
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
              className="absolute inset-0 bg-[#050505]/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Content Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-[2rem] p-8 md:p-12 border-white/20 shadow-2xl shadow-[#d4af37]/10"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-[#d4af37]/20 text-gray-400 hover:text-[#d4af37] rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-8">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  {selectedProject.icon}
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl font-black text-white mb-2">{selectedProject.title}</h2>
                  <div className="flex gap-3 items-center">
                    <span className="text-[#d4af37] text-[10px] font-mono uppercase tracking-[0.2em]">{selectedProject.id}</span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                    <span className="text-gray-400 text-xs font-mono uppercase tracking-widest">{selectedProject.category}</span>
                  </div>
                </div>
              </div>

              {/* Extended Description Paragraphs */}
              <div className="space-y-6 text-gray-300 leading-relaxed text-sm md:text-base mb-10">
                {selectedProject.extendedDetails.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                {/* Tech Stack */}
                <div>
                  <h4 className="text-[#d4af37] text-xs font-mono uppercase tracking-widest mb-4">Tech Stack Architecture</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t, i) => (
                      <span key={i} className="text-xs font-mono border border-white/10 px-3 py-1.5 rounded-lg bg-[#050505]/50 text-gray-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-[#d4af37] text-xs font-mono uppercase tracking-widest mb-4">Key Features</h4>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                        <div className="w-1.5 h-1.5 bg-[#d4af37] rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
<div className="flex flex-wrap gap-4 pt-8 border-t border-white/10">
  
  {/* Conditional Deploy Button */}
  {selectedProject.showDeploy && selectedProject.link && selectedProject.link !== '#' && (
    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#d4af37] text-black hover:bg-white text-xs font-black uppercase tracking-widest px-8 py-4 rounded-xl transition-all">
      <ExternalLink size={16} /> {selectedProject.deployLabel || 'Deploy Module'}
    </a>
  )}

  {/* Conditional View Source Button */}
  {selectedProject.showSource && selectedProject.github && (
    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-black uppercase tracking-widest px-8 py-4 rounded-xl transition-all">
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