// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

// Google Tag Manager container GTM-MXH6LZZS is the single analytics entry
// point for the site. The GA4 stream below is configured as a Google tag
// inside that container; the site must not load gtag.js on its own, or every
// pageview would be counted twice.
export const GTM_CONTAINER_ID = 'GTM-MXH6LZZS';

// GA4 web stream "Warongkon Portfolio" (property 565464453). Public by design:
// it is served to every visitor, so it lives in the repo, not in a secret.
// It is kept here so the GTM container and the site agree on one destination.
export const GA_MEASUREMENT_ID = 'G-RF6ELFYLFX';

export const SITE_TITLE = 'Warongkon';
export const DESIGNER_ROLE = 'Senior UX/UI Designer';
export const DESIGNER_BIO = 'I have 5+ years of experience in e-commerce. I research how people shop, design interfaces and build storefronts for the Taiwan market. I also create design systems and use AI to produce product visuals and automate design handoffs.';
export const SITE_TAGLINE =
	`${DESIGNER_ROLE} — E-commerce, Design Systems, Full-Stack Development, AI Visual Content & Tech Blog`;
export const SITE_DESCRIPTION =
	`Warongkon Fukthongyoo (warongkon / วรงค์กรณ์ ฟักทองอยู่) — ${DESIGNER_ROLE} with 5+ years of experience in e-commerce, specializing in UX/UI design, full-stack web development (Next.js, WordPress, Shopify, Laravel, Express, .NET), AI-powered visual content, and Thai tech & AI articles.`;

// Search-result sized variants: keep the <title> under ~65 chars and the
// meta description under ~160 chars so Google and AI answer engines show
// the full snippet instead of truncating it.
export const HOME_TITLE = `Warongkon Fukthongyoo — ${DESIGNER_ROLE} & Tech Blog`;
export const HOME_DESCRIPTION =
	`${DESIGNER_ROLE} in Bangkok — 5+ years in e-commerce UX/UI, design systems, full-stack development and AI visual content, plus Thai tech & AI articles.`;

export const SITE_KEYWORDS: string[] = [
	'warongkon',
	'Warongkon',
	'Warongkon Fukthongyoo',
	'warongkon fukthongyoo',
	'วรงค์กรณ์ ฟักทองอยู่',
	'วรงค์กรณ์',
	'วรงค์กร ฟักทองอยู่',
	'วรงค์กร',
	'warongkon.dev',
	DESIGNER_ROLE,
	'UX/UI Design',
	'Visual Design',
	'Design System',
	'Design Thinking',
	'E-Commerce Design',
	'Web Development',
	'Full-Stack Development',
	'Next.js',
	'Laravel',
	'Express',
	'.NET',
	'WordPress',
	'Shopify',
	'Figma',
	'Motion Design',
	'AI-Powered Visual Content',
	'บล็อกเทคโนโลยี',
	'ข่าวไอที',
	'AI',
	'Artificial Intelligence',
	'Generative AI',
	'Thailand Tech',
	'SEA Tech'
];

export const SITE_AUTHOR = {
	name: 'Warongkon Fukthongyoo',
	alternateName: 'วรงค์กรณ์ ฟักทองอยู่',
	alternateNames: ['warongkon', 'Warongkon', 'วรงค์กรณ์ ฟักทองอยู่', 'วรงค์กรณ์', 'วรงค์กร ฟักทองอยู่', 'วรงค์กร', 'jkstudio99'],
	additionalName: 'warongkon',
	jobTitle: DESIGNER_ROLE,
	email: 'warongkon.gen@gmail.com',
	phone: '(+66) 99 383 1496',
	location: 'Bangkok, Thailand',
	url: 'https://warongkon.dev/about/',
	github: 'https://github.com/jkstudio99',
	linkedin: 'https://www.linkedin.com/in/warongkondialogue',
	sameAs: [
		'https://github.com/jkstudio99',
		'https://www.linkedin.com/in/warongkondialogue'
	],
	knowsAbout: [
		'UX/UI Design',
		'Visual Design',
		'Design System',
		'Design Thinking',
		'Project Management',
		'Web Development',
		'Full-Stack Development',
		'E-Commerce',
		'Next.js',
		'Laravel',
		'Express',
		'.NET',
		'WordPress',
		'Shopify',
		'Figma',
		'Motion Design',
		'Branding & Identity Design',
		'AI-Powered Visual Content',
		'Artificial Intelligence'
	]
};
