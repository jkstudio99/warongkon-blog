import { section, type CaseStudyItem } from '../case-study-types';
import mark from '@src/assets/portfolio/cases/loop-mark.png';
import copy from '@src/assets/portfolio/cases/loop-copy.png';
import reviews from '@src/assets/portfolio/cases/loop-reviews.png';
import note from '@src/assets/portfolio/cases/loop-note.png';
import match from '@src/assets/portfolio/cases/loop-match.png';
import track from '@src/assets/portfolio/cases/loop-track.png';
import coverLoopFigmaPlugin from '@src/assets/portfolio/covers/loop-figma-plugin.webp';

export const loopPlugin: CaseStudyItem = {
  kind: 'case-study',
  slug: 'loop-figma-plugin',
  shortTitle: 'Loop',
  title: 'Loop: four small tools inside Figma',
  summary: 'A Figma plugin that turns customer comments into design priorities, suggests button copy, checks design system details and drafts tracking events. It runs on local rules.',
  category: 'Design Tooling',
  categories: ['Software Product', 'Design System', 'AI & Automation'],
  featured: true,
  year: '2026',
  role: 'Product design, interface and plugin development',
  context: 'Internal tool · version 1.2',
  tools: 'Figma Plugin API, JavaScript, HTML and CSS',
  tags: ['Figma plugin', 'Customer feedback', 'Design system'],
  team: 'Solo, with AI coding support',
  cardBg: '#002355',
  thumbnail: coverLoopFigmaPlugin,
  thumbnailAlt: 'Four Loop plugin panels in orange, yellow, lilac and green: Reviews, Copy, Match and Track',
  coverImage: coverLoopFigmaPlugin,
  coverAlt: 'Four Loop plugin panels in orange, yellow, lilac and green: Reviews, Copy, Match and Track',
  sections: [
    section('overview', [
      { type: 'p', text: 'Before I design a product page, I need to know what customers are stuck on. Then each button needs the right words, the right component and the right tracking event. Those answers usually live in four different places, all outside the design file. Loop brings them into Figma, next to the layer I have selected.' },
      { type: 'callout', label: 'The goal', text: 'Answer four everyday design questions without leaving the design file.' },
      { type: 'note', text: 'The screens show version 1.2 with sample data, and store names have been removed. The plugin interface is in Thai and the suggested button copy is in Traditional Chinese, because the storefronts it was made for serve Taiwan.' },
    ]),
    section('discover', [
      { type: 'p', text: 'The starting point was a set of small questions that come up while designing a page. None of them is hard. Each one means opening another file, and that makes it easy to skip. A public case study from another product team, which built small Figma tools for its own system, showed me that the answers could live in the editor.' },
      { type: 'table', caption: 'Four questions and where the answer usually lives', head: ['Question', 'Usual source'], rows: [
        ['What does this page need to answer first?', 'Reviews, chats and ad comments'],
        ['Does this button say what will happen?', 'Copy guidelines and older pages'],
        ['Is this the right variant, colour and size?', 'The design system documentation'],
        ['What should we record when it is tapped?', 'The tracking plan'],
      ] },
    ]),
    section('define', [
      { type: 'p', text: 'Each question became a tool with a one-word name and its own accent colour. The order follows the work: listen to people, write the words, match the system, then plan what to measure.' },
      { type: 'cards', items: [
        { title: 'Reviews', text: 'Find the three topics customers raise most.' },
        { title: 'Copy', text: 'Suggest button text that fits the action.' },
        { title: 'Match', text: 'Find the right variant, token and minimum size.' },
        { title: 'Track', text: 'Draft the event a developer needs to add.' },
      ] },
      { type: 'p', text: 'I decided early that Loop would use rules instead of a language model. Design files can hold unreleased work, and I wanted the same input to give the same answer every time. The manifest sets network access to none, and there are no keys to manage.' },
    ]),
    section('ideate', [
      { type: 'p', text: 'The name and the mark came from the same idea. Work goes out, feedback comes back, and the next version starts there. One line crosses itself and returns, so the mark still reads as a loop at the size of a plugin icon.' },
      { type: 'images', items: [{ src: mark, alt: 'The Loop mark, a continuous infinity line, with four accent colours for the four tools', caption: 'One mark and four accents. Orange for Reviews, yellow for Copy, lilac for Match and green for Track.' }] },
    ]),
    section('design', [
      { type: 'h3', text: 'What changed in version 1.2' },
      { type: 'p', text: 'In version 1.1 the feedback tab was called Voice. It sat second and showed a bar chart of topics. The chart told me what people mentioned, but left me to work out what to do about it. I renamed the tab Reviews, moved it to the front and replaced the chart with three answers the page should give.' },
      { type: 'table', caption: 'From counting comments to planning a page', head: ['Part', 'Version 1.1', 'Version 1.2'], rows: [
        ['When it is used', 'After writing copy', 'Before designing the page'],
        ['What it shows', 'A bar for every topic', 'The top three topics, ranked'],
        ['What comes with it', 'A count', 'A count, what to answer and where to put it'],
        ['Where it goes', 'Totals copied to the clipboard', 'A note beside the frame, or text for the brief'],
      ] },
      { type: 'images', items: [{ src: note, alt: 'A mobile product page frame in Figma with an orange note beside it listing three topics the page should answer', caption: 'A recreation of the note with sample data. It ranks returns, delivery and choosing a model, then says where each answer belongs on the page.' }] },
      { type: 'p', text: 'The note lands 60 pixels to the right of the selected frame. It adds one new frame and changes nothing else, so the priorities stay in view while I design and can be deleted when I finish.' },
      { type: 'h3', text: 'One pattern for four tabs' },
      { type: 'p', text: 'All four tabs share one pattern. The selected layer or pasted text sits at the top, the answer sits in the middle and the action stays at the bottom. Learning one tab should be enough to use the others.' },
      { type: 'images', cols: 2, items: [
        { src: reviews, alt: 'The Reviews tab ranking three topics from six sample comments, with a suggested answer and place for each', caption: 'Reviews takes one comment per line, with names and contact details removed first. The result can go beside the frame or into the brief.' },
        { src: copy, alt: 'The Copy tab suggesting alternative button text for the selected layer', caption: 'Copy reads the intent first. Buying, booking a branch and submitting a form get different suggestions, and each suggestion explains itself. It can be edited before it is applied.' },
        { src: match, alt: 'The Match tab showing a recommended button variant with its tokens, icon, minimum height and a prompt for Figma Make', caption: 'Match suggests a variant from the role of the button, with its tokens, icon and 44px minimum height. It also writes a prompt to paste into Figma Make.' },
        { src: track, alt: 'The Track tab showing an event name and a small payload ready to copy', caption: 'Track drafts an event with three fields: the event name, the page path and the interface language.' },
      ] },
      { type: 'h3', text: 'Two events that look alike' },
      { type: 'p', text: 'Tapping the booking button and completing a booking are different moments. Loop names them “store_booking_submit” and “store_booking”, and explains that the second should fire only after the server confirms. Counting taps as bookings would make the chart look better than the business.' },
    ]),
    section('validate', [
      { type: 'p', text: 'A plugin that edits someone’s file has to be careful. Loop changes one text layer at a time, and Figma’s own Undo reverses it. It loads the font first, then checks the layer again before writing, in case the selection or the text changed while it was waiting.' },
      { type: 'table', caption: 'What Loop refuses to edit', head: ['Layer', 'Reason'], rows: [
        ['Locked layers', 'Someone locked them on purpose'],
        ['Text with mixed styles', 'Replacing it would flatten the formatting'],
        ['Missing fonts', 'Figma cannot write text without the font'],
        ['Text bound to a variable', 'The change belongs in the variable'],
        ['Main components', 'One edit could reach every copy'],
      ] },
      { type: 'p', text: 'It also sets limits: 160 characters per text, 60 selected items and 600 layers per read. Both test scripts pass on version 1.2. They cover the four tabs, the ranking in Reviews, the note beside the frame, the copy intents, the event schemas, changing the selection, locked layers, stale text and undo.' },
      { type: 'note', text: 'The scripts use a browser and a simulated version of the Figma API. That does not replace trying the plugin in a large, messy design file.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'Version 1.2 installs as a local plugin from my own Figma account. It opens with demo data, so each tab shows a useful example before anything is selected.' },
      { type: 'list', items: [
        'The main code, interface and manifest',
        'Two test scripts for the plugin and its interface',
        'A brand kit with the mark, accents and Figma cover art',
        'A short guide to what each tool can and cannot do',
      ] },
    ]),
    section('outcome', [
      { type: 'p', text: 'The four questions now have one place to go. I have not published Loop to the Figma Community, used it on a live project or measured how much time it saves.' },
      { type: 'p', text: 'The next step is a two-week trial on real work. I plan to record the time each job takes, how many jobs use Loop, and whether people want to keep it.' },
      { type: 'h3', text: 'Known limits' },
      { type: 'list', items: [
        'Reviews matches keywords. It can miss sarcasm and topics it has no words for, so the original comments still need reading.',
        'Match recommends tokens. It does not bind Figma variables for you.',
        'Track writes the event for a developer to copy. It sends nothing to an analytics tool.',
      ] },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'The naming, the mark, the interface, the rules behind each tool and the final checks.' },
        { title: 'What I decided', text: 'Rules first. If a model comes later, Reviews is the likely place, once it is clear how customer comments would be handled.' },
        { title: 'What I learned', text: 'A count is only useful when it points to a next step. That is why Reviews now says what to answer and where.' },
        { title: 'What I would improve', text: 'Let a team edit the copy rules and token names without touching the code.' },
      ] },
      { type: 'article', href: '/build-small-figma-plugin/', label: 'Read how I scoped the plugin, in Thai' },
      { type: 'article', href: '/figma-chatgpt-feedback/', label: 'Read about sorting design feedback in ChatGPT, in Thai' },
    ]),
  ],
  related: ['research-first-cro', 'work-os'],
};
