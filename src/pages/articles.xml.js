import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_TITLE } from '../consts';

// Articles only. News and older dated posts live in folders that start with a
// date (2026-12-19-global-ai-...); articles do not. /rss.xml still has everything.
// The webring (webring.wonderful.software) reads this feed, so keep the URL stable.
const DATED_FOLDER = /^\d{4}-\d{2}-\d{2}-/;

export async function GET(context) {
	const posts = (await getCollection('blog', ({ id }) => !DATED_FOLDER.test(id))).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);
	return rss({
		title: `${SITE_TITLE} · Articles`,
		description: 'บทความเรื่อง UX, Design System และการทำเว็บ ไม่รวมข่าวรายวัน',
		site: context.site,
		customData: '<language>th</language>',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			categories: post.data.tags || [],
			link: `/${post.slug}/`
		}))
	});
}
