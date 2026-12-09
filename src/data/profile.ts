export const SITE_URL = 'https://jittiponpannak.github.io';
export const BIRTH_DATE = '2005-04-01';
export const AVATAR_PATH = 'assets/jittipon_rsu.jpg';
export const GODOT_URL = 'https://godotengine.org/';

export const CONTACT = {
  email: {
    href: 'mailto:jittiponpannak@gmail.com',
    display: 'jittiponpannak@gmail.com',
  },
} as const;

export interface TechStackItem {
  name: string;
  icon?: string;
  iconFit?: 'cover' | 'contain';
}

export interface TechStackRow {
  langs: TechStackItem[];
  frameworks: TechStackItem[];
}

export interface TechStackCardData {
  id: 'manual' | 'ai';
  rows: TechStackRow[];
}

export const TECH_STACKS: TechStackCardData[] = [
  {
    id: 'manual',
    rows: [
      {
        langs: [
          { name: 'TypeScript', icon: 'assets/ext/Typescript.svg', iconFit: 'cover' },
          { name: 'JavaScript', icon: 'assets/ext/JavaScript.png', iconFit: 'cover' },
        ],
        frameworks: [{ name: 'Next.js', icon: 'assets/ext/Nextjs.svg', iconFit: 'contain' }],
      },
      {
        langs: [{ name: 'Dart', icon: 'assets/ext/Dart.svg', iconFit: 'contain' }],
        frameworks: [{ name: 'Flutter', icon: 'assets/ext/flutter.svg', iconFit: 'contain' }],
      },
    ],
  },
  {
    id: 'ai',
    rows: [
      {
        langs: [{ name: 'Python', icon: 'assets/ext/python.svg', iconFit: 'contain' }],
        frameworks: [{ name: 'PySide6' }],
      },
      {
        langs: [{ name: 'Rust', icon: 'assets/ext/rust.svg', iconFit: 'contain' }],
        frameworks: [{ name: 'GPUI' }, { name: 'gpui-kit' }],
      },
    ],
  },
];

export type SkillId = 'software' | 'mobile' | 'web' | 'lineoa' | 'iot' | 'blockchain';

export interface SkillEntry {
  id: SkillId;
  title: string;
}

export const SKILLS: SkillEntry[] = [
  { id: 'software', title: 'Software Development' },
  { id: 'mobile', title: 'Mobile Development' },
  { id: 'web', title: 'Web Development' },
  { id: 'lineoa', title: 'Line OA' },
  { id: 'iot', title: 'IoT / Arduino' },
  { id: 'blockchain', title: 'Blockchain / Solidity' },
];

export type SkillMarqueeRowId = 'languages' | 'frameworks' | 'platforms';

export interface SkillMarqueeItem {
  name: string;
  icon: string;
  kind: 'icon' | 'wordmark';
  iconFit?: 'cover' | 'contain';
  logoSize?: 'sm' | 'md';
}

export interface SkillMarqueeRow {
  id: SkillMarqueeRowId;
  reverse?: boolean;
  items: SkillMarqueeItem[];
}

export const SKILL_MARQUEE_ROWS: SkillMarqueeRow[] = [
  {
    id: 'languages',
    items: [
      { name: 'TypeScript', icon: 'assets/ext/Typescript.svg', kind: 'icon', iconFit: 'cover' },
      { name: 'JavaScript', icon: 'assets/ext/JavaScript.png', kind: 'icon', iconFit: 'cover' },
      { name: 'Dart', icon: 'assets/ext/Dart.svg', kind: 'icon', iconFit: 'contain' },
      { name: 'Python', icon: 'assets/ext/python.svg', kind: 'icon', iconFit: 'contain' },
      { name: 'Rust', icon: 'assets/ext/rust.svg', kind: 'icon', iconFit: 'contain' },
      { name: 'Solidity', icon: 'assets/ext/solidity.svg', kind: 'icon', iconFit: 'contain' },
    ],
  },
  {
    id: 'frameworks',
    reverse: true,
    items: [
      { name: 'Astro', icon: 'assets/ext/astrojs.png', kind: 'icon', iconFit: 'contain' },
      { name: 'Flutter', icon: 'assets/ext/flutter.svg', kind: 'icon', iconFit: 'contain' },
      { name: 'NumPy', icon: 'assets/ext/NumPy.svg', kind: 'wordmark', logoSize: 'md' },
      { name: 'Pandas', icon: 'assets/ext/Pandas.svg', kind: 'wordmark', logoSize: 'md' },
    ],
  },
  {
    id: 'platforms',
    items: [
      { name: 'Next.js', icon: 'assets/ext/Nextjs.svg', kind: 'wordmark', logoSize: 'sm' },
      { name: 'Node.js', icon: 'assets/ext/nodejs.svg', kind: 'icon', iconFit: 'contain' },
      { name: 'Cloudflare Workers', icon: 'assets/ext/Cloudflare-Workers.svg', kind: 'wordmark', logoSize: 'md' },
      { name: 'Vercel', icon: 'assets/ext/Vercel.svg', kind: 'wordmark', logoSize: 'sm' },
      { name: 'Docker', icon: 'assets/ext/docker.svg', kind: 'icon', iconFit: 'contain' },
      { name: 'n8n', icon: 'assets/ext/n8n.svg', kind: 'wordmark', logoSize: 'md' },
      { name: 'Keystatic', icon: 'assets/ext/keystatic.png', kind: 'icon', iconFit: 'contain' },
      { name: 'Godot', icon: 'assets/ext/Godot.png', kind: 'wordmark', logoSize: 'md' },
    ],
  },
];

