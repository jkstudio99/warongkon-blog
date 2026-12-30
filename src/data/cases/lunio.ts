import { DESIGNER_ROLE } from '@src/consts';
import type { CaseStudyItem } from '../case-study-types';
import { section } from '../case-study-types';
import homeOffer from '@src/assets/portfolio/cases/lunio-home-offer.jpg';
import homeCategory from '@src/assets/portfolio/cases/lunio-home-category.jpg';
import mattress from '@src/assets/portfolio/cases/lunio-mattress.jpg';
import compare from '@src/assets/portfolio/cases/lunio-compare.jpg';
import pdp from '@src/assets/portfolio/cases/lunio-pdp.jpg';
import store from '@src/assets/portfolio/cases/lunio-store.jpg';
import massage from '@src/assets/portfolio/cases/lunio-massage.jpg';
import massageList from '@src/assets/portfolio/cases/lunio-massage-list.jpg';
import boot from '@src/assets/portfolio/cases/lunio-boot.jpg';
import mobile from '@src/assets/portfolio/cases/lunio-mobile.jpg';
import booking from '@src/assets/portfolio/cases/lunio-booking.jpg';
import lifeHero from '@src/assets/portfolio/cases/life-hero.jpg';
import lifePopular from '@src/assets/portfolio/cases/life-popular.jpg';
import lifeMobile from '@src/assets/portfolio/cases/life-mobile.jpg';
import coverLunioTaiwan from '@src/assets/portfolio/covers/lunio-taiwan.webp';
import coverLunioLife from '@src/assets/portfolio/covers/lunio-life.webp';

