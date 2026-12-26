/**
 * Portfolio data — single source of truth for the UI.
 * Mirrors CONTENT.md at the project root. Update both together.
 */
import Traceon from '@/assets/image/traceon.png';
import AiGenPreview from '@/assets/image/aigenpreview.png';
import FolioPreview from '@/assets/image/folio.jpeg';
import RepetoPreview from '@/assets/image/repeto.jpeg';
import TidyAiPreview from '@/assets/image/tidyai.png';
import CryptoPreview from '@/assets/image/crypto.png';
import ResiliencesoftMark from '@/assets/image/experience/resiliencesoft-mark.webp';
// Scene kept on disk (`resiliencesoft-scene.png`) but unused — full-bleed
// dwarfed the one-role dossier. Re-wire when a tighter crop / better still exists.

/* ---------------------------------------------------------------- personal */

export const personal = {
  name: 'Aneesh Sharma',
  role: 'Software Development Engineer',
  // Short two-tone hero line; the trailing word renders in the accent colour.
  headline: 'Building thoughtful software, one system at a time.',
  location: 'Bilaspur, India',
  email: 'aneeshsharma1024@gmail.com',
  phone: '+91 72067 34591',
  resume: '/pdf/Aneesh_2026.pdf',
  domain: 'https://aneesh-sharma.me',
  bio: [
    "I am Aneesh Sharma, a dreamy software engineer with an interest in building cool stuff: backend systems, CLI tools, and smooth animated frontends. I started learning to code in college after choosing Engineering (only to not get into agriculture like my family lol). I discovered this stuff was really fun. Before AI came along, I built a lot of stuff and learned a lot about software as well as hardware. Everything I built took time. I started like everyone else with YouTube tutorials and eventually ended up on documentation sites. Now with AI, I try stuff I never really attempted before.",
    "In my job I work with React, React Native, Next.js, Node.js, PostgreSQL, basically the whole JS family. Outside of work I personally enjoy Python and Rust. Python because I want to build Jarvis one day, and Rust because I want crazy fast performance. I'm also trying to learn RAG systems because I need to automate my life.",
    "When I'm not coding or socializing, you can find me playing chess, reading manhwas, or drawing. I like socializing, though it's quite draining for me, but being with people I can laugh and relax with is fun. In my career I want to go to new places, meet new people, learn all this crazy stuff, and explore the world.",
  ],
};

/* ------------------------------------------------------------------- links */

export const links = {
  github: 'https://github.com/jiffyaneesh',
  githubRepos: 'https://github.com/jiffyaneesh?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/helloaneesh',
  twitter: 'https://x.com/aneeshdev03',
  email: 'mailto:aneeshsharma1024@gmail.com',
};

/* --------------------------------------------------------------- socials UI */

export type SocialLink = { label: string; handle: string; href: string };

export const socials: SocialLink[] = [
  { label: 'GitHub', handle: 'jiffyaneesh', href: links.github },
  { label: 'LinkedIn', handle: 'in/helloaneesh', href: links.linkedin },
  { label: 'Twitter', handle: '@aneeshdev03', href: links.twitter },
  { label: 'Email', handle: personal.email, href: links.email },
];

/* ---------------------------------------------------------------- projects */

export type Project = {
  title: string;
  year: string;
  description: string;
  tags: string[];
  github: string;
  live: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: 'Folio',
    year: '2025',
    description:
      'Browser-based PDF reader with note-taking built in, highly optimized, built with Svelte 5, SvelteKit, PDF.js, IndexedDB, can load 1000 pages without any lag or performance issue even on low end device.',
    tags: ['Svelte 5', 'SvelteKit', 'PDF.js', 'IndexedDB', 'Vite'],
    github: 'https://github.com/jiffyaneesh/folio',
    live: 'https://folioapp.pages.dev/',
    image: FolioPreview,
  },
  {
    title: 'AI-Gen',
    year: '2025',
    description:
      'A standalone AI-powered CLI tool that generates complete project folder structures from natural language prompts. Scaffolds projects instantly with zero setup, powered by Google Gemini AI and shipped as a cross-platform executable.',
    tags: ['Python', 'CLI', 'Gemini AI', 'React', 'Vite', 'Tailwind'],
    github: 'https://github.com/jiffyaneesh/ai-structure-gen',
    live: 'https://ai-structure-gen.vercel.app/',
    image: AiGenPreview,
  },
  {
    title: 'RepoSage',
    year: '2025',
    description:
      'Event-driven AI system that analyzes GitHub repository events and detects engineering risks such as large commits and architectural drift. A serverless Fastify API on Vercel ingests webhooks in under 100ms and queues jobs to Redis via BullMQ, while distributed AI workers on Azure store runs in Postgres and power a Next.js dashboard.',
    tags: ['Fastify', 'Next.js', 'Redis', 'BullMQ', 'Postgres', 'Azure', 'AI'],
    github: 'https://github.com/jiffyaneesh/reposage',
    live: 'https://reposage-web.vercel.app/',
    image: Traceon,
  },
  {
    title: 'tidyai',
    year: '2026',
    description:
      'BYOK AI study workspace pairing SSE streaming chat with a live BlockNote Postgres block-tree notebook that auto-updates via validated note-ops. Includes Web, Notes, and Practice modes backed by tsvector/pgvector retrieval, server-side FSRS spaced-repetition flashcards, and a client-side Web Crypto key vault.',
    tags: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'pgvector', 'Docker'],
    github: 'https://github.com/jiffyaneesh/tidyai',
    live: 'https://tidyai.onrender.com',
    image: TidyAiPreview,
  },
  {
    title: 'Repeto',
    year: '2025',
    description:
      'Leetcode POTD email sender, custom time, no friction, no signup, built with Hono, React, Supabase, Cloudflare Workers. Real production tool with over 100 users.',
    tags: ['Hono', 'React', 'Supabase', 'Cloudflare Workers', 'Cron'],
    github: 'https://github.com/jiffyaneesh/repeto',
    live: 'https://repeto.dev',
    image: RepetoPreview,
  },
  {
    title: 'CryptoPulse',
    year: '2026',
    description:
      'Real-time streaming anomaly detection engine executing online ML inference (Half-Space Trees & Rolling Z-Score via River) on live crypto ticker streams. Built with FastAPI, asyncio queues, WebSockets, and aiosqlite WAL persistence, serving live anomaly alerts to a React dashboard.',
    tags: ['FastAPI', 'Python', 'River', 'WebSockets', 'React', 'Docker', 'SQLite'],
    github: 'https://github.com/jiffyaneesh/cryptopulse',
    live: 'https://cryptopulse1.vercel.app/',
    image: CryptoPreview,
  },
];

