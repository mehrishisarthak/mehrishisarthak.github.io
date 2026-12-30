export type ProjectCategory = 'CORE_SYSTEMS' | 'VENTURES_OPS' | 'CINEMA_STAGE';
export type FilterOption = 'ALL' | ProjectCategory;

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectMediaItem {
  id: string;
  label: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  hasAudio?: boolean;
  fit?: 'cover' | 'contain';
}

export interface ProjectItem {
  id: string;
  index: string;
  category: ProjectCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  period: string;
  summary: string;
  highlightMetric: string;
  accentTone: 'amber' | 'steel' | 'neutral';
  gridSpan: 'wide' | 'standard' | 'tall';
  schematicType:
    | 'ir-wearable'
    | 'cpu-8085'
    | 'stm32-pcb'
    | 'kaizen-teg'
    | 'hostel-ops'
    | 'growth-engine'
    | 'stage-cinema';
  previewVideoSrc?: string;
  previewPosterSrc?: string;
  previewFit?: 'cover' | 'contain';
  mediaGallery?: ProjectMediaItem[];
  role: string;
  stack: string[];
  architectureNotes: string[];
  outcomes: string[];
  links: ProjectLink[];
}

export interface TelemetryReadout {
  value: string;
  label: string;
  tone: 'amber' | 'steel' | 'neutral';
}

export interface CraftWork {
  id: string;
  index: string;
  medium: 'Film' | 'Theatre' | 'Grade';
  title: string;
  venue: string;
  year: string;
  note: string;
  visualType: 'fomo' | 'mahabharata' | 'sweet-present' | 'color-grade';
  previewPosterSrc?: string;
  previewVideoSrc?: string;
  hasBakedPlayIcon?: boolean;
  youtubeUrl?: string;
}

export interface ProductReel {
  id: string;
  index: string;
  brand: string;
  title: string;
  duration: string;
  format: string;
  note: string;
  videoSrc: string;
  posterSrc: string;
}

export const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'ALL', label: 'All' },
  { id: 'CORE_SYSTEMS', label: 'Core Systems' },
  { id: 'VENTURES_OPS', label: 'Ventures & Ops' },
  { id: 'CINEMA_STAGE', label: 'Cinema & Stage' },
];

