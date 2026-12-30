import { CASE_STUDIES, HOME_SELECTED_WORKS } from "@src/data/works";
import { slugify } from "@src/utils";

// Which case studies to show under an article, by article tag. First match ranks highest.
const WORKS_BY_TAG: Record<string, string[]> = {
	fintech: ["baan-sairung"],
	"design-system": ["loopio-design-system", "lunio-design-system"],
	figma: ["loopio-design-system", "lunio-design-system", "agentic-design-delivery"],
	cro: ["research-first-cro", "loop"],
	"ux-research": ["research-first-cro", "loop"],
	"e-commerce": ["lunio-taiwan-ecommerce", "research-first-cro"],
	workflow: ["work-os", "loop", "agentic-design-delivery"],
	"ai-automation": ["agentic-design-delivery", "work-os"],
	"design-handoff": ["work-os", "agentic-design-delivery"],
	ai: ["agentic-design-delivery", "work-os"],
	"ai-agents": ["agentic-design-delivery", "work-os"],
};

export function getRelatedWorks(tags: string[] = [], limit = 3) {
	const scores = new Map<string, number>();
	for (const tag of tags) {
		(WORKS_BY_TAG[slugify(tag)] || []).forEach((slug, rank) => {
			scores.set(slug, (scores.get(slug) || 0) + 3 - rank);
		});
	}
	const matched = [...scores.entries()].sort((a, b) => b[1] - a[1]).map(([slug]) => slug);
	const slugs = [...new Set([...matched, ...HOME_SELECTED_WORKS.map((work) => work.slug)])];
	return slugs
		.map((slug) => CASE_STUDIES.find((work) => work.slug === slug))
		.filter((work) => work !== undefined)
		.slice(0, limit);
}
