import type { CollectionEntry } from "astro:content";
import { slugify } from "../utils";

export type BlogPost = CollectionEntry<"blog">;

export interface EditorialBeat {
	id: "global-ai" | "hardware-infra" | "thailand-sea" | "games-consumer" | "ux-ui" | "engineering";
	label: string;
	thaiLabel: string;
	href: string;
	description: string;
}

export const EDITORIAL_BEATS: EditorialBeat[] = [
	{
		id: "global-ai",
		label: "Global AI",
		thaiLabel: "AI ระดับโลก",
		href: "/tags/ai/",
		description: "Frontier models, AI agents, safety & research breakthroughs",
	},
	{
		id: "hardware-infra",
		label: "Hardware & Infra",
		thaiLabel: "ฮาร์ดแวร์และอินฟราฯ",
		href: "/tags/hardware/",
		description: "AI silicon, GPUs, data centers & cloud infrastructure",
	},
	{
		id: "thailand-sea",
		label: "Thailand & SEA",
		thaiLabel: "เทคโนโลยีไทยและอาเซียน",
		href: "/tags/thailand/",
		description: "Regional startups, digital policy & Southeast Asia tech",
	},
	{
		id: "games-consumer",
		label: "Games & Consumer",
		thaiLabel: "เกมและคอนซูเมอร์เทค",
		href: "/tags/games/",
		description: "Consoles, spatial computing, gaming industry & devices",
	},
];

export const ENGINEERING_BEAT: EditorialBeat = {
	id: "engineering",
	label: "Engineering",
	thaiLabel: "วิศวกรรมซอฟต์แวร์",
	href: "/tags/architecture/",
	description: "Software architecture, .NET, web frontend & system design",
};

export const UX_BEAT: EditorialBeat = {
	id: "ux-ui",
	label: "UX/UI",
	thaiLabel: "ออกแบบ UX/UI",
	href: "/tags/ux-ui/",
	description: "UX research, CRO, product design & design systems",
};

const UX_TAG_SLUGS = new Set([
	"ux-ui",
	"ux-research",
	"ux-writing",
	"product-design",
	"design-system",
	"cro",
	"figma",
	"design-handoff",
]);

export const BLOG_TOPIC_LINKS = [
	{ label: "UX/UI", href: "/tags/ux-ui/" },
	{ label: "Global AI", href: "/tags/ai/" },
	{ label: "Hardware & Infra", href: "/tags/hardware/" },
	{ label: "Thailand & SEA", href: "/tags/thailand/" },
	{ label: "Games & Consumer", href: "/tags/games/" },
	{ label: "Architecture", href: "/tags/architecture/" },
	{ label: ".NET & C#", href: "/tags/dotnet/" },
	{ label: "Cloud", href: "/tags/cloud/" },
];

export function getPostBeat(post: BlogPost): EditorialBeat {
	const slug = post.slug.toLowerCase();
	if (slug.includes("global-ai")) return EDITORIAL_BEATS[0];
	if (slug.includes("hardware-infra")) return EDITORIAL_BEATS[1];
	if (slug.includes("thailand-sea") || slug.includes("sea-ai")) return EDITORIAL_BEATS[2];
	if (slug.includes("games-consumer")) return EDITORIAL_BEATS[3];

	const normalizedTags = (post.data.tags || []).map((t) => slugify(t));
	if (normalizedTags.some((t) => UX_TAG_SLUGS.has(t))) return UX_BEAT;
	if (normalizedTags.some((t) => t === "ai" || t === "global-ai" || t === "openai" || t === "anthropic")) {
		return EDITORIAL_BEATS[0];
	}
	if (normalizedTags.some((t) => t === "hardware" || t === "infrastructure" || t === "nvidia" || t === "data-center")) {
		return EDITORIAL_BEATS[1];
	}
	if (normalizedTags.some((t) => t === "thailand" || t === "sea" || t === "singapore" || t === "sea-ecosystem")) {
		return EDITORIAL_BEATS[2];
	}
	if (normalizedTags.some((t) => t === "games" || t === "consumer" || t === "xbox" || t === "steam")) {
		return EDITORIAL_BEATS[3];
	}

	return ENGINEERING_BEAT;
}

export function getReadingTimeMinutes(body?: string): number {
	const raw = body || "";
	return Math.max(1, Math.ceil(raw.length / 900));
}

export function selectBeatShowcases(
	allPosts: BlogPost[],
	excludeSlugs: Set<string>,
	countPerBeat = 3
): Array<{ beat: EditorialBeat; posts: BlogPost[] }> {
	return EDITORIAL_BEATS.map((beat) => {
		const matching = allPosts.filter((post) => getPostBeat(post).id === beat.id);
		const fresh = matching.filter((post) => !excludeSlugs.has(post.slug));
		const chosen = fresh.length >= countPerBeat ? fresh.slice(0, countPerBeat) : matching.slice(0, countPerBeat);
		return { beat, posts: chosen };
	});
}