/* -------------------------------------------------------------- open source */

/** The few lines of a diff worth showing. Keep each side to three lines or so. */
export type Patch = { file: string; removed: string[]; added: string[] };

export type OpenSourceContribution = {
  repo: string;
  number: number;
  title: string;
  summary: string;
  url: string;
  language: string;
  status: 'merged' | 'open';
  date: string;
  additions: number;
  deletions: number;
  filesChanged: number;
  /** Head branch of the PR, shown on the draggable merge rail. */
  branch: string;
  /**
   * What the stage shows. For a new PR, paste the key lines as a `Patch`; the
   * named scenes are hand-drawn one-offs in `BugScene.tsx`.
   */
  scene: Patch | 'notification' | 'headless';
  /** Captions for that scene without and with the fix. */
  before: string;
  after: string;
};

/**
 * Merged upstream pull requests to open source projects.
 * Ordered newest first so recent work surfaces at the top.
 */
export const openSourceContributions: OpenSourceContribution[] = [
  {
    repo: 'zed-industries/gpui',
    number: 867,
    title: "Give Zed's Linux notifications their icon back",
    summary:
      'GPUI, the UI framework behind Zed, dropped the app identifier before sending a notification. I stored it and passed it along as the desktop-entry hint, so Linux can find the right .desktop file. Unit tests cover the hint.',
    url: 'https://github.com/zed-industries/gpui/pull/867',
    language: 'Rust',
    status: 'merged',
    date: 'Dec 2026',
    additions: 71,
    deletions: 18,
    filesChanged: 3,
    branch: 'fix/linux-notification-desktop-entry',
    scene: 'notification',
    before: 'Before: a generic icon, filed under "Other".',
    after: 'After: the Zed icon, grouped under Zed.',
  },
  {
    repo: 'browser-use/browser-use',
    number: 5475,
    title: 'Make headless mode listen to its own setting',
    summary:
      'BROWSER_USE_HEADLESS did nothing when you used the library directly. BrowserProfile now reads it as the default, an explicit headless argument still wins, and leaving it unset still falls back to display detection.',
    url: 'https://github.com/browser-use/browser-use/pull/5475',
    language: 'Python',
    status: 'merged',
    date: 'Aug 2026',
    additions: 114,
    deletions: 110,
    filesChanged: 2,
    branch: 'fix/issue-5420-honor-browser-use-headless',
    scene: 'headless',
    before: 'Before: headless is on, but a browser window opens anyway.',
    after: 'After: same command, no window.',
  },
];

/* -------------------------------------------------------------- experience */

/**
 * Current tenure (single role for now).
 *
 * Asset slots — drop under `src/assets/image/experience/`, then import:
 * - `scene` — wide cinematic still (~2100×900 / 21:9 webp).
 * - `mark`  — company logo / monogram (mono SVG or webp, ~200–400px).
 * `null` → labeled placeholder in the UI.
 *
 * Multi-role filmstrip: `_backup/ExperienceFilmstrip.tsx` (restore later).
 */
export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  description: string;
  scene: string | null;
  mark: string | null;
  sceneHint: string;
  markHint: string;
};

export const experiences: Experience[] = [
  {
    company: 'Resiliencesoft',
    role: 'Software Development Engineer',
    period: 'Feb 2025 - Present',
    location: 'Remote · India',
    current: true,
    description:
      'Architecting fault-tolerant, cloud-native systems at scale: shipping event-driven microservices, driving observability-first design, and turning ambiguous specs into resilient, low-latency infrastructure that just refuses to fall over.',
    scene: null,
    mark: ResiliencesoftMark,
    sceneHint:
      'Wide desk still (~16:10 webp). Monitors / terminal glow / office corner, muted so type above stays readable.',
    markHint:
      'Resiliencesoft wordmark or glyph. Prefer transparent PNG/SVG (black-backed webp shows a plate).',
  },
];

/* ------------------------------------------------------------------ skills */

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Vue.js', 'Tailwind'],
  },
  { title: 'Mobile', items: ['React Native', 'Expo'] },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'NestJS', 'Python', 'Django', 'Flask', 'Rust'],
  },
  { title: 'Data', items: ['MongoDB', 'PostgreSQL', 'Firestore'] },
  { title: 'Cloud', items: ['AWS', 'Docker', 'Azure'] },
];

/* -------------------------------------------------------------- now playing */

export const nowPlaying = {
  track: "We Don't Talk Anymore",
  artist: 'Charlie Puth feat. Selena Gomez',
  href: 'https://open.spotify.com/',
  isPlaying: false,
};
