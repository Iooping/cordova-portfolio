// Content preserved from redesign-v2; layout rebuilt from scratch 2026-12-24.
export const projects = [
    {
      id: "SYS-08",
      title: "TingDong 聽懂",
      category: "Personal Software / Mobile",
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
      showDeploy: false
    },
    {
      id: "SYS-02",
      title: "CAIC AI Agent",
      category: "Generative AI",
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

export const experiences = [
  {
    role: 'Systems Engineering Intern — Project Manager & Team Lead',
    entity: 'iReply Back Office Services Inc.',
    date: 'Feb – Apr 2026',
    location: 'Bacolod City, PH',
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
    description:
      'Awarded Top Agent for Q4 at Panasiatic (Tracfone / PagePlus / Total Wireless) and supported METRO by T-Mobile customers at iQor. Provided technical troubleshooting for mobile hardware, network connectivity, and provisioning failures, managing high-tension accounts under strict PCI-DSS standards. This is where the systems mindset started.',
    highlights: ['Top Agent — Q4', 'PCI-DSS', 'Hardware diagnostics'],
    tags: ['Tech Diagnostics', 'Telecommunications', 'Customer Operations'],
  },
];

export const education = [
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

export const threads = [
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

export const aboutJourney = [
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

export const competencies = [
  {
    name: 'Semiconductor Processes',
    desc: 'Photolithography, PVD/CVD thin films, plasma etching, ion implantation',
  },
  {
    name: 'Packaging & Equipment',
    desc: 'Electronic packaging, interconnects, equipment engineering fundamentals',
  },
  {
    name: 'Embedded & AIoT',
    desc: 'ESP32, Raspberry Pi, sensors, C++, edge hardware prototypes',
  },
  {
    name: 'Software & Automation',
    desc: 'React, Node.js, Python, workflow architecture, SOPs, systems of record',
  },
  {
    name: 'Data & Operations',
    desc: 'SQL, ETL, Looker, real-time reporting, workforce analytics',
  },
  {
    name: 'AI Workflows',
    desc: 'LangChain, Gemini API, RAG pipelines, agentic automation',
  },
];

export const humanSide = [
  {
    title: 'On the court',
    text: 'Volleyball and badminton — my reset button after long study days.',
  },
  {
    title: 'In the kitchen',
    text: 'I invent recipes. Chicken Inasal and Sinigang from home; 水餃 and 牛肉麵 in Taiwan.',
  },
  {
    title: 'Under the sky',
    text: 'Mountains, beaches, unfamiliar cities — and astrophotography when the night is clear.',
  },
  {
    title: 'On paper',
    text: 'Drawing and painting, plus games with friends when the schedule allows.',
  },
];

