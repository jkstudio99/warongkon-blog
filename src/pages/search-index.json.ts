import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { getPostBeat } from "../utils/blog";

export const prerender = true;

export const GET: APIRoute = async () => {
	const posts = (await getCollection("blog")).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);

	const docs = posts.map((post) => ({
		s: post.slug,
		t: post.data.title,
		d: post.data.description || "",
		g: post.data.tags || [],
		b: getPostBeat(post).label,
		y: post.data.pubDate.getFullYear(),
	}));

	return new Response(JSON.stringify(docs), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
};