export const lunioTaiwan: CaseStudyItem = {
  kind: 'case-study',
  slug: 'lunio-taiwan-ecommerce',
  shortTitle: 'Lunio Taiwan',
  title: 'Lunio Taiwan: a mattress store that helps people choose',
  summary:
    'UX/UI design and front-end work on lunio.com.tw, where shoppers compare mattresses, configure an order or book a showroom trial in Traditional Chinese. Includes the CRO workflow for mobile booking.',
  category: 'E-commerce',
  categories: ['E-commerce', 'UX/UI & Mobile'],
  featured: true,
  year: '2026 – Present',
  role: `${DESIGNER_ROLE} & Front-end Developer`,
  context: 'Horizon Group, Taiwan market',
  tools: 'Figma, Next.js, WordPress, GA4, Google Search Console, Microsoft Clarity, Claude, MiroFish',
  tags: ['Figma', 'Next.js', 'CRO', 'zh-TW'],
  team: 'Design, development and marketing',
  liveUrl: 'https://lunio.com.tw/',
  liveLabel: 'Visit lunio.com.tw',
  cardBg: '#faf9f5',
  thumbnail: coverLunioTaiwan,
  thumbnailAlt: 'Large lunio.tw wordmark on a blue glow over the product page on desktop and phone',
  coverImage: coverLunioTaiwan,
  coverAlt: 'Large lunio.tw wordmark on a blue glow over the product page on desktop and phone',
  sections: [
    section('overview', [
      { type: 'p', text: 'Lunio sells mattresses, pillows, bedding and home massagers to customers in Taiwan. The site has to do two jobs at once: explain products that are hard to judge on a screen, and give people a clear way to buy or to try one in a showroom.' },
      { type: 'p', text: 'I work on the store across design and front-end: page structure and UI in Figma, then responsive implementation with the development team. Everything shown here is visible on the public site.' },
      { type: 'images', items: [{ src: homeOffer, alt: 'Lunio home page showing the current mattress offer and trust section', caption: 'Home page: the main offer comes first, then proof.' }] },
    ]),
    section('discover', [
      { type: 'p', text: 'This is continuous work on a live store, not a one-off research project. Direction comes from weekly briefs, the existing site, product information and feedback from marketing and development.' },
      { type: 'h3', text: 'What a mattress shopper has to work out' },
      { type: 'list', items: [
        'Which model suits the firmness and support they want.',
        'What the size they need will cost, including instalments and gifts.',
        'What happens after payment: delivery, carrying upstairs, removing the old mattress.',
        'Whether they can lie on it before they decide.',
      ] },
      { type: 'note', text: 'No formal user interviews or usability study are claimed for this case.' },
    ]),
    section('define', [
      { type: 'callout', label: 'Problem', text: 'A mattress is expensive, bought rarely and full of technical claims. How might the page let someone compare real differences quickly, and still offer a next step if they are not ready to buy online?' },
      { type: 'h3', text: 'Principles for the store' },
      { type: 'cards', items: [
        { title: 'Same facts, same place', text: 'Every model uses one card structure, so shoppers compare products and not layouts.' },
        { title: 'Price without surprises', text: 'Sale price, original price and instalment amount sit together.' },
        { title: 'Two valid exits', text: 'Buying online and booking a showroom trial are both primary journeys.' },
      ] },
    ]),
    section('ideate', [
      { type: 'h3', text: 'Main journey' },
      { type: 'steps', items: [
        { title: 'Arrive', text: 'Campaign, search or category entry' },
        { title: 'Narrow', text: 'Filter by range and compare models' },
        { title: 'Configure', text: 'Size, gifts and add-ons' },
        { title: 'Decide', text: 'Buy now or book a trial' },
      ] },
      { type: 'h3', text: 'Information architecture' },
      { type: 'p', text: 'The store is organised by what people shop for: mattresses, bundles, pillows, bedding, massage and showrooms. Help and order lookup stay available outside the buying path.' },
      { type: 'images', items: [{ src: homeCategory, alt: 'Lunio category tiles for mattresses, pillows, bedding and massage', caption: 'Category entry uses people and context instead of icons alone.' }] },
    ]),
    section('design', [
      { type: 'h3', text: 'Comparing mattresses' },
      { type: 'p', text: 'The listing separates the premium Lunio range from the everyday Nooz range. Each card repeats the same order: layers, feel, rating scales, price and action.' },
      { type: 'images', cols: 2, items: [
        { src: mattress, alt: 'Lunio mattress listing with range filters', caption: 'Range filter and section introduction.' },
        { src: compare, alt: 'Mattress cards with support, pressure relief and breathability scales', caption: 'Support, pressure relief and breathability on the same scales.' },
      ] },
      { type: 'h3', text: 'Product page' },
      { type: 'p', text: 'Product images and the buying panel stay side by side on desktop. On mobile the size, price and buy button stay within reach while the long product story scrolls.' },
      { type: 'images', items: [{ src: pdp, alt: 'Lunio Gen4 mattress product page', caption: 'Product page: benefits, price, instalments, size and included gifts.' }] },
      { type: 'h3', text: 'Showroom booking' },
      { type: 'p', text: 'Store details and the booking form share one screen. People pick a store, a date and a time without leaving the page.' },
      { type: 'images', items: [{ src: store, alt: 'Lunio showroom booking page with store photo and time slots', caption: 'A showroom visit is treated as a real conversion path.' }] },
      { type: 'h3', text: 'Massage range' },
      { type: 'images', cols: 2, items: [
        { src: massage, alt: 'Lunio Life massage landing page', caption: 'The purple theme marks a different product family.' },
        { src: boot, alt: 'Product page for the Lunio SPA boot massager', caption: 'The same product page pattern with a second brand theme.' },
      ] },
      { type: 'h3', text: 'Mobile' },
      { type: 'images', items: [{ src: mobile, alt: 'Four mobile screens: comparison, product, add-ons and showroom booking', caption: 'Comparison, product, add-ons and booking on a phone.' }] },
    ]),
    section('cro', [
      { type: 'callout', label: 'Evidence first, redesign second', text: 'Five sources answer five different questions about the mobile showroom page. Together they point to one root cause to work on.' },
      { type: 'table', caption: 'What each source is used for on mobile /storefront/', head: ['Source', 'Question it answers', 'What I look at'], rows: [
        ['GA4 and Google Ads', 'Where do they come from, and where do they stop?', 'Campaigns and search terms, sessions, booking conversion rate, form start → form submit → booking success'],
        ['Google Search Console', 'What did they search before the click?', 'Queries, clicks, impressions and landing pages'],
        ['Microsoft Clarity', 'What do they do on the screen?', 'Scroll depth, dead taps and quick backs'],
        ['Claude (Taiwan marketing team)', 'Who are they, and what did the ad promise?', 'Target audience and intent, ad message, expectations before the visit'],
        ['MiroFish TW', 'Why might they not book?', 'Booking barriers and the facts people need before they decide'],
      ] },
      { type: 'note', text: 'MiroFish is an open-source simulator by 666ghj. Simulated shoppers give ideas to test. They are not proof of what real customers think.' },
      { type: 'h3', text: 'Data-driven UX and CRO workflow' },
      { type: 'steps', items: [
        { title: 'Root cause', text: 'Put the evidence side by side and name why people stop' },
        { title: 'Hypothesis', text: 'If we change this, that number should move' },
        { title: 'Priority', text: 'Rank by impact against effort, P0 to P2' },
        { title: 'Before & After', text: 'Release small changes, then compare the same metric over the same length of time' },
      ] },
      { type: 'cards', items: [
        { title: 'P0: fix now', text: 'It blocks a booking and the change is small.' },
        { title: 'P1: design next', text: 'The evidence is clear, and it needs design work.' },
        { title: 'P2: test first', text: 'A promising idea without enough evidence yet.' },
      ] },
      { type: 'h3', text: 'The booking form, before and now' },
      { type: 'table', caption: 'Booking form on the live showroom page, checked on 17 December 2026', head: ['Before', 'Live now'], rows: [
        ['Time picked in two dropdowns', 'One tap on a 30-minute slot'],
        ['Email was required', 'Email is optional'],
        ['People had to choose the store again', 'The store is already selected'],
      ] },
      { type: 'images', items: [{ src: booking, alt: 'Three mobile screens of the Lunio showroom page: time slots, short contact form and store cards with a booking button', caption: 'Tap a time, leave a short contact form, or book from any store card.' }] },
      { type: 'note', text: 'The form was redesigned before this workflow was set up. The before and after comparison is not finished, so no uplift is claimed. Company analytics are not published here.' },
    ]),
    section('validate', [
      { type: 'p', text: 'Designs are reviewed with marketing and development before release, then checked on the running site at desktop and mobile sizes.' },
      { type: 'list', items: [
        'Content check: Traditional Chinese copy, product names and price format.',
        'State check: sale and regular price, long names, unavailable options and form errors.',
        'Responsive check: buying controls stay usable on a small screen.',
      ] },
      { type: 'note', text: 'Method used: design review and live-site QA. No task-success or usability score was recorded.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'The storefront is built with Next.js, with content managed in WordPress. I prepare the Figma specification, agree on states with developers and contribute to front-end implementation.' },
      { type: 'p', text: 'Patterns that repeat across pages, such as the price block and product card, became the starting point for the Lunio design system.' },
    ]),
    section('outcome', [
      { type: 'p', text: 'The store is live and in continuous development. Sales and conversion data belong to the company, so they are not published here.' },
      { type: 'table', caption: 'What is delivered and what is only proposed', head: ['Delivered', 'Proposed success metrics'], rows: [
        ['Live store with mattress, bedding and massage ranges', 'Share of product page visitors who select a size'],
        ['Comparison listing and product page pattern', 'Use of comparison before add to cart'],
        ['Showroom page with online booking', 'Completed bookings per showroom page visit'],
      ] },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'Page and component design in Figma, interaction states, design handoff and contributions to the front-end.' },
        { title: 'Who I worked with', text: 'Developers on feasibility and release, marketing on campaigns and product content.' },
        { title: 'What I learned', text: 'On a busy store, a consistent price block saves more confusion than a new layout for every campaign.' },
        { title: 'What I would improve', text: 'Run a small moderated test of the comparison and size-selection steps with shoppers in Taiwan.' },
      ] },
    ]),
  ],
  related: ['lunio-design-system', 'agentic-design-delivery', 'luniolife-taiwan-ecommerce'],
};

