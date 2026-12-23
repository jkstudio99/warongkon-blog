import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { isNewsPost } from "../newsRule";
import { CASE_STUDIES } from "../data/works";

function escapeXml(value: string): string {
	return value
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}

export const GET: APIRoute = async ({ site }) => {
	const siteOrigin = (site ? site.toString() : "https://warongkon.dev").replace(/\/+$/, "");
	const posts = (await getCollection("blog", ({ id }) => !isNewsPost(id))).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);

	const latestPostDate =
		posts.length > 0
			? (posts[0].data.updatedDate || posts[0].data.pubDate).toISOString()
			: new Date().toISOString();

	const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [
		{ loc: `${siteOrigin}/`, lastmod: latestPostDate, changefreq: "daily", priority: "1.0" },
		{ loc: `${siteOrigin}/works/`, lastmod: latestPostDate, changefreq: "weekly", priority: "0.8" },
		...CASE_STUDIES.map((study) => ({
			loc: `${siteOrigin}/works/${study.slug}/`,
			lastmod: latestPostDate,
			changefreq: "monthly",
			priority: "0.8",
		})),

		{ loc: `${siteOrigin}/posts/`, lastmod: latestPostDate, changefreq: "daily", priority: "0.9" },
		{ loc: `${siteOrigin}/about/`, lastmod: latestPostDate, changefreq: "monthly", priority: "0.8" },
		{ loc: `${siteOrigin}/projects/`, lastmod: latestPostDate, changefreq: "monthly", priority: "0.8" },
	];

	for (const post of posts) {
		const postDate = (post.data.updatedDate || post.data.pubDate).toISOString();
		urls.push({
			loc: `${siteOrigin}/${post.slug}/`,
			lastmod: postDate,
			changefreq: "monthly",
			priority: "0.9",
		});
	}

	const xml = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		...urls.map(
			(u) =>
				`  <url><loc>${escapeXml(u.loc)}</loc><lastmod>${u.lastmod}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
		),
		"</urlset>",
		"",
	].join("\n");

	return new Response(xml, {
		status: 200,
		headers: { "Content-Type": "application/xml; charset=utf-8" },
	});
};
