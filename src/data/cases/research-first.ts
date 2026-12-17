import { section, type CaseStudyItem } from '../case-study-types';
import cover from '@src/assets/portfolio/cases/research-first.png';

export const researchFirst: CaseStudyItem = {
  kind: 'case-study',
  slug: 'research-first-cro',
  shortTitle: 'Research-first CRO',
  title: 'Should we move the booking button?',
  summary: 'I designed a research workflow for deciding when a drop in mobile bookings calls for a UI change, a tracking fix or a better question.',
  category: 'UX Research',
  categories: ['UX/UI & Mobile', 'E-commerce', 'AI & Automation'],
  featured: true,
  year: '2026',
  role: 'Senior Digital Designer',
  context: 'CRO workflow proposal · illustrative booking scenario',
  tools: 'Funnel analysis, journey mapping, interactive prototypes',
  tags: ['UX research', 'Experiment design', 'AI review'],
  team: 'Design, marketing and engineering',
  cardBg: '#102f2c',
  thumbnail: cover,
  thumbnailAlt: 'Booking journey from page view to confirmation',
  coverImage: cover,
  coverAlt: 'A mobile booking flow with a checkpoint between tapping Book and receiving confirmation',
  sections: [
    section('overview', [
      { type: 'p', text: 'A request to move a button sounds straightforward. But a broken confirmation event, a campaign promising instant access and a calendar buried below a form can all produce the same chart. Each calls for a different response.' },
      { type: 'callout', label: 'The brief I designed for', text: 'Can someone on a phone find an available Saturday appointment before sharing a phone number?' },
      { type: 'note', text: 'This example illustrates the decision process. The study plan and booking scenario do not report customer data or test results.' },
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
    ]),
    section('ideate', [
      { type: 'h3', text: 'Two routes through the same form' },
      { type: 'steps', items: [{ title: 'Choose branch' }, { title: 'Enter details' }, { title: 'See times' }, { title: 'Confirm' }] },
      { type: 'p', text: 'In this example, a visitor who needs a Saturday slot must give up a phone number just to find out whether the trip is possible. I would test the following order while holding the campaign and button placement steady.' },
      { type: 'steps', items: [{ title: 'Choose branch' }, { title: 'See times' }, { title: 'Enter details' }, { title: 'Confirm' }] },
    ]),
    section('design', [
      { type: 'cards', items: [
        { title: 'Availability', text: 'Show open slots first. Can someone rule out a busy branch sooner?' },
        { title: 'Wayfinding', text: 'Make the branch selector look interactive. Can someone tell where to start?' },
        { title: 'Trust', text: 'Explain why a phone number is needed. Can someone predict what happens next?' },
      ] },
      { type: 'p', text: 'I would reuse the existing components at 390px and 1440px, with touch targets at least 44px across. Each path needs a way back when a slot disappears, including a way to change branches without losing the selected day.' },
    ]),
    section('validate', [
      { type: 'callout', label: 'Proposed task for five participants', text: 'You have Saturday afternoon free. Find an appointment you could make.' },
      { type: 'p', text: 'I would watch where people start, what they expect a tap to do and when they decide to leave. Five sessions can expose misunderstandings. A conversion estimate needs a separate measurement plan.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'The workflow gives people three decisions. First, approve the evidence brief. Next, choose one hypothesis based on evidence, likely impact and effort, and record why the others can wait. Finally, check the events and failure states on the implemented page before launch.' },
    ]),
    { ...section('outcome', [
      { type: 'p', text: 'The deliverable is a reusable workflow, a one-page brief and a decision record. I would rerun the same query over equal windows with matching weekdays and check page speed, dead taps and booking steps alongside the completion rate.' },
      { type: 'note', text: 'If a promotion starts on launch day, a before-and-after comparison cannot isolate the effect of the redesign.' },
    ]), title: 'Measurement plan' },
    section('reflection', [
      { type: 'p', text: 'The line I care about most in a design review is the one between what we saw and what we inferred. “Tapped the branch name twice” belongs on the flow. “Wanted a Saturday slot” belongs on the list of questions for the next conversation.' },
      { type: 'article', href: '/ux-research-before-redesign/', label: 'Read the booking example in Thai' },
    ]),
  ],
  related: [],
};
