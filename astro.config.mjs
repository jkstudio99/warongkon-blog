import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import fs from 'node:fs';
import path from 'node:path';
import { autoNewTabExternalLinks } from './src/autoNewTabExternalLinks';
import { isNewsPost } from './src/newsRule';

const SITE_URL = process.env.SITE_URL || 'https://warongkon.dev';

// Short creative galleries and the retired concept page are noindex.
const NOINDEX_WORKS = new Set([
	'/works/exness/',
	'/works/bigc/',
	'/works/jdcentral/',
	'/works/yellowthing-identity/',
	'/works/kmp-digital-identity/',
	'/works/concept-prompt-studio/',
	'/works/concept-care-store/',
	'/works/concept-valuation-desk/',
	'/works/pulse-festival/',
	'/works/liceria-co/',
	'/works/nomad-reel/',
	'/works/flowpay-fintech/'
]);

function buildBlogMetadataMap() {
	const blogDir = path.resolve(process.cwd(), 'src/content/blog');
	const postDatesBySlug = new Map();
	const newsSlugs = new Set();
	let latestSiteDate = new Date('2026-01-01T00:00:00.000Z');

	if (!fs.existsSync(blogDir)) {
		return { postDatesBySlug, newsSlugs, latestSiteDate };
	}

	const entries = fs.readdirSync(blogDir, { withFileTypes: true });
	for (const entry of entries) {
		if (!entry.isDirectory()) continue;
		const dirPath = path.join(blogDir, entry.name);
		const mdPath = fs.existsSync(path.join(dirPath, 'index.md'))
			? path.join(dirPath, 'index.md')
			: fs.existsSync(path.join(dirPath, 'index.mdx'))
				? path.join(dirPath, 'index.mdx')
				: null;
		if (!mdPath) continue;

		const raw = fs.readFileSync(mdPath, 'utf8');
		const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
		if (!fmMatch) continue;
		const fm = fmMatch[1];

		const slugMatch = fm.match(/^slug:\s*['"]?([^'"\r\n]+)['"]?/m);
		const pubDateMatch = fm.match(/^pubDate:\s*['"]?([^'"\r\n]+)['"]?/m);
		const updatedDateMatch = fm.match(/^updatedDate:\s*['"]?([^'"\r\n]+)['"]?/m);

		const routeSlug = (slugMatch ? slugMatch[1].trim() : entry.name).toLowerCase();
		const dateStr = (updatedDateMatch ? updatedDateMatch[1] : pubDateMatch ? pubDateMatch[1] : '').trim();
		const parsedDate = dateStr ? new Date(dateStr) : new Date('2026-01-01T00:00:00.000Z');
		const validDate = Number.isNaN(parsedDate.getTime()) ? new Date('2026-01-01T00:00:00.000Z') : parsedDate;

		postDatesBySlug.set(routeSlug, validDate);
		if (isNewsPost(entry.name)) {
			newsSlugs.add(routeSlug);
			continue;
		}
		if (validDate > latestSiteDate) {
			latestSiteDate = validDate;
		}
	}

	return { postDatesBySlug, newsSlugs, latestSiteDate };
}

const { postDatesBySlug, newsSlugs, latestSiteDate } = buildBlogMetadataMap();

export default defineConfig({
	site: SITE_URL,
	trailingSlash: 'always',
	outDir: './dist',
	build: {
		// Inline the (17 KB) stylesheet so first paint never waits on a
		// render-blocking CSS request. Pages are static and cached at the edge.
		inlineStylesheets: 'always',
	},
	integrations: [
		react(),
		mdx(),
		sitemap({
			filter: (page) => {
				const url = new URL(page);
				const pathname = url.pathname;
				if (pathname.startsWith('/backoffice') || pathname.startsWith('/404') || pathname === '/blog/' || NOINDEX_WORKS.has(pathname)) {
					return false;
				}
				if (/^\/posts\/\d+\/?$/.test(pathname)) {
					return false;
				}
				// Tag pages and daily news are noindex, so they stay out of the sitemap.
				if (pathname.startsWith('/tags/')) {
					return false;
				}
				if (newsSlugs.has(decodeURIComponent(pathname).replace(/^\/+|\/+$/g, '').toLowerCase())) {
					return false;
				}
				return true;
			},
			serialize: (item) => {
				const url = new URL(item.url);
				const pathname = url.pathname;

				if (pathname === '/') {
					return {
						...item,
						lastmod: latestSiteDate.toISOString(),
						changefreq: 'daily',
						priority: 1.0
					};
				}

				if (
					pathname === '/posts/' ||
					pathname === '/about/' ||
					pathname === '/projects/' ||
					pathname === '/works/' ||
					pathname.startsWith('/works/')
				) {
					return {
						...item,
						lastmod: latestSiteDate.toISOString(),
						changefreq: 'weekly',
						priority: 0.8
					};
				}

				const slug = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
				const postDate = postDatesBySlug.get(slug) || latestSiteDate;
				return {
					...item,
					lastmod: postDate.toISOString(),
					changefreq: 'monthly',
					priority: 0.9
				};
			}
		}),
		tailwind(),
	],
	markdown: {
		extendDefaultPlugins: true,
		rehypePlugins: [
			[
				autoNewTabExternalLinks,
				{
					domain: 'warongkon.dev'
				}
			]
		]
	}
});
