import { section, type CaseStudyItem } from '../case-study-types';
import loop from '@src/assets/portfolio/cases/research-loop.png';
import tap from '@src/assets/portfolio/cases/research-tap.png';
import coverResearchFirstCro from '@src/assets/portfolio/covers/research-first-cro.webp';

export const researchFirst: CaseStudyItem = {
  kind: 'case-study',
  slug: 'research-first-cro',
  shortTitle: 'Research-first CRO',
  title: 'Research-first CRO: should we move the booking button?',
  summary: 'A storefront CRO playbook that takes a drop in mobile bookings from evidence to three prototypes, one recorded decision and a fair measurement.',
  category: 'CRO & UX Research',
  categories: ['UX/UI & Mobile', 'E-commerce', 'AI & Automation'],
  featured: true,
  year: '2026',
  role: 'Senior Digital Designer',
  context: 'CRO workflow proposal · illustrative booking scenario',
  tools: 'Funnel analysis, journey mapping, Figma, interactive prototypes',
  tags: ['CRO', 'UX research', 'Experiment design'],
  team: 'Design, marketing and engineering',
  cardBg: '#102f2c',
  thumbnail: coverResearchFirstCro,
  thumbnailAlt: 'Large A · B · C wordmark on a dark green glow over three prototype cards: quick win, branch first and booking first',
  coverImage: coverResearchFirstCro,
  coverAlt: 'Large A · B · C wordmark on a dark green glow over three prototype cards: quick win, branch first and booking first',
  sections: [
    section('overview', [
      { type: 'p', text: 'A request to move a button sounds straightforward. But a broken confirmation event, a campaign promising instant access and a calendar buried below a form can all produce the same chart. Each calls for a different response.' },
      { type: 'callout', label: 'The brief I designed for', text: 'Can someone on a phone find an available Saturday appointment before sharing a phone number?' },
      { type: 'p', text: 'So I wrote a playbook with eight stages. It is the worked example behind Loop, the larger system I designed to connect each round to the next. Each stage produces something the next stage needs, and the last one ends with a new question.' },
      { type: 'images', items: [{ src: loop, alt: 'Eight stages in a loop: brief, evidence, UX, UI, prototype, decision, result and improve', caption: 'One round tests one main hypothesis. The proposed pace is four weeks per round.' }] },
      { type: 'note', text: 'This example illustrates the decision process. The branches, scores and booking scenario are invented. They do not report customer data or test results.' },
    ]),
    section('discover', [
      { type: 'p', text: 'I start with one test booking. I follow it from the entry page to the confirmation screen and check which events fire. A missing confirmation changes the first task from layout to instrumentation.' },
      { type: 'table', caption: 'Six inputs to the research brief', head: ['Input', 'Question it can answer'], rows: [
        ['Traffic and funnel', 'Which acquisition channels and devices account for the change?'],
        ['Search terms', 'Were visitors looking for an appointment or just opening hours?'],
        ['On-page behaviour', 'Where do people tap repeatedly or turn back?'],
        ['Live page at 390px', 'What is visible and which controls actually respond?'],
        ['Campaign copy', 'What did visitors expect to see on arrival?'],
        ['Simulated walk-through', 'What else should we ask? Used only for hypotheses.'],
      ] },
    ]),
    section('define', [
      { type: 'p', text: 'For this scenario I count mobile sessions with a confirmed booking once, divided by mobile sessions that reached the booking page. Taps are a diagnostic signal. Counting them as bookings would reward repeat taps on an unresponsive button.' },
      { type: 'h3', text: 'What earns a place in the brief?' },
      { type: 'list', items: [
        'Record the value, sample size, source, query, dates and device. Sum daily counts across complete days before calculating the rate.',
        'Require two independent sources of real evidence. Record missing data and any campaign, holiday or site change that could affect the comparison.',
        'Have a second reviewer rerun the main query. My review rule pauses the brief if the figures differ by more than 5%. This checks reproducibility, not statistical significance.',
      ] },
      { type: 'p', text: 'AI can flag missing fields and suggest competing explanations. I keep raw data local, use read-only sources and give simulations only public page content. A person reviews the aggregate brief before sharing it.' },
      { type: 'h3', text: 'What the final plan locked in' },
      { type: 'p', text: 'The playbook was then applied to a real storefront page for a Taiwan mattress brand. The final plan, CRO-001, fixed the questions and the measures before any design work started.' },
      { type: 'list', items: [
        'Ten hypotheses on why people from ads do not book, grouped as ads, page or measuring. None counts as confirmed until it is checked.',
        'One main number: mobile sessions that open the page and book in the same session. It is always read in three groups: the campaign feeding the page, other ads, and visitors who did not come from ads.',
        'Show-ups confirm the main number, and two early signals, reaching the form and submitting it, show movement sooner. Guardrails cover speed, failed submits and the rate for non-ad visitors.',
        'Eight tracking points. Two already exist, four are installed before the page changes so there are 14 days of baseline, and two ship with the change.',
      ] },
    ]),
    section('ideate', [
      { type: 'p', text: 'Three colours of the same button would teach us very little. Each prototype has to carry a different belief about why people stop.' },
      { type: 'table', caption: 'Three prototypes, three hypotheses', head: ['Prototype', 'What changes', 'The belief it tests'], rows: [
        ['A. Quick win', 'A booking button stays in reach. Tapping a branch photo or name opens the form with that branch chosen.', 'People already want to book. The page ignores the way they try to do it.'],
        ['B. Branch first', 'A list of branches leads, with an address and a booking button on each card.', 'People need to know which branch suits them before they can commit.'],
        ['C. Booking first', 'The form leads: choose a branch, choose a day, send.', 'People arrive ready, and the content above the form is in the way.'],
      ] },
      { type: 'p', text: 'All three are judged on the same measures. A fourth prototype is welcome when someone brings a fourth belief.' },
    ]),
    section('design', [
      { type: 'h3', text: 'Give every tap an answer' },
      { type: 'p', text: 'A branch name that looks like a link but does nothing is called a dead tap. In prototype A, the same tap carries the branch into the form, so the visitor does not have to choose it a second time.' },
      { type: 'images', items: [{ src: tap, alt: 'Before, tapping a branch name does nothing. After, the form opens with Riverside already chosen.', caption: 'Prototype A changes what a tap does. The layout stays almost the same.' }] },
      { type: 'h3', text: 'Rules shared by all three' },
      { type: 'list', items: [
        'Reuse the existing components and tokens, so the comparison is about the path and not the styling.',
        'Review at 390px and 1440px, with touch targets at least 44px across.',
        'Draw the loading, empty, error and success states. Each needs a way back, including a way to change branches without losing the selected day.',
      ] },
    ]),
    section('validate', [
      { type: 'callout', label: 'Proposed task for five participants', text: 'You have Saturday afternoon free. Find an appointment you could make.' },
      { type: 'p', text: 'I would watch where people start, what they expect a tap to do and when they decide to leave. Five sessions can expose misunderstandings. A conversion estimate needs a separate measurement plan.' },
      { type: 'h3', text: 'Score the options in the open' },
      { type: 'p', text: 'Each prototype gets a score from 1 to 5 for likely impact, strength of evidence and ease of building. The score starts the conversation. If the evidence column is weak for all three, the round goes back to research.' },
      { type: 'table', caption: 'Sample scorecard with invented scores', head: ['Prototype', 'Impact', 'Evidence', 'Ease', 'Decision'], rows: [
        ['A. Quick win', '3', '5', '5', 'Try first'],
        ['B. Branch first', '4', '3', '3', 'Wait for search data'],
        ['C. Booking first', '5', '2', '1', 'Wait for live availability'],
      ] },
    ]),
    section('deliver', [
      { type: 'p', text: 'The decision goes into a short log while everyone still remembers the reasons. Someone who missed the meeting should be able to read it and understand why the page looks the way it does.' },
      { type: 'cards', items: [
        { title: 'Chosen', text: 'Which prototype goes first, and the evidence that supports it.' },
        { title: 'Not chosen', text: 'What waits, and what we would need to see before picking it up again.' },
        { title: 'Accepted risk', text: 'What could go wrong that the team has agreed to live with.' },
        { title: 'Owner', text: 'The people who made the call and the date they made it.' },
      ] },
      { type: 'h3', text: 'Who moves each stage' },
      { type: 'table', caption: 'Proposed ownership across the eight stages', head: ['Stages', 'Led by', 'What gets handed on'], rows: [
        ['Brief and evidence', 'Marketing and design', 'A one-page brief with the likely cause and its sources'],
        ['UX, UI and prototypes', 'Design with engineering', 'Three working prototypes with all states'],
        ['Decision', 'The marketing and design owners', 'One chosen direction and a decision log'],
        ['Result', 'Engineering and design', 'A before-and-after reading with guardrails'],
        ['Improve', 'Everyone involved', 'The question for the next round'],
      ] },
      { type: 'note', text: 'AI can gather, compare and draft at any stage. People set the brief, make the decision and answer for the result.' },
    ]),
    { ...section('outcome', [
      { type: 'p', text: 'The deliverable is a reusable playbook, a one-page brief, a scorecard and a decision log. I have not run a full round with it yet, so there is no result to claim.' },
      { type: 'p', text: 'To measure a round, I install the events first, collect 14 days of baseline, change the page, then read the same query over the next 14 days with matching weekdays. Alongside the completion rate I would watch page speed, dead taps and the final submit step. A gain that slows the page or breaks the form does not count as a win.' },
      { type: 'note', text: 'If a promotion starts on launch day, a before-and-after comparison cannot isolate the effect of the redesign.' },
      { type: 'h3', text: 'Four questions that close a round' },
      { type: 'list', ordered: true, items: [
        'Did the measure move?',
        'Which change seems to have helped?',
        'Which belief turned out to be wrong?',
        'What do we know now that belongs in the next brief?',
      ] },
    ]), title: 'Measurement plan' },
    section('reflection', [
      { type: 'p', text: 'The line I care about most in a design review is the one between what we saw and what we inferred. “Tapped the branch name twice” belongs on the flow. “Wanted a Saturday slot” belongs on the list of questions for the next conversation.' },
      { type: 'article', href: '/portfolio/loop/loop-ux-research.pdf', label: 'Open the final CRO research deck as a PDF', lang: 'en' },
      { type: 'article', href: '/ux-research-before-redesign/', label: 'Read the booking example in Thai' },
      { type: 'article', href: '/choose-prototype-with-evidence/', label: 'Read how I choose between three prototypes, in Thai' },
      { type: 'article', href: '/ux-research-methods-by-stage/', label: 'Read how I match a research method to the question, in Thai' },
    ]),
  ],
  related: ['loop', 'work-os'],
};
