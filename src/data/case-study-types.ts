import type { ImageMetadata } from 'astro';

export const WORK_CATEGORIES = [
  'Software Product',
  'AI & Automation',
  'E-commerce',
  'Design System',
  'UX/UI & Mobile',
  'Graphic & Creative',
] as const;

export type WorkCategory = (typeof WORK_CATEGORIES)[number];

export interface CaseImage {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export interface AgentDiagramData {
  title: string;
  input: string[];
  agent: string[];
  review: string[];
  output: string[];
  tools: string[];
  knowledge: string[];
  feedback: string;
}

export type CaseBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[]; ordered?: boolean }
  | { type: 'callout'; label: string; text: string }
  | { type: 'note'; text: string }
  | { type: 'stats'; items: { value: string; label: string }[]; source: string }
  | { type: 'cards'; items: { title: string; text: string }[] }
  | { type: 'steps'; items: { title: string; text?: string }[] }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] }
  | { type: 'images'; items: CaseImage[]; cols?: 1 | 2 }
  | { type: 'diagram'; data: AgentDiagramData };

export interface CaseSection {
  id: string;
  title: string;
  blocks: CaseBlock[];
}

export interface CaseStudyItem {
  kind: 'case-study';
  slug: string;
  shortTitle: string;
  title: string;
  summary: string;
  category: string;
  categories: WorkCategory[];
  featured: boolean;
  year: string;
  role: string;
  context: string;
  tools: string;
  tags: string[];
  team: string;
  liveUrl?: string;
  liveLabel?: string;
  cardBg: string;
  thumbnail: ImageMetadata;
  thumbnailAlt: string;
  coverImage: ImageMetadata;
  coverAlt: string;
  sections: CaseSection[];
  related: string[];
}

export interface ShowcaseItem {
  kind: 'showcase';
  slug: string;
  title: string;
  summary: string;
  category: string;
  categories: WorkCategory[];
  year: string;
  role: string;
  client: string;
  tools: string;
  tags: string[];
  thumbnail: ImageMetadata;
  thumbnailAlt: string;
  coverImage: ImageMetadata;
  brief: string;
  approach: string;
  gallery: CaseImage[];
  motion?: {
    src: string;
    seconds: number;
    description: string;
  };
}

export type WorkEntry = CaseStudyItem | ShowcaseItem;

/** Section titles of the shared 01-09 case study framework. */
export const FRAMEWORK = {
  overview: 'Project overview',
  discover: 'Discover & empathize',
  define: 'Define',
  ideate: 'Ideate',
  design: 'Design & prototype',
  cro: 'CRO: data-driven UX',
  validate: 'Validate & iterate',
  deliver: 'Implementation & delivery',
  outcome: 'Outcome & business impact',
  reflection: 'Contribution & reflection',
} as const;

export const section = (
  id: keyof typeof FRAMEWORK,
  blocks: CaseBlock[]
): CaseSection => ({ id, title: FRAMEWORK[id], blocks });
