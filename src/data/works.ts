import type { CaseStudyItem, ShowcaseItem, WorkEntry } from './case-study-types';
import { researchFirst } from './cases/research-first';
import { lunioLife, lunioTaiwan } from './cases/lunio';
import { agenticDelivery, designSystem } from './cases/ai-systems';
import { dashDiet, gofit, umind } from './cases/health';
import { desketTicketwise, dropstock } from './cases/platforms';

import { conceptWork } from './cases/concepts';
import { creativeWork } from './cases/creative';

export type { CaseStudyItem, ShowcaseItem, WorkEntry } from './case-study-types';

/** The first featured case leads the work grid. */
export const CASE_STUDIES: CaseStudyItem[] = [
  designSystem,
  researchFirst,
  lunioTaiwan,
  lunioLife,
  agenticDelivery,
  gofit,
  dashDiet,
  umind,
  dropstock,
  desketTicketwise,
];

export const MULTIDISCIPLINARY_SHOWCASE: ShowcaseItem[] = creativeWork;

export const CONCEPT_REBUILDS: ShowcaseItem[] = conceptWork;

export const HOME_SELECTED_WORKS: CaseStudyItem[] = [designSystem, lunioTaiwan, agenticDelivery, gofit];

export const ALL_WORKS: WorkEntry[] = [...CASE_STUDIES, ...MULTIDISCIPLINARY_SHOWCASE, ...CONCEPT_REBUILDS];

export function getWorkBySlug(slug: string): WorkEntry | undefined {
  return ALL_WORKS.find((item) => item.slug === slug);
}
