import { DESIGNER_ROLE } from '@src/consts';
import { section, type CaseStudyItem } from '../case-study-types';
import loop from '@src/assets/portfolio/cases/research-loop.png';
import stepBranch from '@src/assets/portfolio/cases/research-step-branch.webp';
import stepDay from '@src/assets/portfolio/cases/research-step-day.webp';
import stepTime from '@src/assets/portfolio/cases/research-step-time.webp';
import stepContact from '@src/assets/portfolio/cases/research-step-contact.webp';
import ticket from '@src/assets/portfolio/cases/research-ticket.webp';
import coverResearchFirstCro from '@src/assets/portfolio/covers/research-first-cro.webp';

export const researchFirst: CaseStudyItem = {
  kind: 'case-study',
  slug: 'research-first-cro',
  shortTitle: 'Research-first CRO',
  title: 'Research-first CRO: should we move the booking button?',
  summary: 'A branch booking page that asks one question at a time and folds each answer into a line you can change. The new flow is live on the mobile storefront. Customer testing and conversion impact are still unverified.',
  category: 'CRO & UX Research',
  categories: ['UX/UI & Mobile', 'E-commerce', 'AI & Automation'],
  featured: true,
  year: '2026',
  role: DESIGNER_ROLE,
  context: 'CRO-001 · mobile storefront live 23 December 2026 · follow-up QA',
  tools: 'Funnel analysis, journey mapping, Figma, interactive prototypes',
  tags: ['CRO', 'UX research', 'Experiment design'],
  team: 'Design, marketing and engineering',
  cardBg: '#102f2c',
  thumbnail: coverResearchFirstCro,
  thumbnailAlt: 'Large word fold on a dark green glow above three phones: choosing a branch, choosing a time under two folded answers, and a ticket to check before sending',
  coverImage: coverResearchFirstCro,
  coverAlt: 'Large word fold on a dark green glow above three phones: choosing a branch, choosing a time under two folded answers, and a ticket to check before sending',
  sections: [
    section('overview', [
      { type: 'callout', label: 'Where it stands, 24 December 2026', text: 'The new booking flow went live on the mobile storefront on 23 December. I completed a booking from start to finish in an internal QA check. Updating the individual branch pages and follow-up QA are still in progress. Customer testing and conversion impact are not yet verified.' },
      { type: 'p', text: 'A request to move a button sounds straightforward. But a broken confirmation event, a campaign promising instant access and a calendar buried below a form can all produce the same chart. Each calls for a different response.' },
      { type: 'callout', label: 'The brief I designed for', text: 'Can someone on a phone find an available Saturday appointment before sharing a phone number?' },
      { type: 'p', text: 'So I wrote a playbook with eight stages, then used it on a real branch booking page. That first round is CRO-001. The playbook also sits behind Loop, the larger system I designed to connect each round to the next.' },
      { type: 'images', items: [{ src: loop, alt: 'Eight stages in a loop: brief, evidence, UX, UI, prototype, decision, result and improve', caption: 'One round tests one main hypothesis. The proposed pace is four weeks per round.' }] },
      { type: 'note', text: 'The screens here are redrawn with the brand removed. Branch names, dates and contact details are samples. Booking figures stay with the team, so I describe what they showed in words.' },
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
      { type: 'p', text: 'I count mobile sessions with a confirmed booking once, divided by mobile sessions that reached the booking page. Taps are a diagnostic signal. Counting them as bookings would reward repeat taps on an unresponsive button.' },
      { type: 'h3', text: 'What earns a place in the brief?' },
      { type: 'list', items: [
        'Record the value, sample size, source, query, dates and device. Sum daily counts across complete days before calculating the rate.',
        'Require two independent sources of real evidence. Record missing data and any campaign, holiday or site change that could affect the comparison.',
        'Have a second reviewer rerun the main query. My review rule pauses the brief if the figures differ by more than 5%. This checks reproducibility, not statistical significance.',
      ] },
      { type: 'p', text: 'AI can flag missing fields and suggest competing explanations. I keep raw data local, use read-only sources and give simulations only public page content. A person reviews the aggregate brief before sharing it.' },
      { type: 'h3', text: 'What the final plan locked in' },
      { type: 'p', text: 'The plan for CRO-001 fixed the questions and the measures before any design work started.' },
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
      { type: 'p', text: 'The direction that went ahead is closest to C. The booking form leads the page, and it borrows from B by asking for the branch first.' },
      { type: 'h3', text: 'Then three ways to dress it' },
      { type: 'p', text: 'All three versions below share the same four questions in the same order. They differ in how much the page shows around them.' },
      { type: 'table', caption: 'Three versions of the same booking flow', head: ['Version', 'What it gives', 'What it costs', 'Decision'], rows: [
        ['Plain', 'The quickest to read and the lightest to load.', 'No pictures. It looks simple.', 'Chosen'],
        ['Store photos', 'Tapping a branch turns its photo into the page cover, so you know the storefront when you arrive.', 'Photos load on the first screen and need replacing when a store moves.', 'Kept aside'],
        ['A travelling character', 'It moves from home to the store as you answer, so you can see how far is left.', 'The most work to build, and it needs the brand team first.', 'Kept aside'],
      ] },
    ]),
    section('design', [
      { type: 'h3', text: 'One question open at a time' },
      { type: 'p', text: 'The page asks four things: branch, day, time, then name and phone. When you answer one, it folds into a single line and the next one opens. You stay on the same page and can see everything you have chosen.' },
      { type: 'images', cols: 2, items: [
        { src: stepBranch, alt: 'Step 1 open with six branches and a button to find the nearest one. Steps 2 to 4 wait below.', caption: '1. Branch. Nothing is chosen for you. The page asks for your location only if you tap to find the nearest one.' },
        { src: stepDay, alt: 'The branch folded into a ticket line with a Change button. Step 2 shows seven days with their dates.', caption: '2. Day. Seven days always include a weekend.' },
        { src: stepTime, alt: 'Branch and day folded into lines. Step 3 shows all eighteen arrival times.', caption: '3. Time. All 18 times open as soon as you pick a day.' },
        { src: stepContact, alt: 'Branch, day and time folded into lines. Step 4 asks for a name and a phone number.', caption: '4. Name and phone. The fields match the ones at checkout.' },
      ] },
      { type: 'h3', text: 'Change one answer, keep the rest' },
      { type: 'p', text: 'Every folded line has its own Change button. It opens that question only and leaves the other answers alone. An early draft made the button 24px high, which was too small to tap comfortably. It is now 48px.' },
      { type: 'h3', text: 'Check it, then send it' },
      { type: 'p', text: 'Some people had been sending the form again to correct a detail. So the last step shows a ticket to check first. If sending fails, the page says so, keeps what was typed and offers one button to try again.' },
      { type: 'images', items: [{ src: ticket, alt: 'Three phones: a ticket to check with Confirm and Go back and edit, a success page with a tick, and a failed page that keeps the details with a Try again button', caption: 'The same ticket stays with you from the check to the result.' }] },
    ]),
    section('validate', [
      { type: 'h3', text: 'Where each decision came from' },
      { type: 'p', text: 'I listed 20 decisions on the chosen page and marked the source of each. Six came from real data, eleven were team requests and three are still guesses. A request can be a good idea. It just should not be presented as evidence.' },
      { type: 'table', caption: 'Five of the 20 decisions', head: ['Decision', 'Reason', 'Source'], rows: [
        ['Let people choose the branch', 'The page used to preselect one, and most bookings went to another.', 'Real data'],
        ['Show seven days', 'Many visits fall on a weekend. Four days sometimes missed it.', 'Real data'],
        ['Show every time at once', 'Bookings are spread across the day. Hiding the less common times would hide them from many people.', 'Real data'],
        ['Open the times when a day is tapped', 'It removes one more tap.', 'Team request'],
        ['Ask for location only on tap', 'We suspect the prompt on arrival makes people hesitate.', 'Still a guess'],
      ] },
      { type: 'h3', text: 'What we still do not know' },
      { type: 'list', items: [
        'Where people give up. The booking records only include people who finished.',
        'Whether the new page is faster. We have counted taps but have not timed anyone.',
        'Which times each branch can really accept. This needs to be verified with the stores.',
      ] },
      { type: 'callout', label: 'Proposed task for five participants', text: 'You have Saturday afternoon free. Book a visit to a branch that suits you.' },
      { type: 'p', text: 'I would watch where people start, what they expect a tap to do and when they decide to leave, and time them in the same sessions. Five sessions can expose misunderstandings. A conversion estimate needs the measurement plan below.' },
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
      { type: 'p', text: 'So far there is a playbook, a plan, a chosen design with its states drawn, and a record of why it looks this way. The new flow is live on the mobile storefront, and I completed a booking in an internal QA check. That confirms the test booking worked, not that customers find it easier or that conversion has improved. Those results still need to be measured.' },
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
      { type: 'article', href: '/portfolio/loop/loop-ux-research.pdf', label: 'Open the CRO research deck from 18 December as a PDF', lang: 'en' },
      { type: 'article', href: '/ux-research-before-redesign/', label: 'Read what I check before moving a button, in Thai' },
      { type: 'article', href: '/choose-prototype-with-evidence/', label: 'Read how I choose between three prototypes, in Thai' },
      { type: 'article', href: '/ux-research-methods-by-stage/', label: 'Read how I match a research method to the question, in Thai' },
    ]),
  ],
  related: ['loop', 'work-os'],
};
