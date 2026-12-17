import type { CaseStudyItem, ShowcaseItem, WorkEntry } from './case-study-types';
import { lunioLife, lunioTaiwan } from './cases/lunio';
import { agenticDelivery, designSystem } from './cases/ai-systems';
import { dashDiet, gofit, umind } from './cases/health';
import { desketTicketwise, dropstock } from './cases/platforms';

import { creativeWork } from './cases/creative';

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

export const MULTIDISCIPLINARY_SHOWCASE: ShowcaseItem[] = creativeWork;

export const HOME_SELECTED_WORKS: CaseStudyItem[] = CASE_STUDIES.slice(0, 4);

export const ALL_WORKS: WorkEntry[] = [...CASE_STUDIES, ...MULTIDISCIPLINARY_SHOWCASE];

export function getWorkBySlug(slug: string): WorkEntry | undefined {
  return ALL_WORKS.find((item) => item.slug === slug);
}