export const TELEMETRY_READOUTS: TelemetryReadout[] = [
  { value: '5m', label: 'IR Optical Link', tone: 'steel' },
  { value: '1,700+', label: 'Residents Led', tone: 'amber' },
  { value: '₹5L', label: 'Pitch Win', tone: 'amber' },
  { value: '116K+', label: 'Organic Reel Views', tone: 'neutral' },
  { value: '8085', label: 'Gate-Level CPU', tone: 'steel' },
  { value: 'Best Actor', label: 'IITG Alcheringa', tone: 'amber' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'attention-as-address',
    index: '01',
    category: 'CORE_SYSTEMS',
    categoryLabel: 'Core Systems',
    title: 'Attention as Address',
    subtitle: 'Gaze-directed wearable hardware & optical IR link',
    period: 'Aug 2026 – Present',
    summary:
      'Funded undergraduate research building a capability-agnostic, zero-knowledge wearable that lets human gaze address physical devices without apps, drivers, or manual pairing.',
    highlightMetric: '5m directional IR audio link validated',
    accentTone: 'steel',
    gridSpan: 'wide',
    schematicType: 'ir-wearable',
    role: 'Lead Researcher (under Dr. Karuna Kiran, EEE · NIT Agartala)',
    stack: ['Nordic nRF54L15', 'Bluetooth 5.4 PAwR', 'Photodiode Front-End', 'Nanopower Comparator', '6-Axis IMU'],
    architectureNotes: [
      'Four-plane runtime pipeline — Look, Gesture, Act, Confirm — letting a worn device borrow nearby object capabilities on demand.',
      'Always-on analog IR front end (bare photodiode, AC-coupled modulation, optical bandpass filter, nanopower comparator) keeps the nRF54L15 in deep sleep until optical wake.',
      'Fuses 6-axis IMU gestural consent with directional optical gating to suppress false gaze triggers before command signing over connectionless Bluetooth 5.4 PAwR.',
      'Designed around a compact binary affordance grammar and on-chip secure element command signing, targeting an IEEE publication or utility patent.',
    ],
    outcomes: [
      'Validated a 5-meter directional infrared audio transmission prototype on nRF54L15 bench hardware.',
      'Structured a four-phase bench and user evaluation plan profiling wake latency, selection accuracy, and sleep/active current.',
    ],
    links: [],
  },
  {
    id: 'digital-8085',
    index: '02',
    category: 'CORE_SYSTEMS',
    categoryLabel: 'Core Systems',
    title: 'Digital 8085 Microprocessor',
    subtitle: 'Gate-level CPU simulation & custom Python assembler',
    period: '2026',
    summary:
      'Full gate-level simulation of the Intel 8085 running live microcode across clock, control unit, datapath, memory, and I/O blocks — paired with a custom .asm-to-.hex assembler.',
    highlightMetric: '12-bit microcode ROM + live simulation',
    accentTone: 'amber',
    gridSpan: 'standard',
    schematicType: 'cpu-8085',
    previewPosterSrc: '/assets/aistudio/Screenshot_2026-12-22_001621_e6524914.png',
    previewVideoSrc: '/assets/aistudio/8085_6f615641.mp4',
    previewFit: 'contain',
    mediaGallery: [
      {
        id: '8085-sim-video',
        label: 'Live Simulation',
        type: 'video',
        src: '/assets/aistudio/8085_6f615641.mp4',
        poster: '/assets/aistudio/Screenshot_2026-12-22_001621_e6524914.png',
        hasAudio: true,
        fit: 'contain',
      },
      {
        id: '8085-block-diagram',
        label: 'Architecture View',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-22_001621_e6524914.png',
        fit: 'contain',
      },
    ],
    role: 'Creator & Hardware Architect',
    stack: ['Digital Logic', 'Microcode ROM', 'Python Assembler', 'Intel 8085', 'Control & Datapath'],
    architectureNotes: [
      'Verified core 8085 execution blocks and automated test suites including T-state generation, register file control, and conditional flag evaluation.',
      'Implemented a 12-bit microcode ROM addressing scheme (opcode + T-state) generated programmatically via gen_microcode.py.',
      'Built a custom Python assembler translating .asm source programs directly into loadable .hex machine images.',
      'Includes live status instrumentation for HLT, KBD_AV, OPCODE, T_STATE, and 16-bit MEM_ADDR stepping in auto or manual clock mode.',
    ],
    outcomes: [
      'Executes real assembled 8085 routines end-to-end inside a transparent gate-level circuit.',
      'Bridges mnemonic source code directly to clock-by-clock bus activity.',
    ],
    links: [
      { label: 'GitHub · digital_8085', href: 'https://github.com/mehrishisarthak/digital_8085' },
    ],
  },
  {
    id: 'kaizen-telemetry',
    index: '03',
    category: 'CORE_SYSTEMS',
    categoryLabel: 'Core Systems',
    title: 'Kaizen Telemetry System',
    subtitle: 'Waste-heat recovery & live reactor instrumentation',
    period: '2025 – 2026',
    summary:
      'ESP32 and thermoelectric waste-heat recovery hardware harvesting reactor heat into electrical output with sub-200ms voltage and thermal telemetry streaming to Firebase.',
    highlightMetric: 'National Top 18 · RGIC 2026 (MNIT Jaipur)',
    accentTone: 'amber',
    gridSpan: 'standard',
    schematicType: 'kaizen-teg',
    previewPosterSrc: '/assets/aistudio/9__1__a3d6d341.jpg',
    previewFit: 'cover',
    mediaGallery: [
      {
        id: 'kaizen-bench',
        label: 'Bench Prototype & Cloud Feed',
        type: 'image',
        src: '/assets/aistudio/9__1__a3d6d341.jpg',
        fit: 'contain',
      },
    ],
    role: 'Lead System Architect',
    stack: ['ESP32 / NodeMCU', '4S3P Peltier (TEG) Array', 'Firebase Firestore', 'Arduino C++', 'Token WiFi Provisioning'],
    architectureNotes: [
      'Engineered power and instrumentation around a 4-series, 3-parallel thermoelectric generator (TEG) array harvesting waste reactor heat.',
      'Firmware streams real-time voltage, power, humidity, and thermal telemetry to Firebase Firestore over authenticated token-based WiFi provisioning.',
      'Validated end-to-end hardware pipeline live on the bench with Arduino serial diagnostics synced to cloud documents.',
    ],
    outcomes: [
      'Named National Top 18 at RGIC 2026 (RSPCB & MNIT Jaipur) with a national prototyping grant.',
      'Sustained live telemetry under 200ms latency while validating 28g carbon recovery per 1kg plastic input.',
    ],
    links: [
      { label: 'GitHub · kaizen', href: 'https://github.com/mehrishisarthak/kaizen' },
    ],
  },
  {
    id: 'stm32-bluepill-pcb',
    index: '04',
    category: 'CORE_SYSTEMS',
    categoryLabel: 'Core Systems',
    title: 'STM32 BluePill Board (KiCad)',
    subtitle: 'Custom STM32F103C8T6 PCB layout & AN4879 USB schematic',
    period: '2026',
    summary:
      'Custom 2-layer KiCad board built around the STM32F103C8T6 with AMS1117-3.3 regulation, 16MHz HSE crystal, VDDA ferrite filtering, USB Micro-B interface, and SWD/UART/I2C headers.',
    highlightMetric: '2-layer KiCad layout · AN4879 compliant',
    accentTone: 'steel',
    gridSpan: 'standard',
    schematicType: 'stm32-pcb',
    previewPosterSrc: '/assets/aistudio/Screenshot_2026-12-26_024818_c6c978e7.png',
    previewFit: 'contain',
    mediaGallery: [
      {
        id: 'stm32-pcb-layout',
        label: 'PCB Layout (KiCad)',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-26_024818_c6c978e7.png',
        fit: 'contain',
      },
      {
        id: 'stm32-schematic',
        label: 'Schematic (AN4879)',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-23_031820_712b4f94.png',
        fit: 'contain',
      },
    ],
    role: 'PCB & Schematic Designer',
    stack: ['KiCad 10', 'STM32F103C8T6', 'AMS1117-3.3', 'USB AN4879', 'SWD · UART · I2C'],
    architectureNotes: [
      'Complete schematic capture separating power regulation (AMS1117-3.3 with 22µF input/output bulk caps), per-pin 100nF VDD decoupling, and 120Ω ferrite bead VDDA analog filtering.',
      'USB Micro-B data interface routed with 1.5kΩ pull-up following ST Application Note AN4879 and matched crystal load capacitors (CL = 10pF).',
      'Compact routed 2-layer PCB with dedicated SWD, UART, and I2C breakout headers, SPDT BOOT0 switch, and 4 corner mounting holes.',
    ],
    outcomes: [
      'Completed schematic and routed 2-layer board design ready for fabrication alongside a companion P8031AH + 8255 PPI expansion board concept.',
    ],
    links: [],
  },
  {
    id: 'aryabhatta-governance',
    index: '05',
    category: 'VENTURES_OPS',
    categoryLabel: 'Ventures & Ops',
    title: 'Aryabhatta Hostel Governance & Grievance Portal',
    subtitle: 'Institutional operations at 1,700-resident scale',
    period: 'Aug 2026 – Present',
    summary:
      'General Secretary of Hostel Affairs directing a 50+ member student council across 8 blocks and 2 messes — while diagnosing escalation blind spots and shipping an institute-funded Grievance Portal.',
    highlightMetric: '1,700+ residents · 50+ council · 14-unit rollout',
    accentTone: 'amber',
    gridSpan: 'wide',
    schematicType: 'hostel-ops',
    role: 'General Secretary, Hostel Affairs · NIT Agartala',
    stack: ['Operations', 'RBAC Web Portal', 'Audit Trails', 'Vendor MoUs', 'Policy & Escalation'],
    architectureNotes: [
      'Leads a 50+ student official structure spanning a 30-member mess committee auditing inventory, food quality, and service timelines across 2 messes plus 16 block leads across 8 residential blocks.',
      'Diagnosed an institutional escalation blind spot where unresolved student complaints stalled without Chief Warden, Dean, or Director visibility; built a role-based Grievance Portal MVP with audit trails and multi-tier escalation.',
      'Structured a zero-capex, 14-unit 24x7 vending machine rollout by benchmarking peer-NIT commercial MoUs (monthly space rental, vendor-borne electricity, FSSAI compliance, 15-day repair SLA).',
    ],
    outcomes: [
      'Director review completed on the institute-funded Grievance Portal MVP; pilot underway.',
      'Advanced the 14-unit zero-capex campus infrastructure model to institutional Expression of Interest (EOI) launch.',
      'Coordinates disciplinary panels and inter-hostel operations across 5 hostels with Gymkhana.',
    ],
    links: [
      { label: 'GitHub · grievance-portal', href: 'https://github.com/mehrishisarthak/grievance-portal' },
    ],
  },
  {
    id: 'calsci-tuneix',
    index: '06',
    category: 'VENTURES_OPS',
    categoryLabel: 'Ventures & Ops',
    title: 'CalSci & Tuneix Growth Execution',
    subtitle: 'Hardware GTM, zero-spend acquisition & national pitch win',
    period: 'Aug 2025 – May 2026',
    summary:
      'Led go-to-market, narrative positioning, and product feedback loops for CalSci (Heavylite Industries) and Tuneix (Websonix), turning engineering prototypes into measurable demand.',
    highlightMetric: '₹5L Startup Mahakumbh win · 116K+ organic views',
    accentTone: 'amber',
    gridSpan: 'standard',
    schematicType: 'growth-engine',
    previewPosterSrc: '/assets/posters/hero-end.jpg',
    previewVideoSrc: '/assets/aistudio/hf_20260405_113854_b02730e8-4285-4ab4-be89-1b1413d4aba8_8d502208.mp4',
    mediaGallery: [
      {
        id: 'calsci-reel-1',
        label: 'Cool Tools · Day 1 (Reel)',
        type: 'video',
        src: '/assets/aistudio/product_reel_1_92aaae26.mp4',
        poster: '/assets/posters/product-reel-1.jpg',
        hasAudio: true,
        fit: 'contain',
      },
      {
        id: 'calsci-reel-2',
        label: 'Know More · Part 1 (Reel)',
        type: 'video',
        src: '/assets/aistudio/product_reel_2_f1286538.mp4',
        poster: '/assets/posters/product-reel-2.jpg',
        hasAudio: true,
        fit: 'contain',
      },
      {
        id: 'calsci-assembly',
        label: 'Hardware Hero Render',
        type: 'image',
        src: '/assets/posters/hero-end.jpg',
        fit: 'contain',
      },
    ],
    role: 'Product Development & Marketing Lead',
    stack: ['Hardware GTM', 'Short-Form Direction', 'Community Funnels', 'SciFrame UI', 'Unit Positioning'],
    architectureNotes: [
      'Reframed CalSci’s core buyer objection ("why buy a dedicated calculator?") around programmable utility and a hostel-built maker story.',
      'Ran live hardware floor demos at Aayam (NIT Agartala’s tech fest) using bare PCBs and working builds to gather direct user feedback from 1,000+ visitors.',
      'Scripted, shot, and edited a 7-reel organic video funnel, plus managed reusable UI components inside SciFrame for non-firmware calculator apps.',
      'Built Tuneix’s campus distribution loop strictly through organic channels without paid ad spend.',
    ],
    outcomes: [
      '150+ CalSci hardware waitlist signups and 116K+ organic views across 7 product reels.',
      '500+ organic Tuneix app installs at zero ad spend.',
      'Winner, Startup Mahakumbh 2026 Pitching Competition with a ₹5 lakh funding offer.',
    ],
    links: [],
  },
  {
    id: 'aaveg-theatre-cinema',
    index: '07',
    category: 'CINEMA_STAGE',
    categoryLabel: 'Cinema & Stage',
    title: 'Aaveg Theatre & Filmmaking',
    subtitle: 'Direction, performance & color grading',
    period: 'Nov 2024 – Aug 2026',
    summary:
      'Assistant Director of Production at Aaveg Dramatics Society, Best Actor at Alcheringa (IIT Guwahati), and DaVinci Resolve Studio editor/colorist.',
    highlightMetric: 'Best Actor · Alcheringa 2026 (IIT Guwahati)',
    accentTone: 'steel',
    gridSpan: 'wide',
    schematicType: 'stage-cinema',
    previewPosterSrc: '/assets/aistudio/Screenshot_2026-12-30_205033_efd4082e.png',
    previewFit: 'cover',
    mediaGallery: [
      {
        id: 'alcheringa-best-actor',
        label: 'Best Actor · Alcheringa (IITG)',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-30_205033_efd4082e.png',
        fit: 'contain',
      },
      {
        id: 'mahabharata-still',
        label: 'Mahabharata Stage Still',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-30_204927_d34f8268.png',
        fit: 'contain',
      },
      {
        id: 'fomo-poster',
        label: 'FOMO · Short Film',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-30_205112_80c60135.png',
        fit: 'contain',
      },
      {
        id: 'sweet-present-poster',
        label: 'A Sweet Present · Short Film',
        type: 'image',
        src: '/assets/aistudio/Screenshot_2026-12-30_205123_ff9134a5.png',
        fit: 'contain',
      },
    ],
    role: 'Assistant Director of Production · Actor · Colorist',
    stack: ['Stage Direction', 'Screenwriting', 'DaVinci Resolve Studio', 'Color Grading'],
    architectureNotes: [
      'Directed a full-scale stage production of Mahabharata for an audience of 2,000+ students, managing blocking, pacing, lighting cues, and crew logistics.',
      'Co-wrote and acted in the short film FOMO, and supervised production on A Sweet Present.',
      'Built a disciplined post-production pipeline in DaVinci Resolve Studio covering assembly, sound rhythm, and tungsten/cool-shadow color grading.',
    ],
    outcomes: [
      'Won Best Actor at Alcheringa (IIT Guwahati).',
      'Directed stage work experienced live by 2,000+ audience members.',
      'Also secured ₹25,000+ in offline B2B sponsorships as E-Cell PR Executive and won Arjuna 2.0 Hackathon & E-Cell Ideathon.',
    ],
    links: [
      { label: 'Aaveg Dramatics · aavegnita.in', href: 'https://aavegnita.in/#/about' },
      { label: 'Instagram · @sarthak_mehrishi', href: 'https://www.instagram.com/sarthak_mehrishi/' },
    ],
  },
];

