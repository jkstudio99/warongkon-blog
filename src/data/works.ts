import type { CaseStudyItem, ShowcaseItem, WorkEntry } from './case-study-types';
import { lunioLife, lunioTaiwan } from './cases/lunio';
import { agenticDelivery, designSystem } from './cases/ai-systems';
import { dashDiet, gofit, umind } from './cases/health';
import { desketTicketwise, dropstock } from './cases/platforms';

import pulseCover from '@src/assets/portfolio/VlcdPHlyPLqVxdy4eooibAkn0Q.webp';
import pulseGallery1 from '@src/assets/portfolio/4cEU8nJlPFKcoTGKU24PFY1tfrQ.png';
import pulseGallery2 from '@src/assets/portfolio/bhCntsRsM9DKLVq1GjaDoqMybs.png';
import pulseGallery3 from '@src/assets/portfolio/XVN9XDWf0pEt0xIhEVMcOJGo0.png';
import pulseGallery4 from '@src/assets/portfolio/YLOF2QAhJXXfJ0hz6mEmc6stz4.png';

import liceriaCover from '@src/assets/portfolio/UhecFaYYoeqaAYPwwV8bR8KfGY.png';
import liceriaGallery1 from '@src/assets/portfolio/PWlyB0WC8hjUvh9zLQSo695ITA.png';
import liceriaGallery2 from '@src/assets/portfolio/o1AbTOWebxleiq6tsqfNKB0FGv8.png';
import liceriaGallery3 from '@src/assets/portfolio/VCAAWkZtcl2GXOF6DEFrYwlyHo.png';
import liceriaGallery4 from '@src/assets/portfolio/IrSMVZzQqJHisGsBrtV3ncaPIvc.png';

import nomadCover from '@src/assets/portfolio/BRfnLsIGdoenHmMP306FNcQow.png';
import nomadGallery1 from '@src/assets/portfolio/dPKt02FOooDz6W76IbbUc5jHieI.png';
import nomadGallery2 from '@src/assets/portfolio/0AFRnzXjfCnd4jkM8Gt5dthIXA.png';
import nomadGallery3 from '@src/assets/portfolio/DQihWtx3ElWyNx9WTR6zWzxwKA.png';
import nomadGallery4 from '@src/assets/portfolio/N2DqCWd2Dyx1WY7ma6LHXlsVco.png';

export type { CaseStudyItem, ShowcaseItem, WorkEntry } from './case-study-types';

/** Software, AI and product work first. The first four also appear on the home page. */
export const CASE_STUDIES: CaseStudyItem[] = [
  lunioTaiwan,
  agenticDelivery,
  designSystem,
  gofit,
  dashDiet,
  umind,
  dropstock,
  desketTicketwise,
  lunioLife,
];

export const MULTIDISCIPLINARY_SHOWCASE: ShowcaseItem[] = [
  {
    kind: 'showcase',
    slug: 'pulse-festival',
    title: 'Pulse Festival: event poster series',
    summary: 'Event posters for an electronic music festival, built on neon contrast, stacked type and a raw visual system.',
    category: 'Poster & Brand Visuals',
    categories: ['Graphic & Creative'],
    year: '2024',
    role: 'Graphic Designer',
    client: 'Pulse Festival',
    tools: 'Canva, Illustrator & Photoshop',
    tags: ['Poster', 'Typography'],
    thumbnail: pulseCover,
    thumbnailAlt: 'Pulse Festival event poster series cover',
    coverImage: pulseCover,
    brief: 'Give a festival a look that feels torn from a street wall and stays recognisable across a series.',
    approach: 'Overlapping headline stacks and two neon colours on charcoal hold the posters together as one family.',
    gallery: [pulseGallery1, pulseGallery2, pulseGallery3, pulseGallery4].map((src, i) => ({ src, alt: `Pulse Festival poster series, image ${i + 1}` })),
  },
  {
    kind: 'showcase',
    slug: 'liceria-co',
    title: 'Liceria & Co: organic food brand identity',
    summary: 'A calm identity for an organic food brand, with earthy colours, clean type and simple packaging.',
    category: 'Brand Identity & Packaging',
    categories: ['Graphic & Creative'],
    year: '2024',
    role: 'Brand Designer',
    client: 'Liceria & Co',
    tools: 'Canva, Illustrator & Photoshop',
    tags: ['Branding', 'Packaging'],
    thumbnail: liceriaCover,
    thumbnailAlt: 'Liceria & Co organic food brand identity cover',
    coverImage: liceriaCover,
    brief: 'Create a warm, sustainable look without the hand-drawn style common to organic brands.',
    approach: 'Two crossing leaf shapes form the mark. Forest green, cream and wheat carry it across the packaging.',
    gallery: [liceriaGallery1, liceriaGallery2, liceriaGallery3, liceriaGallery4].map((src, i) => ({ src, alt: `Liceria & Co brand identity, image ${i + 1}` })),
  },
  {
    kind: 'showcase',
    slug: 'nomad-reel',
    title: 'Nomad: travel edit reel',
    summary: 'A 90-second travel montage with colour grading, kinetic text and layered ambient sound.',
    category: 'Video Editing & Motion',
    categories: ['Graphic & Creative'],
    year: '2025',
    role: 'Video Editor',
    client: 'Personal project',
    tools: 'CapCut, GoPro, Color Grading',
    tags: ['Video', 'Motion'],
    thumbnail: nomadCover,
    thumbnailAlt: 'Nomad travel edit reel cover',
    coverImage: nomadCover,
    brief: 'Join three places with different moods, Japan, Morocco and Portugal, in one short reel.',
    approach: 'Each place has its own colour grade and rhythm, with ambient sound linking the sections.',
    gallery: [nomadGallery1, nomadGallery2, nomadGallery3, nomadGallery4].map((src, i) => ({ src, alt: `Nomad travel reel, frame ${i + 1}` })),
  },
];

export const HOME_SELECTED_WORKS: CaseStudyItem[] = CASE_STUDIES.slice(0, 4);

export const ALL_WORKS: WorkEntry[] = [...CASE_STUDIES, ...MULTIDISCIPLINARY_SHOWCASE];

export function getWorkBySlug(slug: string): WorkEntry | undefined {
  return ALL_WORKS.find((item) => item.slug === slug);
}
