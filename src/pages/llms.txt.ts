import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE_TITLE, SITE_TAGLINE, SITE_DESCRIPTION, SITE_AUTHOR } from "../consts";
import { ALL_WORKS } from "../data/works";
import { isNewsPost, isOwnArticle } from "../newsRule";

export const GET: APIRoute = async ({ site }) => {
	const siteOrigin = (site ? site.toString() : "https://warongkon.dev").replace(/\/+$/, "");
	const posts = (await getCollection("blog")).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);

	const ownPosts = posts.filter((p) => isOwnArticle(p.id));
	const recentPosts = posts.filter((p) => isNewsPost(p.id)).slice(0, 10);
	const engineeringPosts = posts
		.filter((p) => !isNewsPost(p.id) && !isOwnArticle(p.id))
		.filter((p) =>
			(p.data.tags || []).some((t) =>
				/software|architecture|c#|\.net|database|sql|docker|kubernetes|api|testing|devops|clean code/i.test(t)
			)
		)
		.slice(0, 20);

	const lines = [
		`# ${SITE_TITLE}`,
		"",
		`> ${SITE_TAGLINE}`,
		"",
		`${SITE_DESCRIPTION}`,
		"",
		"## Author (E-E-A-T Entity)",
		`- **Name**: ${SITE_AUTHOR.name} (warongkon / ${SITE_AUTHOR.alternateName})`,
		`- **Known As**: Warongkon Fukthongyoo, warongkon, วรงค์กรณ์ ฟักทองอยู่, วรงค์กร ฟักทองอยู่`,
		`- **Role**: ${SITE_AUTHOR.jobTitle}
		- **Location**: ${SITE_AUTHOR.location}
		- **Contact**: ${SITE_AUTHOR.email} | ${SITE_AUTHOR.phone}`,
		`- **Expertise**: ${SITE_AUTHOR.knowsAbout.join(", ")}`,
		`- **About URL**: ${SITE_AUTHOR.url}`,
		`- **GitHub**: ${SITE_AUTHOR.github}`,
		`- **LinkedIn**: ${SITE_AUTHOR.linkedin}`,
		"",
		"## Key Site Navigation & Endpoints",
		`- [Homepage](${siteOrigin}/): หน้าแรก Portfolio & Tech Blog รวม Selected Works และบทความล่าสุดของ Warongkon`,
		`- [Design Portfolio & Case Studies](${siteOrigin}/works/): คลังผลงานออกแบบ UI/UX, Case Studies และโปรเจกต์ดิจิทัล`,
		`- [All Blog Posts](${siteOrigin}/posts/): คลังบทความเทคโนโลยี AI และ Software Engineering ทั้งหมด (${posts.length} บทความ)`,
		`- [Topic Tags](${siteOrigin}/tags/): สารบัญหมวดหมู่และแท็กบทความทั้งหมด`,
		`- [Projects Portfolio](${siteOrigin}/projects/): ผลงานและโปรเจกต์ด้าน Software Engineering`,
		`- [About Warongkon](${siteOrigin}/about/): ประวัติ ประสบการณ์ และความเชี่ยวชาญของผู้เขียน`,
		`- [Full LLM Article Index](${siteOrigin}/llms-full.txt): ดัชนีบทความทั้งหมดพร้อมคำอธิบายฉบับเต็มสำหรับ AI/LLM`,
		`- [RSS Feed](${siteOrigin}/rss.xml): ฟีดบทความ XML ล่าสุด`,
		`- [Sitemap Index](${siteOrigin}/sitemap-index.xml): แผนผังเว็บไซต์ XML`,
		"",
		"## Featured Design Case Studies & Works",
		...ALL_WORKS.map(
			(work) => `- [${work.title}](${siteOrigin}/works/${work.slug}/): ${work.summary} (${work.category}, ${work.year})`
		),
		"",
		"## Articles on UX, Design Systems, CRO and AI in Design Work",
		...ownPosts.map(
			(post) =>
				`- [${post.data.title}](${siteOrigin}/${post.slug}/): ${post.data.answer?.text ?? post.data.description} (${post.data.pubDate.toISOString().slice(0, 10)})`
		),
		"",
		"## Core Topic Pillars",
		`- [Artificial Intelligence (AI & LLM)](${siteOrigin}/tags/ai/): ข่าวสาร AI ระดับโลก, Generative AI, AI Agents, World Models`,
		`- [Software Engineering & Architecture](${siteOrigin}/tags/architecture/): System Design, Clean Architecture, SOLID, C#, ASP.NET Core, Microservices`,
		`- [Hardware & Cloud Infrastructure](${siteOrigin}/tags/hardware/): Data Center, GPU/TPU/NPU, Cloud Computing, Liquid Cooling`,
		`- [Thailand & Southeast Asia Tech](${siteOrigin}/tags/thailand/): เทรนด์เทคโนโลยีไทยและอาเซียน (SEA), Digital Economy, Sovereign AI`,
		`- [Games & Consumer Tech](${siteOrigin}/tags/games/): วงการเกม, คอนโซล, Spatial Computing และอุปกรณ์อัจฉริยะ`,
		"",
		"## Featured Software Engineering & Architecture Deep-Dives",
		...engineeringPosts.map(
			(post) =>
				`- [${post.data.title}](${siteOrigin}/${post.slug}/): ${post.data.description} (${post.data.pubDate.toISOString().slice(0, 10)})`
		),
		"",
		"## Latest News",
		...recentPosts.map(
			(post) =>
				`- [${post.data.title}](${siteOrigin}/${post.slug}/): ${post.data.description} (${post.data.pubDate.toISOString().slice(0, 10)})`
		),
		"",
	];

	return new Response(lines.join("\n"), {
		status: 200,
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