export const CRAFT_WORKS: CraftWork[] = [
  {
    id: 'mahabharata-stage',
    index: '01',
    medium: 'Theatre',
    title: 'Mahabharata',
    venue: 'Aaveg Dramatics · 2,000+ audience',
    year: '2026',
    note: 'Directed staging, ensemble blocking, and dramatic rhythm across a large-format live production.',
    visualType: 'mahabharata',
    previewPosterSrc: '/assets/aistudio/Screenshot_2026-12-30_204927_d34f8268.png',
    youtubeUrl: 'https://youtu.be/6VW-QhhPtd0?si=UgLbcPFcnZYutR8Y',
  },
  {
    id: 'fomo-film',
    index: '02',
    medium: 'Film',
    title: 'FOMO',
    venue: 'Short Film · Co-writer & Lead',
    year: '2025',
    note: 'Narrative short exploring pressure, presence, and the quiet noise behind ambitious young circles.',
    visualType: 'fomo',
    previewPosterSrc: '/assets/aistudio/Screenshot_2026-12-30_205112_80c60135.png',
    hasBakedPlayIcon: true,
    youtubeUrl: 'https://youtu.be/8yhSeWGWVDg?si=OWAlNlGPczn54If_',
  },
  {
    id: 'sweet-present',
    index: '03',
    medium: 'Film',
    title: 'A Sweet Present',
    venue: 'Production Supervision · Aaveg',
    year: '2025',
    note: 'Oversaw production architecture, rehearsal logistics, and cue coordination from script lock to curtain.',
    visualType: 'sweet-present',
    previewPosterSrc: '/assets/aistudio/Screenshot_2026-12-30_205123_ff9134a5.png',
    hasBakedPlayIcon: true,
    youtubeUrl: 'https://youtu.be/y5rJBkaOUwY?si=4das4lCyHTnS_hsF',
  },
  {
    id: 'calsci-reels',
    index: '04',
    medium: 'Grade',
    title: 'Tungsten & Slate Reels',
    venue: 'DaVinci Resolve · 116K+ views',
    year: '2026',
    note: '7 hardware-launch reels scripted, shot, and graded for tactile contrast — dark obsidian shadows against warm tungsten rim light.',
    visualType: 'color-grade',
    previewPosterSrc: '/assets/posters/hero-end.jpg',
    previewVideoSrc: '/assets/aistudio/hf_20260405_113854_b02730e8-4285-4ab4-be89-1b1413d4aba8_8d502208.mp4',
  },
];

