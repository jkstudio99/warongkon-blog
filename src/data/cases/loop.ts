import { section, type CaseStudyItem } from '../case-study-types';
import map from '@src/assets/portfolio/cases/loop-map.png';
import growth from '@src/assets/portfolio/cases/loop-growth.png';
import evidence from '@src/assets/portfolio/cases/loop-evidence.png';
import code from '@src/assets/portfolio/cases/loop-code.png';
import after from '@src/assets/portfolio/cases/loop-after.png';
import copy from '@src/assets/portfolio/cases/loop-copy.png';
import reviews from '@src/assets/portfolio/cases/loop-reviews.png';
import note from '@src/assets/portfolio/cases/loop-note.png';
import match from '@src/assets/portfolio/cases/loop-match.png';
import track from '@src/assets/portfolio/cases/loop-track.png';
import coverLoop from '@src/assets/portfolio/covers/loop.webp';

const deckFiles = import.meta.glob<{ default: ImageMetadata }>('../../assets/portfolio/cases/loop-deck/*.webp', { eager: true });
const slide = (name: string) => {
  const hit = Object.entries(deckFiles).find(([k]) => k.endsWith(`/${name}.webp`));
  if (!hit) throw new Error(`Missing slide ${name}`);
  return hit[1].default;
};
const slides = (deck: string, alts: string[]) =>
  alts.map((alt, i) => ({ src: slide(`${deck}-${String(i + 1).padStart(2, '0')}`), alt }));