export const lunioLife: CaseStudyItem = {
  kind: 'case-study',
  slug: 'luniolife-taiwan-ecommerce',
  shortTitle: 'Lunio Life',
  title: 'Lunio Life: one product language for a wellness range',
  summary:
    'Product storytelling, e-commerce UI and visual content for a range of home massagers, designed as a sister brand to Lunio.',
  category: 'E-commerce',
  categories: ['E-commerce', 'Graphic & Creative'],
  featured: true,
  year: '2026 – Present',
  role: `${DESIGNER_ROLE}, Front-end & Visual Content`,
  context: 'Horizon Group, Taiwan market',
  tools: 'Figma, Next.js, WordPress, AI-assisted 3D visuals',
  tags: ['Figma', 'Next.js', '3D visuals'],
  team: 'Design, development and marketing',
  liveUrl: 'https://www.luniolife.com.tw/',
  liveLabel: 'Visit luniolife.com.tw',
  cardBg: '#faf9f5',
  thumbnail: coverLunioLife,
  thumbnailAlt: 'Large Lunio Life wordmark on a violet glow over the massage boots page on desktop and phone',
  coverImage: coverLunioLife,
  coverAlt: 'Large Lunio Life wordmark on a violet glow over the massage boots page on desktop and phone',
  sections: [
    section('overview', [
      { type: 'p', text: 'Lunio Life sells a boot massager, a calf massager and a neck and shoulder massager. The range needed its own personality while still feeling related to Lunio.' },
      { type: 'images', items: [{ src: lifeHero, alt: 'Lunio Life massager family in pink, purple and white', caption: 'The whole product family introduced in one view.' }] },
    ]),
    section('discover', [
      { type: 'p', text: 'The starting point was the products themselves: three devices that look alike at a glance but treat different parts of the body. The design had to make that difference obvious.' },
      { type: 'note', text: 'No formal user research is claimed for this case.' },
    ]),
    section('define', [
      { type: 'callout', label: 'Problem', text: 'How might we help someone pick the right massager by where they feel tired, before asking them to read a specification?' },
    ]),
    section('ideate', [
      { type: 'steps', items: [
        { title: 'Feel', text: 'Lifestyle image and one clear benefit' },
        { title: 'Choose', text: 'Pick by body area' },
        { title: 'Understand', text: 'Modes, heat levels and fit' },
        { title: 'Buy', text: 'Colour, set and price' },
      ] },
    ]),
    section('design', [
      { type: 'images', items: [{ src: lifePopular, alt: 'Three Lunio Life product cards with price and actions', caption: 'Equal cards: product, rating, price, details and buy.' }] },
      { type: 'images', items: [{ src: massageList, alt: 'Massage range on the main Lunio store', caption: 'The same range inside the main Lunio store.' }] },
      { type: 'images', items: [{ src: lifeMobile, alt: 'Four Lunio Life mobile screens', caption: 'Mobile keeps the product image large and the price close to the action.' }] },
    ]),
    section('validate', [
      { type: 'p', text: 'Pages were checked through design review and responsive QA on the live site. No usability score was recorded.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'I worked on UI design, front-end updates, campaign graphics and AI-assisted 3D-style product visuals and videos for the three massagers.' },
    ]),
    section('outcome', [
      { type: 'p', text: 'The range is live on its own site and inside lunio.com.tw. Commercial results are not published.' },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'UI, responsive layouts and the visual content that explains the products.' },
        { title: 'What I learned', text: 'A shared page pattern with a different theme is easier to maintain than a separate design for each brand.' },
        { title: 'What I would improve', text: 'Test whether choosing by body area is faster than choosing by product name.' },
      ] },
    ]),
  ],
  related: ['lunio-taiwan-ecommerce', 'lunio-design-system', 'desket-ticketwise'],
};
