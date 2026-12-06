export type ProjectStatus = "Completed" | "In Progress" | "Concept";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  description: string;
  focusAreas: string[];
  artworkId: "bakihisab" | "editorial-system" | "growth-playbook" | "prompt-studio";
  layout: "featured" | "tall" | "standard";
  url?: string;
}

export interface JournalTopic {
  id: string;
  number: string;
  title: string;
  tag: string;
  status: "Editorial Topic" | "Draft";
  summary: string;
  outline: string[];
}

export interface ExplorationPlate {
  id: string;
  index: string;
  title: string;
  medium: string;
  caption: string;
  artworkId:
    | "signal-grid"
    | "serif-study"
    | "ledger-geometry"
    | "horizon-gradient"
    | "prompt-lattice"
    | "kinetic-frame";
  column: "left" | "center" | "right";
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const PERSON = {
  fullName: "MD. MOSHIUR RAHAMAN MASUM",
  brand: "MASUM.",
  identity: "Digital Marketer & Creative Designer",
  location: "Rajshahi, Bangladesh",
  fullAddress: "Vugroil, Paba, Rajshahi, Bangladesh",
  email: "masum4main@gmail.com",
  phone: "+8801718767655",
  linkedinUrl: "https://www.linkedin.com/in/md-moshiurrahaman-masum/",
  siteUrl: "https://masum-portfolio1.vercel.app/",
  cvUrl: "/CV-of-Masum.pdf",
  cvFileName: "CV-of-Masum.pdf",
  eyebrow: "DIGITAL CREATIVE PORTFOLIO",
  heroHeadline: "Creative Ideas. Digital Impact.",
  supportingStatement: "Turning Ideas Into Meaningful Digital Experiences.",
  intro:
    "I'm Masum, a creative enthusiast exploring digital marketing, visual design, technology, and modern digital experiences.",
  roles: ["Digital Marketer", "Creative Designer", "Technology Enthusiast"],
  hlsVideoUrl: "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8",
  education: {
    degree: "Diploma in Electronics Engineering",
    institution: "Rajshahi Polytechnic Institute",
    graduationYear: "2024",
    result: "CGPA: 3.29 / 4.00",
  },
  secondaryEducation: {
    track: "Business Studies",
    institution: "Hamidpur Nawdapara Pilot High School",
    graduationYear: "2020",
    result: "GPA: 4.61 / 5.00",
  },
  languages: ["Bangla", "English"],
  learningInterests: [
    "Digital Marketing",
    "SEO",
    "Graphic Design",
    "Prompt Engineering",
    "AI Tools",
    "Web Technology",
    "Blockchain Technology",
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Work", href: "#work", id: "work" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "bakihisab",
    title: "BakiHisab",
    subtitle: "Shop Due Management App",
    category: "Product Design & Web Application",
    status: "In Progress",
    description:
      "A clean due-tracking and customer ledger experience designed for local shopkeepers to record balances, track repayments, and keep daily accounts legible at a glance.",
    focusAreas: ["Ledger UI Architecture", "Readable Bengali/English Flows", "Mobile-First Utility"],
    artworkId: "bakihisab",
    layout: "featured",
  },
  {
    id: "editorial-system",
    title: "Monochrome Brand Direction",
    subtitle: "Visual Identity & Campaign Kit",
    category: "Graphic Design & Creative Direction",
    status: "Concept",
    description:
      "An exploration into high-contrast editorial typography, social layout templates, and restrained campaign visuals crafted for modern digital brands.",
    focusAreas: ["Typographic Hierarchy", "Canva & Photoshop Systems", "Campaign Consistency"],
    artworkId: "editorial-system",
    layout: "tall",
  },
  {
    id: "growth-playbook",
    title: "Organic Search & Content Structure",
    subtitle: "SEO & Digital Marketing Framework",
    category: "Digital Marketing & SEO",
    status: "Concept",
    description:
      "A structured research concept mapping search intent, landing page clarity, and measurable content workflows without guesswork.",
    focusAreas: ["Search Intent Mapping", "On-Page Structure", "Campaign Tracking"],
    artworkId: "growth-playbook",
    layout: "standard",
  },
  {
    id: "prompt-studio",
    title: "Prompt-to-Visual Workflow",
    subtitle: "AI Creative Pipeline Study",
    category: "Prompt Engineering & AI Tools",
    status: "Concept",
    description:
      "A repeatable prompt engineering system for generating cohesive visual concepts, structured copy drafts, and design variations with consistent art direction.",
    focusAreas: ["Structured Prompting", "Art Direction Guardrails", "Creative Iteration"],
    artworkId: "prompt-studio",
    layout: "standard",
  },
];

export const JOURNAL_TOPICS: JournalTopic[] = [
  {
    id: "exploring-digital-marketing",
    number: "01",
    title: "Exploring Digital Marketing",
    tag: "Marketing & SEO",
    status: "Editorial Topic",
    summary:
      "Notes on connecting product clarity with search intent, audience empathy, and thoughtful campaign positioning.",
    outline: [
      "Understanding why clear positioning matters before choosing ad or content channels.",
      "Using SEO fundamentals—structure, intent, and readable copy—as long-term foundations.",
      "Measuring meaningful engagement rather than chasing vanity impressions.",
    ],
  },
  {
    id: "role-of-design",
    number: "02",
    title: "The Role of Design in Digital Experiences",
    tag: "Visual Design",
    status: "Draft",
    summary:
      "How spacing, typography, and restraint shape trust before a visitor reads a single paragraph.",
    outline: [
      "Hierarchy through scale, proportion, and quiet surfaces instead of visual noise.",
      "Why consistent grids and readable contrast elevate everyday utility tools.",
      "Balancing editorial personality with effortless usability on mobile screens.",
    ],
  },
  {
    id: "learning-with-ai-tools",
    number: "03",
    title: "Learning with AI Tools",
    tag: "Prompt Engineering",
    status: "Editorial Topic",
    summary:
      "Approaching AI tools and prompt engineering as structured thinking companions rather than shortcuts.",
    outline: [
      "Breaking creative and technical problems into clear constraints and context.",
      "Iterating prompts to refine tone, visual direction, and structural accuracy.",
      "Keeping human taste and verification at the center of every output.",
    ],
  },
  {
    id: "building-ideas-into-products",
    number: "04",
    title: "Building Ideas into Digital Products",
    tag: "Product Thinking",
    status: "Draft",
    summary:
      "Reflections on turning practical everyday observations—like shop due tracking in BakiHisab—into focused digital concepts.",
    outline: [
      "Starting from real-world friction observed in everyday commerce.",
      "Scoping an early version around the core task instead of feature bloat.",
      "Combining engineering discipline with visual craft as ideas evolve.",
    ],
  },
];

export const EXPLORATIONS: ExplorationPlate[] = [
  {
    id: "exp-1",
    index: "01",
    title: "Harmonic Signal Grid",
    medium: "Electronics & Generative Geometry",
    caption: "Inspired by circuit schematics and calibrated oscilloscope waveforms translated into calm architectural lines.",
    artworkId: "signal-grid",
    column: "left",
  },
  {
    id: "exp-2",
    index: "02",
    title: "Instrument Serif Study",
    medium: "Editorial Typography",
    caption: "Exploring contrast between crisp grotesque labels and high-tension serif italics on deep obsidian surfaces.",
    artworkId: "serif-study",
    column: "center",
  },
  {
    id: "exp-3",
    index: "03",
    title: "Ledger Proportion 04",
    medium: "Interface Composition",
    caption: "Tabular alignment and structural rhythm derived from everyday shopkeeping ledgers.",
    artworkId: "ledger-geometry",
    column: "right",
  },
  {
    id: "exp-4",
    index: "04",
    title: "Slate Horizon Gradient",
    medium: "Color & Light Study",
    caption: "Subtle atmospheric light progression moving between #89AACC and #4E85BF across dark matte planes.",
    artworkId: "horizon-gradient",
    column: "left",
  },
  {
    id: "exp-5",
    index: "05",
    title: "Prompt Token Lattice",
    medium: "AI Systems Visual",
    caption: "Visualizing structured prompt constraints as modular, interconnected nodes.",
    artworkId: "prompt-lattice",
    column: "center",
  },
  {
    id: "exp-6",
    index: "06",
    title: "Kinetic Aperture Frame",
    medium: "Motion & Framing",
    caption: "Rule-of-thirds viewfinder geometry for pacing video edits and hero compositions.",
    artworkId: "kinetic-frame",
    column: "right",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "marketing-growth",
    title: "Marketing & Strategy",
    description: "Audience research, search visibility, and structured digital campaigns.",
    items: ["Digital Marketing", "SEO"],
  },
  {
    id: "visual-media",
    title: "Visual & Media Design",
    description: "Editorial layouts, brand assets, image compositing, and video storytelling.",
    items: ["Graphic Design", "Canva", "Photoshop", "Video Editing"],
  },
  {
    id: "ai-technical",
    title: "AI & Technical Foundations",
    description: "Structured AI workflows, spreadsheet modeling, and engineering fundamentals.",
    items: ["Prompt Engineering", "Microsoft Excel & Office", "Electronics Engineering"],
  },
];

export const ALL_SKILLS_MARQUEE = [
  "Digital Marketing",
  "SEO",
  "Graphic Design",
  "Canva",
  "Photoshop",
  "Video Editing",
  "Prompt Engineering",
  "Microsoft Excel & Office",
  "Electronics Engineering",
];