export type ProjectFilterId = 'all' | 'dart' | 'rust' | 'python';

export const PROJECT_FILTERS: { id: ProjectFilterId; label?: string }[] = [
  { id: 'all' },
  { id: 'dart', label: 'Dart' },
  { id: 'rust', label: 'Rust' },
  { id: 'python', label: 'Python' },
];

export type ProjectId = 'vibepdf' | 'kaizervibe' | 'docs4agent' | 'colorlay';

export interface ProjectIcon {
  src: string;
  alt: string;
}

export interface ProjectBadge {
  label: string;
  outline: boolean;
}

export interface ProjectImageItem {
  key: string;
  src: string;
}

export interface ProjectEntry {
  id: ProjectId;
  lang: Exclude<ProjectFilterId, 'all'>;
  title: string;
  githubUrl: string;
  icons: ProjectIcon[];
  mediaType: 'dual-portrait' | 'switchable' | 'contain';
  images: ProjectImageItem[];
  badges: ProjectBadge[];
}

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'vibepdf',
    lang: 'dart',
    title: 'VibeQuickPDF',
    githubUrl: 'https://github.com/JittiponPannak/VibeQuickPDF',
    icons: [{ src: 'assets/vibe-pdf-icon.png', alt: 'VibeQuickPDF icon' }],
    mediaType: 'dual-portrait',
    images: [
      { key: '0', src: 'assets/vibe-pdf-home-0.png' },
      { key: '1', src: 'assets/vibe-pdf-home-1.png' },
    ],
    badges: [
      { label: 'Dart + Flutter', outline: false },
      { label: 'Hobby Project', outline: true },
    ],
  },
  {
    id: 'kaizervibe',
    lang: 'rust',
    title: 'KaizerVibe & KaizerVault',
    githubUrl: 'https://github.com/JittiponPannak/KaizerVibe',
    icons: [
      { src: 'assets/kaizer-vibe.svg', alt: 'KaizerVibe icon' },
      { src: 'assets/kaizer-vault.svg', alt: 'KaizerVault icon' },
    ],
    mediaType: 'switchable',
    images: [
      { key: 'main', src: 'assets/kaizer-vibe-main-window.webp' },
      { key: 'splash', src: 'assets/kaizer-vibe-splash.svg' },
    ],
    badges: [
      { label: 'Rust + gpui-kit + wgpu', outline: false },
      { label: 'Hobby Project', outline: true },
    ],
  },
  {
    id: 'docs4agent',
    lang: 'rust',
    title: 'docs-4-agent',
    githubUrl: 'https://github.com/JittiponPannak/docs-4-agent',
    icons: [{ src: 'assets/docs-4-agent-icon.svg', alt: 'docs-4-agent icon' }],
    mediaType: 'contain',
    images: [{ key: 'main', src: 'assets/docs-4-agent-main.png' }],
    badges: [
      { label: 'Rust + GPUI', outline: false },
      { label: 'Hobby Project', outline: true },
    ],
  },
  {
    id: 'colorlay',
    lang: 'python',
    title: 'Colorlay Studio',
    githubUrl: 'https://github.com/JittiponPannak/Colorlay-Studio',
    icons: [],
    mediaType: 'switchable',
    images: [
      { key: 'main', src: 'assets/colorlay-main-window.png' },
      { key: 'diff', src: 'assets/colorlay-difference.png' },
    ],
    badges: [
      { label: 'Python + PySide6', outline: false },
      { label: 'Internship Project', outline: true },
    ],
  },
];

export type AiModelId = 'vibe' | 'gemini' | 'claude';

export interface AiModelEntry {
  id: AiModelId;
  title: string;
}

export const AI_MODELS: AiModelEntry[] = [
  { id: 'vibe', title: 'Gemini 3.1 Pro & Flash 3.8' },
  { id: 'gemini', title: 'Gemini 4 Hydrogen & Neon' },
  { id: 'claude', title: 'Claude Opus 5.5 - 5.6 & Sonnet 5.5 - 5.6' },
];

export type EducationStageId = 'primary' | 'secondary' | 'bachelor';

export interface EducationStageEntry {
  id: EducationStageId;
  hasDetail: boolean;
  isCurrent: boolean;
}

export const EDUCATION_STAGES: EducationStageEntry[] = [
  { id: 'primary', hasDetail: false, isCurrent: false },
  { id: 'secondary', hasDetail: true, isCurrent: false },
  { id: 'bachelor', hasDetail: true, isCurrent: true },
];