export const PRODUCT_REELS: ProductReel[] = [
  {
    id: 'calsci-cool-tools-day-1',
    index: '01',
    brand: 'CalSci',
    title: 'Cool Tools · Day 1',
    duration: '0:30',
    format: '9:16 · Sound',
    note: 'Scripted, shot, and edited hardware launch reel framing CalSci around live graphing, stored formulas, and Bluetooth sensor demos.',
    videoSrc: '/assets/aistudio/product_reel_1_92aaae26.mp4',
    posterSrc: '/assets/posters/product-reel-1.jpg',
  },
  {
    id: 'calsci-know-more-part-1',
    index: '02',
    brand: 'CalSci',
    title: 'Know More · Part 1',
    duration: '1:33',
    format: '9:16 · Sound',
    note: 'Deep-dive launch cut answering Reddit skepticism with CalSci IDE (C, Rust, MicroPython), SciFrame, the live simulator, and Script-to-App.',
    videoSrc: '/assets/aistudio/product_reel_2_f1286538.mp4',
    posterSrc: '/assets/posters/product-reel-2.jpg',
  },
];

export const CONTACT_LINKS = {
  email: 'mehrishisarthak@gmail.com',
  phone: '+91 8955079733',
  github: 'https://github.com/mehrishisarthak',
  githubHandle: 'github.com/mehrishisarthak',
  linkedin: 'https://www.linkedin.com/in/sarthak-mehrishi-58128a2b7/',
  linkedinHandle: 'linkedin.com/in/sarthak-mehrishi-58128a2b7',
  instagram: 'https://www.instagram.com/sarthak_mehrishi/',
  instagramHandle: '@sarthak_mehrishi',
  aaveg: 'https://aavegnita.in/#/about',
};
