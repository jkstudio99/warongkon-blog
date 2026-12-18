import { section, type CaseStudyItem } from '../case-study-types';
import gates from '@src/assets/portfolio/cases/work-os-gates.png';
import missing from '@src/assets/portfolio/cases/work-os-missing.png';
import lint from '@src/assets/portfolio/cases/work-os-lint.png';
import coverWorkOs from '@src/assets/portfolio/covers/work-os.webp';

export const workOs: CaseStudyItem = {
  kind: 'case-study',
  slug: 'work-os',
  shortTitle: 'Work OS',
  title: 'A work hub that checks the message before I send it',
  summary: 'A personal system that turns rough notes into clear handoffs, catches missing details and conflicting dates, and leaves the send button to me.',
  category: 'AI Workflow',
  categories: ['AI & Automation', 'Software Product'],
  featured: true,
  year: '2026',
  role: 'Workflow design, interface and automation',
  context: 'Personal work system · still changing',
  tools: 'Claude, JavaScript, Python, Telegram',
  tags: ['Workflow design', 'Message checks', 'Human review'],
  team: 'Solo, with AI support',
  cardBg: '#1c46b4',
  thumbnail: coverWorkOs,
  thumbnailAlt: 'Large work os wordmark on a blue glow over a draft message with missing fields flagged and the six-step flow',
  coverImage: coverWorkOs,
  coverAlt: 'Large work os wordmark on a blue glow over a draft message with missing fields flagged and the six-step flow',
  sections: [
    section('overview', [
      { type: 'p', text: 'Finishing a design is only part of the job. Someone has to tell the developer what is ready, tell the reviewer what went live and remember who owes a reply. One wrong date in that message can cost the team a round of questions.' },
      { type: 'p', text: 'I built a small hub around that moment. It writes the first draft from my notes and checks it. I read it and press send.' },
      { type: 'note', text: 'The screens show the real tool in Thai with sample tasks, people and links.' },
    ]),
    section('discover', [
      { type: 'p', text: 'I started with what makes a handoff message hard to act on. Better wording does not help when a fact is missing or two facts disagree.' },
      { type: 'list', items: [
        'A “Ready to Dev” note with no due date.',
        'A heading that says one date while the detail line says another.',
        'A “Go Live” message for a date that has not arrived.',
        'Two tasks sharing one link because it was copied from the line above.',
      ] },
      { type: 'p', text: 'These are easy to miss when you wrote the message yourself. A computer can check every one of them.' },
    ]),
    section('define', [
      { type: 'p', text: 'I split the day into six gates. Work moves forward when a gate passes. Work that fails the check goes back to Do.' },
      { type: 'images', items: [{ src: gates, alt: 'Six gates: intake, store, do, check, send and write back', caption: 'The check can return work to the third gate. Nothing leaves at the fifth gate until a person presses send.' }] },
      { type: 'table', caption: 'What each gate has to settle', head: ['Gate', 'Question'], rows: [
        ['Intake', 'What is being asked, by whom and by when?'],
        ['Store', 'Which single place holds the truth about this?'],
        ['Do', 'What is the next piece of work?'],
        ['Check', 'Is it complete, and do the facts agree?'],
        ['Send', 'Have I read it, and is this the right person?'],
        ['Write back', 'What changed, and where did I record it?'],
      ] },
    ]),
    section('ideate', [
      { type: 'h3', text: 'Where a model helps and where a rule is better' },
      { type: 'p', text: 'Claude can split a rough note into fields because people write notes in many ways. Comparing two dates has one right answer, so a plain rule does it. I kept those jobs apart.' },
      { type: 'table', caption: 'Who does what', head: ['Job', 'Handled by'], rows: [
        ['Split a rough note into fields', 'Claude. Anything the note does not say stays blank.'],
        ['Build the message', 'One of eight fixed templates'],
        ['Find missing or conflicting facts', 'Rules that run in the browser'],
        ['Decide whether to send', 'Me'],
      ] },
    ]),
    section('design', [
      { type: 'h3', text: 'Make the gap visible' },
      { type: 'p', text: 'When a required field is empty, the draft shows a marker in that exact spot. I chose this over a guess because an invented date looks just as confident as a real one.' },
      { type: 'images', items: [{ src: missing, alt: 'A draft message with markers where the due date and other required details are missing', caption: 'Blank fields stay blank, and the warning names each one.' }] },
      { type: 'h3', text: 'Check messages written somewhere else' },
      { type: 'p', text: 'The checker also accepts pasted text. Paste two messages about the same task and it compares them, including the dates that should match.' },
      { type: 'images', items: [{ src: lint, alt: 'Two pasted messages with red warnings about a mismatched go-live date and two different due dates', caption: 'A sample pair for task 201. The heading and the go-live line disagree, and so do the two due dates.' }] },
    ]),
    section('validate', [
      { type: 'p', text: 'The tool looks for six kinds of problem before I copy a message.' },
      { type: 'list', items: [
        'A required field is empty or still holds a placeholder.',
        'The date in the heading differs from the due or go-live date.',
        'The message says something is live, but the date is in the future.',
        'The due date comes before the assigned date.',
        'Two tasks use the same link.',
        'The same task has different due dates in two messages.',
      ] },
      { type: 'note', text: 'A warning does not block the copy button. Two tasks can share a link for a good reason, and I should be the one who knows that.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'The hub runs as a web page and follows the same rules as a Telegram bot. The eight templates cover design handoff, release, feedback, blockers, follow-ups and meetings.' },
      { type: 'cards', items: [
        { title: 'Composer', text: 'Notes in, a checked draft out.' },
        { title: 'Follow-ups', text: 'Open items grouped by the person who has to act next.' },
        { title: 'Work map', text: 'Where each kind of information lives, with one source of truth per topic.' },
        { title: 'Model choice', text: 'A short guide to which model suits which job.' },
      ] },
    ]),
    section('outcome', [
      { type: 'p', text: 'I have a repeatable path from a rough note to a message that has been checked. I have not counted the errors it prevents or the time it saves.' },
      { type: 'h3', text: 'Known limits' },
      { type: 'list', items: [
        'It can tell that two dates disagree. It cannot tell which one is right.',
        'It checks that a link is present. I still open the link myself.',
        'The browser and the bot keep separate copies of the rules, so a change has to be made in both.',
        'Some of the background automations can still stall, so I check them by hand.',
      ] },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'The six gates, the templates, the rules, the interface and the decision to send.' },
        { title: 'What I decided', text: 'AI can draft a message. It cannot send one for me.' },
        { title: 'What I learned', text: 'A visible blank is more useful than a fluent guess.' },
        { title: 'What I would improve', text: 'Keep one set of rules for the browser and the bot, so they cannot drift apart.' },
      ] },
      { type: 'article', href: '/check-handoff-message/', label: 'Read the handoff checklist in Thai' },
    ]),
  ],
  related: ['loop', 'research-first-cro'],
};