export const loop: CaseStudyItem = {
  kind: 'case-study',
  slug: 'loop',
  shortTitle: 'Loop',
  title: 'Loop: one round, one page, one number',
  summary: 'A system for improving an online store in rounds. Each round takes one problem from evidence to a design, a release and a measured result, then hands its lesson to the next.',
  category: 'Product & CRO System',
  categories: ['Software Product', 'E-commerce', 'AI & Automation'],
  featured: true,
  year: '2026',
  role: 'System design, UX, templates and plugin development',
  context: 'Internal system · ready for its first full round',
  tools: 'GA4, Search Console, Clarity, Figma, Figma Plugin API, Claude',
  tags: ['CRO', 'UX research', 'Agentic workflow'],
  team: 'Solo, with AI support',
  cardBg: '#002355',
  thumbnail: coverLoop,
  thumbnailAlt: 'Large loop wordmark on an orange, yellow, lilac and green glow over four plugin screens: Reviews, Copy, Match and Track',
  coverImage: coverLoop,
  coverAlt: 'Large loop wordmark on an orange, yellow, lilac and green glow over four plugin screens: Reviews, Copy, Match and Track',
  sections: [
    section('overview', [
      { type: 'p', text: 'Work on an online store tends to arrive in pieces. Move this button. Add a banner. Shorten that form. Each request makes sense alone, but a month later it is hard to say which change helped, or why it was made.' },
      { type: 'p', text: 'Loop is the system I designed to connect those pieces. It covers the evidence, the design, the release and the check afterwards, and it keeps all of them tied to the same problem.' },
      { type: 'callout', label: 'The rule', text: 'One round. One page. One number.' },
      { type: 'images', items: [{ src: map, alt: 'Eight steps in a loop: problem, evidence, flow, screens, prototypes, choose, launch and learn. People approve the brief, choose the design and approve the release.', caption: 'Eight steps and three decisions. When the evidence is weak, the round goes back to step 2.' }] },
      { type: 'note', text: 'The examples on this page are invented. The method, templates and plugin exist today, but Loop has not completed a full round on live work, so there is no sales result to report.' },
    ]),
    section('discover', [
      { type: 'h3', text: 'Start with how sales grow' },
      { type: 'p', text: '“Increase sales” is too wide to design for. I split it into four parts that multiply, and a round has to name the one it is trying to move before anyone opens Figma.' },
      { type: 'images', items: [{ src: growth, alt: 'Four parts of sales growth multiplied together: right people, easy choice, bigger basket and coming back, each with one measure to watch', caption: 'A better product page cannot fix an ad that brings the wrong people. Naming the part first shows who needs to be in the room.' }] },
      { type: 'h3', text: 'Ask what the page is for' },
      { type: 'p', text: 'Every page type has a different job, so it needs a different measure. Judging an article by its orders would make most articles look like failures.' },
      { type: 'table', caption: 'A few page types and what to watch', head: ['Page', 'Its job', 'Watch'], rows: [
        ['Category', 'Help people compare and shortlist', 'Clicks through to a product'],
        ['Product', 'Give enough confidence to buy or try', 'Add to cart, then orders'],
        ['Branch', 'Turn interest into a visit', 'Confirmed bookings'],
        ['Article', 'Answer the question, then point the way', 'Clicks to a relevant product'],
        ['Cart and checkout', 'Let people finish', 'People left at each step'],
      ] },
    ]),
    section('define', [
      { type: 'h3', text: 'Six places to look' },
      { type: 'p', text: 'Each source answers a different question. Analytics can show where people leave, but not what the ad promised them. A proposal needs at least two real sources that point the same way.' },
      { type: 'images', items: [{ src: evidence, alt: 'Five sources count as evidence: analytics, search data, behaviour, the live page and the ad. A simulated shopper is marked as ideas only.', caption: 'A simulated shopper can suggest questions. It never counts as evidence, however convincing it sounds.' }] },
      { type: 'list', items: [
        'Raw data stays on the local machine, with no names, phone numbers or emails.',
        'A second check reruns the numbers before they enter a brief.',
        'Only the checked, one-page brief is shared.',
      ] },
      { type: 'h3', text: 'Personas wait for evidence' },
      { type: 'p', text: 'The persona template starts empty. Every field needs an evidence code from the round, and a field without one stays blank. The persona gets its short name only after the data is in, so the name cannot steer what we look for.' },
      { type: 'h3', text: 'Every step leaves something behind' },
      { type: 'p', text: 'A step is finished when the next one can use its output. That gives a simple answer to “are we done with research?”' },
      { type: 'table', caption: 'What each step hands over', head: ['Step', 'What it leaves behind'], rows: [
        ['1. Problem', 'One sentence, one measure and the questions to answer'],
        ['2. Evidence', 'A table of coded findings, with source, date and device'],
        ['3. Flow', 'A one-page map of today’s path and its likely causes'],
        ['4. Screens', 'Screens with loading, empty, error and success states'],
        ['5. Prototypes', 'Three versions, each testing a different belief'],
        ['6. Choose', 'One direction, plus the reason the others are waiting'],
        ['7. Launch', 'A before-and-after reading'],
        ['8. Learn', 'One lesson, written as the next question'],
      ] },
    ]),
    section('ideate', [
      { type: 'h3', text: 'AI prepares. People decide.' },
      { type: 'p', text: 'AI can collect data, compare options and draft at any step. I placed three decisions where a mistake gets expensive, and each needs a named person.' },
      { type: 'cards', items: [
        { title: 'Approve the brief', text: 'After step 2. Is this the right problem, and do we believe the evidence?' },
        { title: 'Choose the design', text: 'At step 6. Impact × evidence ÷ effort starts the discussion. A person ends it.' },
        { title: 'Approve the release', text: 'Before step 7. Is it safe to build, and will we be able to measure it?' },
      ] },
    ]),
    section('design', [
      { type: 'h3', text: 'One code follows the requirement' },
      { type: 'p', text: 'Details get lost between a flow, a screen, a test and a tracking plan. In Loop, every requirement has a code in one shared sheet, and everything made from it carries the same code. If the requirement changes, I edit the sheet and can find every place it touches.' },
      { type: 'images', items: [{ src: code, alt: 'Requirement FR-01, show opening times on each branch card, connected to a flow box, a screen, a pass condition and a tracking event', caption: 'A sample requirement. The idea comes from requirement-to-test tracing, which I used in my master’s thesis in web engineering.' }] },
      { type: 'h3', text: 'The part that lives in Figma' },
      { type: 'p', text: 'Steps 4 and 7 depend on small details that are easy to skip while designing. I built a Figma plugin for those, now at version 1.2. It has four tabs, and each answers one question next to the layer I am working on.' },
      { type: 'images', cols: 2, items: [
        { src: reviews, alt: 'The Reviews tab ranking three topics from six sample comments, with a suggested answer and place for each', caption: 'Reviews takes one comment per line, with names and contact details removed first. The result can go beside the frame or into the brief.' },
        { src: copy, alt: 'The Copy tab suggesting alternative button text for the selected layer', caption: 'Copy reads the intent first. Buying, booking a branch and submitting a form get different suggestions, and each suggestion explains itself. It can be edited before it is applied.' },
        { src: match, alt: 'The Match tab showing a recommended button variant with its tokens, icon, minimum height and a prompt for Figma Make', caption: 'Match suggests a variant from the role of the button, with its tokens, icon and 44px minimum height. It also writes a prompt to paste into Figma Make.' },
        { src: track, alt: 'The Track tab showing an event name and a small payload ready to copy', caption: 'Track drafts an event with three fields: the event name, the page path and the interface language.' },
      ] },
      { type: 'images', items: [{ src: note, alt: 'A mobile product page frame in Figma with an orange note beside it listing three topics the page should answer', caption: 'Reviews can leave its answer as a note beside the frame. This is a recreation with sample data.' }] },
      { type: 'p', text: 'The plugin uses rules instead of a language model and has no network access. Design files can hold unreleased work, and I wanted the same input to give the same answer every time.' },
      { type: 'note', text: 'Store names have been removed from the plugin screens. Its interface is in Thai, and the suggested button copy is in Traditional Chinese for storefronts in Taiwan.' },
    ]),
    section('validate', [
      { type: 'h3', text: 'Test the idea before building it' },
      { type: 'p', text: 'Each round plans a test with five people. Every task has a pass condition written beforehand, so nobody has to decide afterwards what success was supposed to look like.' },
      { type: 'h3', text: 'Ask after the tasks, too' },
      { type: 'p', text: 'Watching five people shows where they get stuck. A short set of questions afterwards shows how it felt. I adapted the four areas from the rating form in my master’s thesis, and each question points back to a requirement code or a task.' },
      { type: 'table', caption: 'After the test: eleven statements on a five-point scale, then two open questions', head: ['Area', 'What it asks', 'Example statement'], rows: [
        ['Easy to use', 'Could they finish without help?', 'After sending, I was sure the booking had gone through.'],
        ['Complete', 'Was everything they needed there?', 'If I typed something wrong, I knew where to fix it.'],
        ['Layout', 'Did the order and size of things work?', 'The information came in the order I wanted to know it.'],
        ['Speed', 'Did it feel quick enough?', 'The screen reacted quickly when I tapped.'],
      ] },
      { type: 'list', items: [
        'With five people, I count how many agreed and how many disagreed. An average of five answers hides too much.',
        'The two open questions: where did you hesitate or want to give up, and if you could change one thing, what would it be?',
        'The standard ten-question System Usability Scale is ready in the same sheet when a round needs a score that can be compared later.',
      ] },
      { type: 'article', href: '/works/research-first-cro/', label: 'See steps 1 to 6 worked through with a booking example' },
      { type: 'h3', text: 'Check the tool as well' },
      { type: 'p', text: 'The plugin can edit text in a design file, so most of its checks cover the moments when it should refuse. It skips locked layers, text with mixed styles, missing fonts, text bound to variables and main components. Before writing, it checks again that the layer has not changed.' },
      { type: 'note', text: 'Both plugin test scripts pass on version 1.2. They use a simulated version of the Figma API, which does not replace trying it in a large, messy file.' },
    ]),
    section('deliver', [
      { type: 'h3', text: 'A release is the middle of the round' },
      { type: 'p', text: 'The design is live, but the question is still open. Loop schedules three checks, and each has one job.' },
      { type: 'images', items: [{ src: after, alt: 'A timeline comparing 14 days before launch with 14 days after, with checks on day 3 for tracking, day 7 for side effects and day 14 for the result', caption: 'The two periods cover the same weekdays. “Cannot tell yet” is an acceptable answer.' }] },
      { type: 'p', text: 'Every round watches three kinds of number: the main measure, an early signal that moves sooner, and a guardrail that must not get worse. More bookings from a slower page with more errors would not count as a win.' },
      { type: 'note', text: 'A before-and-after comparison is not an A/B test. Promotions, holidays and changes in ad spend go into the result next to the number.' },
      { type: 'h3', text: 'A/B test only when the traffic allows' },
      { type: 'p', text: 'The A/B sheet takes the current rate, the smallest change worth finding and the daily visits, then works out how many people each version needs at 95% confidence and 80% power. If that would take more than 28 days, the round uses the before-and-after reading instead. Version B changes one thing only, the test does not stop before it reaches its numbers, and it ends in one of three calls: use B, keep A or keep testing.' },
      { type: 'p', text: 'The same sheet keeps the plan next to what really happened. Each task has a planned and an actual start and finish, so a late step shows up as days late instead of a feeling.' },
      { type: 'h3', text: 'What I have built' },
      { type: 'list', items: [
        'The plan, workflow and research guide, in Thai, English and Traditional Chinese',
        'A one-page brief that can be shared as a link',
        'A UX sheet that holds the requirements, flows, pass conditions, events, post-test questions, a persona template, an A/B test calculator and the plan against actual dates',
        'A growth map that groups possible causes and ranks them by impact, confidence and effort',
        'The Figma plugin and its test scripts',
      ] },
    ]),
    {
      id: 'decks',
      title: 'The slide decks',
      blocks: [
        { type: 'p', text: 'Loop is shared as four short decks. These are the web versions: the layouts and words are the same, but logos, photos of people and stores, names and links have been taken out. Names are replaced with roles, and store photos with a grey box.' },
        { type: 'h3', text: 'CRO plan' },
        { type: 'p', text: 'The big picture: how sales grow, the eight steps, which pages come first and what happens after launch.' },
        { type: 'images', cols: 2, items: slides('cro', [
          'Cover of the CRO plan with a booking form between problem and evidence icons',
          'Summary: one round, one page, one number, with what is done, in progress, found and next',
          'Four ways to grow sales: right visitors, decision, order value and return, each with its measure and data source',
          'Eight steps in two rows with the three points where people decide',
          'A table of 206 site links in page groups, with each group’s job and what to check in GA4',
          'Step 2: six places to ask, six checks and how the data is kept private',
          'Step 4: who designs, what each screen must include and four checks before handoff',
          'A calendar from late December to Lunar New Year: prepare, collect 14 days of baseline numbers, launch and measure',
          'A 2027 plan that changes one page template at a time, with status for each round',
          'After launch: pull the data, recheck it and compare before and after on days 3, 7 and 14, against 14 days of baseline',
          'A shared sheet where each requirement code links the flow box, the pass condition and the tracking event',
        ]) },
        { type: 'article', href: '/portfolio/loop/loop-cro-plan.pdf', label: 'Open the CRO plan as a PDF', lang: 'en' },
        { type: 'h3', text: 'UX research, step by step' },
        { type: 'p', text: 'One booking example taken through the research steps, from questions to a test with five people.' },
        { type: 'images', cols: 2, items: slides('research', [
          'Cover of the UX research deck with a phone showing a store booking screen',
          'Seven research steps, each ending with an output and a status',
          'Six research questions with the answer so far and how sure it is',
          'The real path from an ad to a booking, with the two drop-off points circled',
          'Ten hypotheses on why people from ads do not book, grouped as ads, page or measuring, none confirmed yet',
          'Three ways to book from the first screen: a fixed bottom button, tapping the store photo or name, or a button on the store card',
          'Five test tasks for people in Taiwan, each with a pass condition, next to the booking form',
          'How we know it got better: one main booking rate in three visitor groups, plus show-ups, early signals and guardrails',
        ]) },
        { type: 'article', href: '/portfolio/loop/loop-ux-research.pdf', label: 'Open the UX research deck as a PDF', lang: 'en' },
        { type: 'h3', text: 'Growth map' },
        { type: 'p', text: 'Thirty-eight possible causes in eleven groups, compared with four rivals and ranked by impact, evidence and effort.' },
        { type: 'images', cols: 2, items: slides('growth', [
          'Cover of the growth map with a store booking screen between causes and rivals icons',
          'Summary: buyers take all the risk, with what to fix now, where we win and what to measure first',
          'Eleven groups of causes, 38 factors in total',
          'A table comparing trial, returns, warranty, delivery and price with four rivals',
          'Four ways to offer a trial and what each would cost to check',
          'Places where two pages give different answers about returns, discounts and delivery',
          'The main image on key pages loads late, with load times for each page',
          'Reviews today, what rivals show and what to try',
          'Strengths the store already has but does not say clearly',
          'Who the ads, LINE and AI search bring in, and who is not ready to buy',
          'The top twelve fixes ranked by impact, evidence and effort',
          'Four unknowns that could change the order, and who to ask',
        ]) },
        { type: 'article', href: '/portfolio/loop/loop-growth-map.pdf', label: 'Open the growth map as a PDF', lang: 'en' },
        { type: 'h3', text: 'Figma plugin' },
        { type: 'p', text: 'The plugin deck is in Thai. It covers the four tabs and a two-week trial.' },
        { type: 'images', cols: 2, items: slides('plugin', [
          'Cover of the plugin deck with the plugin panel and its four tabs',
          'Small daily tasks the plugin helps with, before and after',
          'The Reviews tab: what customers get stuck on, before designing',
          'The Copy tab: button text that says what happens next',
          'The Match tab: picking an existing component from the design system',
          'The Track tab: drafting a GA4 event for a design',
          'A two-week trial: what to measure, who tries it and when it passes',
          'Where the plugin stands today and what comes next',
        ]) },
        { type: 'article', href: '/portfolio/loop/loop-figma-plugin-th.pdf', label: 'Open the plugin deck as a PDF, in Thai' },
      ],
    },
    { ...section('outcome', [
      { type: 'p', text: 'The whole path now exists, from the first question to the day 14 check. The next milestone is to finish one full round with it.' },
      { type: 'p', text: 'I will judge Loop itself by three things: whether the round reaches a clear answer, whether someone who missed the meetings can follow the decision, and how much time the checks add.' },
      { type: 'h3', text: 'Known limits' },
      { type: 'list', items: [
        'Small stores may not get enough bookings or orders in 14 days to see a difference.',
        'Some data is still collected by hand through each tool’s own website.',
        'The plugin’s Reviews tab matches keywords, so it can miss sarcasm and unfamiliar wording.',
      ] },
    ]), title: 'Where it stands' },
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'The method, the templates, the visual system, the plugin and the rules for using AI.' },
        { title: 'What I decided', text: 'A round that fails but leaves a lesson is finished. A round without an answer is not.' },
        { title: 'What I learned', text: 'I began with a small plugin. The harder problem was everything that happens before and after the design file.' },
        { title: 'What I would improve', text: 'Run it once, then remove any step that nobody used.' },
      ] },
      { type: 'article', href: '/one-round-one-page-one-number/', label: 'Read how a Loop round works, in Thai' },
      { type: 'article', href: '/build-small-figma-plugin/', label: 'Read how I scoped the Figma plugin, in Thai' },
      { type: 'article', href: '/figma-chatgpt-feedback/', label: 'Read about sorting design feedback in ChatGPT, in Thai' },
    ]),
  ],
  related: ['research-first-cro', 'work-os'],
};
