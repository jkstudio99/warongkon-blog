import type { CaseStudyItem } from '../case-study-types';
import { section } from '../case-study-types';
import home from '@src/assets/portfolio/cases/loopio-home.jpg';
import color from '@src/assets/portfolio/cases/loopio-color.jpg';
import typeImg from '@src/assets/portfolio/cases/loopio-type.jpg';
import tokenMap from '@src/assets/portfolio/cases/loopio-token-map.jpg';
import button from '@src/assets/portfolio/cases/loopio-button.jpg';
import textField from '@src/assets/portfolio/cases/loopio-text-field.jpg';
import select from '@src/assets/portfolio/cases/loopio-select.jpg';
import dataFeedback from '@src/assets/portfolio/cases/loopio-data-feedback.jpg';
import workspace from '@src/assets/portfolio/cases/loopio-workspace.jpg';
import workspaceDialog from '@src/assets/portfolio/cases/loopio-workspace-dialog.jpg';
import mobile from '@src/assets/portfolio/cases/loopio-mobile.jpg';
import flow from '@src/assets/portfolio/cases/loopio-flow.jpg';
import coverLoopio from '@src/assets/portfolio/covers/loopio-design-system.webp';

export const loopioDesignSystem: CaseStudyItem = {
  kind: 'case-study',
  slug: 'loopio-design-system',
  shortTitle: 'Loopio Design System',
  title: 'Loopio Design System: one shared language for web, iOS and Android',
  summary:
    'I rebuilt a product UI kit as a token-first draft beside the old library: semantic colour roles, 152 component variants on seven pages, and a review screen that shows the parts working together.',
  category: 'Design System',
  categories: ['Design System', 'UX/UI & Mobile', 'Software Product'],
  featured: true,
  year: '2026',
  role: 'Design System Designer',
  context: 'Draft v2 of a product UI kit in Figma, November 2026',
  tools: 'Figma Variables, Figma components and prototyping, Figma MCP, Claude Code',
  tags: ['Design tokens', 'Figma variables', 'Components', 'Accessibility'],
  team: 'Solo designer, with AI agents for builds and separate review passes',
  cardBg: '#eef3ff',
  thumbnail: coverLoopio,
  thumbnailAlt: 'Loopio design system home, a review workspace on desktop and the same workspace on a phone',
  coverImage: coverLoopio,
  coverAlt: 'Large loopio wordmark over a blue glow, with the review workspace on desktop and phone, colour tokens and status badges',
  sections: [
    section('overview', [
      { type: 'p', text: 'The Loopio UI kit had grown to 233 components across web, iOS and Android. Colours, spacing and type sizes lived in several places, so the same blue could be typed in by hand on one screen and pulled from a variable on the next. I built a second version beside the old library, starting from tokens and ending with a real product screen.' },
      { type: 'stats', source: 'Figma draft file and audit notes, 21 November 2026', items: [
        { value: '152', label: 'component variants on 7 pages' },
        { value: '60', label: 'variables in 4 collections' },
        { value: '6.38:1', label: 'brand blue on white' },
      ] },
      { type: 'images', items: [{ src: home, alt: 'Loopio design system home with search, a system preview and version details', caption: 'The home page: search first, then foundations, components and what changed.' }] },
    ]),
    section('discover', [
      { type: 'p', text: 'I started with an audit of the baseline kit before drawing anything new.' },
      { type: 'list', items: [
        '233 components in the baseline, with 12 that every product screen depends on.',
        'Several duplicate sets for the same control, with no clear owner.',
        'Spacing and radius variables from the published library did not resolve fully when used in a new file.',
        'Font size and line height were often set by hand instead of through a text style.',
      ] },
      { type: 'p', text: 'Branching was not available on the current Figma plan, so the work could not happen on a branch of the library. Teams were still shipping with the old kit, so changing the shared components in place was not an option either.' },
    ]),
    section('define', [
      { type: 'callout', label: 'Problem', text: 'How can a cleaner token layer and component set be built and reviewed while teams keep using the old kit?' },
      { type: 'cards', items: [
        { title: 'Roles before values', text: 'Components use roles such as text/primary or brand/primary. Raw colour values stay hidden from the picker.' },
        { title: 'Beside, not over', text: 'The draft lives in its own file. Shared components stay untouched until the draft is approved.' },
        { title: 'No evidence, no done', text: 'Every family ships with documentation, a desktop review, a mobile review and an audit note.' },
      ] },
    ]),
    section('ideate', [
      { type: 'h3', text: 'From value to product screen' },
      { type: 'steps', items: [
        { title: 'Primitive', text: '19 hidden colour values' },
        { title: 'Semantic role', text: '22 roles, all aliased' },
        { title: 'Component', text: '152 variants' },
        { title: 'Product pattern', text: 'Review workspace' },
      ] },
      { type: 'p', text: 'Every variable has a description, a scope and code syntax for web, iOS and Android, so a developer can find the matching name on each platform. Spacing uses ten steps on a 4px rhythm, from 4 to 80, with six radius values and three stroke widths.' },
      { type: 'images', cols: 2, items: [
        { src: color, alt: 'Semantic colour roles beside the hidden primitive values', caption: 'Components use roles. Primitive values stay hidden.' },
        { src: typeImg, alt: 'Typography table for Noto Sans Thai with desktop and mobile sizes', caption: 'One type scale for Thai and English, with desktop and mobile modes.' },
      ] },
      { type: 'h3', text: 'One change, every screen' },
      { type: 'p', text: 'The first brand blue, #1563FF, measured 4.93:1 against white. That passes for normal text, but it left little room once hover and pressed layers were added. I changed the primitive to #004EEB, which measures 6.38:1. Because brand/primary is an alias, every bound fill, stroke and label updated without rebinding a single layer.' },
    ]),
    section('design', [
      { type: 'h3', text: 'Seven component pages' },
      { type: 'table', caption: 'Component families in draft v2', head: ['Family', 'Variants', 'Key decision'], rows: [
        ['Button', '40 (web 16, iOS 12, Android 12)', 'A set per platform, no size axis. Destructive is a fourth level, not a local red fill.'],
        ['Text Field', '10', 'The input row stays 48px in every state, so an error message does not move the layout.'],
        ['Select', '14 (10 triggers, 4 menu rows)', 'The selected row is semibold on a tint, so it does not rely on colour alone.'],
        ['Controls', '28 (checkbox, radio, switch)', 'A 48px row and a 2px focus ring offset by 4px.'],
        ['Data & Feedback', '24', 'Table header and rows share one grid: 24 / 280 / 140 / 140 / 104.'],
        ['Link', '8', 'The underline lives in text styles, so a label override keeps it.'],
        ['Catalog Additions', '28', 'Icon Button, Progress, Empty State and Avatar close the index.'],
      ] },
      { type: 'images', items: [{ src: button, alt: 'Button documentation with four hierarchies and their states', caption: 'One action, four levels. Hover and pressed come from state layers, not extra properties.' }] },
      { type: 'images', cols: 2, items: [
        { src: textField, alt: 'Text field documentation with outline and filled styles', caption: 'Text Field: label, input, icon slots and one message line.' },
        { src: select, alt: 'Select documentation with an open menu and a selected row', caption: 'Select: the same 48px control, with a separate menu surface.' },
      ] },
      { type: 'images', items: [{ src: dataFeedback, alt: 'Badge documentation with subtle and solid tones', caption: 'Data & Feedback: words first, tone second.' }] },
      { type: 'h3', text: 'Proving it on a product screen' },
      { type: 'p', text: 'A library can look complete and still fail when the pieces meet. I built a review workspace from 11 of the components: table rows, badges, avatars, checkboxes, an alert, progress, a card, links, buttons, an empty state and a dialog. It has default, empty and delete states on desktop and mobile, joined by 10 prototype links.' },
      { type: 'images', items: [{ src: workspace, alt: 'Review workspace with a table of reviews, an alert and a coverage card', caption: 'Desktop: table and side rail built only from library parts.' }] },
      { type: 'images', cols: 2, items: [
        { src: workspaceDialog, alt: 'Delete confirmation dialog over the review table', caption: 'The delete dialog names the review and uses the Destructive button.' },
        { src: mobile, alt: 'Mobile review list and mobile delete dialog', caption: 'Mobile swaps the table for a record list and keeps 44px targets.' },
      ] },
      { type: 'images', items: [{ src: flow, alt: 'Flow map with default, filtered empty and delete review paths', caption: 'Three paths: default, filtered empty and delete.' }] },
    ]),
    section('validate', [
      { type: 'h3', text: 'Checks on the file' },
      { type: 'list', items: [
        '1,157 of 1,157 text layers use a text style.',
        '1,601 fills and 157 strokes are bound to variables, with no raw colours.',
        'No clipped or overflowing text in the final audit.',
        'Text contrast on white: primary 11.22:1, secondary 5.78:1, tertiary 4.83:1, brand 6.38:1.',
      ] },
      { type: 'h3', text: 'What the review passes caught' },
      { type: 'p', text: 'Separate review passes looked at the screens without seeing how they were built. Each pass returned issues until the last fixes were in.' },
      { type: 'table', caption: 'Issues found and how they were fixed', head: ['Found', 'Fix'], rows: [
        ['Table rows sat about 50px left of their headers', 'Header and rows moved to one shared grid'],
        ['The mobile delete dialog named a review that was not on screen', 'The dialog now names the visible selected row'],
        ['Selected row text measured 4.19:1', 'Changed to text/secondary on bg/info, 5.0:1'],
        ['Copied Destructive buttons lost their label property, so overrides did nothing', 'Reconnected on all 10 new variants'],
        ['A label override removed the link underline', 'Underline moved into two link text styles'],
      ] },
    ]),
    section('deliver', [
      { type: 'p', text: 'The token map shows where each old value lives and what replaces it in the draft. Old collections stay in place and remote components keep their bindings until a migration is approved.' },
      { type: 'images', items: [{ src: tokenMap, alt: 'Token map from the current kit to draft v2 with a status for each row', caption: 'Alias, bound, style or deferred: one status for every old value.' }] },
    ]),
    section('outcome', [
      { type: 'p', text: 'Draft v2 is complete and waiting for review. It has not been published, so there is no adoption figure yet.' },
      { type: 'table', caption: 'Done and still open', head: ['Done', 'Still open'], rows: [
        ['Light mode tokens with code names for three platforms', 'Dark mode waits for an approved dark palette'],
        ['152 variants with docs and desktop and mobile reviews', 'No browser accessibility audit yet'],
        ['Review workspace with 10 prototype links', 'Static data, no create dialog or more menu yet'],
        ['Draft file beside the library', 'Old sets not migrated, shared components unchanged'],
      ] },
      { type: 'article', href: '/loopio-design-system-v2/', label: 'Read how the draft was built, in Thai' },
      { type: 'h3', text: 'What I would measure next' },
      { type: 'list', items: ['Share of product screens that use semantic roles only.', 'Detached instances per release.', 'Questions raised in design to code handoff.'] },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'Audit, token model, component families, documentation, the product pattern and the review loop.' },
        { title: 'What I decided', text: 'To build beside the library instead of over it, and to put every limit in writing.' },
        { title: 'What I learned', text: 'A real screen finds problems that a tidy component page hides, such as a table that drifts from its header.' },
        { title: 'What I would improve', text: 'Run a browser accessibility audit and agree on interaction tokens before publishing.' },
      ] },
    ]),
  ],
  related: ['lunio-design-system', 'agentic-design-delivery', 'loop'],
};
