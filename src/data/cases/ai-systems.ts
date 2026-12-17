import type { CaseStudyItem } from '../case-study-types';
import { section } from '../case-study-types';
import agentCover from '@src/assets/portfolio/cases/agent-cover.jpg';
import shelf from '@src/assets/portfolio/cases/prompt-shelf.jpg';
import dsCover from '@src/assets/portfolio/cases/ds-cover.jpg';
import dsComponents from '@src/assets/portfolio/cases/ds-components.jpg';
import dsPrice from '@src/assets/portfolio/cases/ds-price.jpg';
import dsCommerce from '@src/assets/portfolio/cases/ds-commerce.jpg';
import dsType from '@src/assets/portfolio/cases/ds-type.jpg';
import dsTypeTable from '@src/assets/portfolio/cases/ds-type-table.jpg';
import dsStart from '@src/assets/portfolio/cases/ds-start.jpg';
import dsChangelog from '@src/assets/portfolio/cases/ds-changelog.jpg';

export const agenticDelivery: CaseStudyItem = {
  kind: 'case-study',
  slug: 'agentic-design-delivery',
  shortTitle: 'Agentic Delivery',
  title: 'Agentic design delivery: from weekly brief to checked draft',
  summary:
    'A working system where AI agents pick up design tasks, gather context, draft and run checks, while a person approves every step that matters.',
  category: 'AI & Automation',
  categories: ['AI & Automation', 'Software Product'],
  featured: true,
  year: '2026',
  role: 'Workflow Designer & Builder',
  context: 'Own working system for design delivery',
  tools: 'Claude Code, Codex, OpenCode, Rex, Apps Script, Lark, Figma MCP, Obsidian',
  tags: ['AI agents', 'Human review', 'Apps Script', 'Figma MCP'],
  team: 'Solo build, with developers receiving the handoff',
  liveUrl: 'https://learn-agents2-diagram.vercel.app/#diagram',
  liveLabel: 'Open the workflow diagram',
  cardBg: '#faf9f5',
  thumbnail: agentCover,
  thumbnailAlt: 'Diagram of the agentic design delivery workflow',
  coverImage: agentCover,
  coverAlt: 'Agentic design delivery workflow from brief to approved handoff',
  sections: [
    section('overview', [
      { type: 'p', text: 'Design tasks arrive every week inside a long slide deck. Someone has to notice the new ones, copy them into a tracker, collect context, design, check and hand off. I built a system that does the repetitive parts and stops for a person at each decision.' },
      { type: 'note', text: 'This is AI used as a delivery tool by a designer. It is not an AI product with external end users, and it is presented that way.' },
    ]),
    section('discover', [
      { type: 'h3', text: 'The manual workflow' },
      { type: 'list', items: [
        'Open the brief deck and look for new task codes by eye.',
        'Copy each task, owner and deadline into the tracker.',
        'Search old chats and files for earlier decisions.',
        'Draft, then check copy, design system use and accessibility by hand.',
      ] },
      { type: 'p', text: 'The risk was missed tasks and lost context. AI chats made the second problem worse, because each new session began with no memory of what had been decided.' },
    ]),
    section('define', [
      { type: 'callout', label: 'Problem', text: 'How might agents take over the repetitive parts of design delivery without being able to approve their own work?' },
      { type: 'cards', items: [
        { title: 'The brief is the source', text: 'Agents read the original slide. They do not work from a summary.' },
        { title: 'Maker and checker are separate', text: 'The agent that creates a draft never signs it off.' },
        { title: 'No evidence, no “done”', text: 'A result needs a file, a screenshot or a test output.' },
      ] },
    ]),
    section('ideate', [
      { type: 'h3', text: 'System architecture' },
      { type: 'diagram', data: {
        title: 'Agentic design delivery workflow',
        input: ['Weekly brief deck', 'Request from a person'],
        agent: ['Scout: read and scope', 'UX / Figma: draft', 'Copy: zh-TW check', 'Guard: design system', 'Critic + A11y: review'],
        review: ['Confirm scope', 'Approve the draft', 'Approve the handoff'],
        output: ['Figma draft', 'Handoff note', 'Tracker status'],
        tools: ['Apps Script', 'Lark', 'Figma MCP', 'Browser', 'Rex sessions'],
        knowledge: ['Design tokens', 'Second brain', 'Past decisions'],
        feedback: 'Rejected work returns to the agent with the reason',
      } },
      { type: 'h3', text: 'Intake' },
      { type: 'p', text: 'A script checks the deck every 15 minutes for new task codes, sends a message to the team chat and prepares a tracker record. The tracker held 43 task records when this case was written.' },
    ]),
    section('design', [
      { type: 'h3', text: 'Agent responsibilities' },
      { type: 'table', caption: 'Who does what in the design room', head: ['Role', 'Responsibility', 'Must hand over'], rows: [
        ['Scout', 'Reads the brief, existing pages and past decisions', 'Scope and open questions'],
        ['UX / Figma', 'Drafts the flow, states and screens', 'Editable Figma frames'],
        ['Copy', 'Checks Traditional Chinese wording', 'Corrections with reasons'],
        ['Design system guard', 'Checks tokens, components and layout rules', 'List of violations'],
        ['Critic and A11y', 'Reviews hierarchy, contrast and edge cases', 'Blockers and suggestions'],
        ['Person', 'Decides scope, quality and release', 'Approval or a reason to change'],
      ] },
      { type: 'h3', text: 'Where AI helps, and where a person decides' },
      { type: 'p', text: 'Before I give work to an agent I ask three questions: Can AI do this? Can AI do it better than a person? Does it still need human judgement? The questions come from the AXONS customer story published by Figma. I am applying them to my own work through AI agents and a Figma plugin.' },
      { type: 'table', caption: 'Human-AI collaboration workflow, proposed in December 2026', head: ['Work', 'AI agents and Figma plugin', 'Person'], rows: [
        ['UX research and customer insight', 'Group feedback and draft hypotheses', 'Talk to customers and judge the cause'],
        ['UX writing and localisation', 'Draft and check zh-TW copy in Figma', 'Approve tone and meaning'],
        ['Design system and components', 'Find wrong tokens and prepare states', 'Decide patterns and exceptions'],
        ['Prototyping and development handoff', 'Build a testable draft and write notes', 'Approve the flow and the release'],
        ['Analytics and performance tracking', 'List events and summarise changes', 'Choose the metric and call the result'],
      ] },
      { type: 'h3', text: 'Building software with the same idea' },
      { type: 'p', text: 'For code I use two published skill stacks, pstack and the mattpocock skills, across Claude Code, Codex and OpenCode. Rex keeps several agent sessions visible side by side. I did not create these stacks. My work is choosing them, connecting them to real tasks and setting the checks.' },
      { type: 'cards', items: [
        { title: 'pstack', text: 'Lead → Explain → Architect → Interrogate → Build with tests → Ship → Reflect.' },
        { title: 'mattpocock', text: 'Grill → Spec → Tickets → Implement with tests → Code review → PR → Debug.' },
      ] },
      { type: 'h3', text: 'Context: a second brain' },
      { type: 'p', text: 'An Obsidian vault stores raw sources, entity pages, decisions and a running log. Agents read it before they start. Only facts with a source are allowed in, and one role writes the summary so sessions do not overwrite each other.' },
      { type: 'h3', text: 'Prompts as a shared tool' },
      { type: 'p', text: 'Prompt Shelf is a Thai and English library of 38 prompts in 9 categories. Each one states a role, steps, a pass condition and deliverables. Most are adapted from public collections and keep their source credit.' },
      { type: 'images', items: [{ src: shelf, alt: 'Prompt Shelf library with categories and copy buttons', caption: 'Prompt Shelf: find a prompt by the job, then copy it.' }] },
      { type: 'h3', text: '3D production with agents' },
      { type: 'p', text: 'The same structure runs a Blender pipeline with four roles: Director, Builder, RenderFX and FinishQA. Seven stage gates separate brief, modelling, look, motion, render and delivery. Only one role may use the GPU for final renders, which prevents two heavy jobs from blocking one laptop.' },
    ]),
    section('validate', [
      { type: 'h3', text: 'Human approval checkpoints' },
      { type: 'steps', items: [
        { title: 'Scope', text: 'Before design starts' },
        { title: 'Draft', text: 'Before it is shared' },
        { title: 'Handoff', text: 'Before development' },
        { title: 'Cost or overwrite', text: 'Before paid or destructive actions' },
      ] },
      { type: 'h3', text: 'Output validation' },
      { type: 'p', text: 'A draft passes four gates: copy, design system, critique and accessibility. One recorded task went through all four with no blocking issue left open.' },
      { type: 'h3', text: 'Error handling and recovery' },
      { type: 'list', items: [
        'If the tracker cannot be written, the notification still carries the task link so a person can add it.',
        'Task codes already seen are stored, so a repeated run does not create duplicates.',
        'A failed gate returns the draft with a reason. It does not get silently fixed and approved.',
      ] },
    ]),
    section('deliver', [
      { type: 'h3', text: 'Security and data privacy' },
      { type: 'list', items: [
        'Secrets stay in environment storage and never enter prompts or the knowledge vault.',
        'Agents work on drafts. They do not deploy or message outside people without approval.',
        'Company documents and identifiers are left out of this case study.',
      ] },
    ]),
    section('outcome', [
      { type: 'p', text: 'The intake, tracker and review gates are in use. No time-saved figure is given because the manual process was never timed.' },
      { type: 'table', caption: 'Results and limits', head: ['What works', 'Known limits'], rows: [
        ['New tasks are detected and announced automatically', 'The scheduled check stopped for three days in December 2026 and needed a person to notice'],
        ['Draft and review are done by separate roles', 'Review agents can share the same blind spots, so a person still looks'],
        ['Decisions survive between sessions', 'The knowledge vault needs regular cleaning'],
      ] },
      { type: 'h3', text: 'Proposed success metrics' },
      { type: 'list', items: ['Time from a new brief to a confirmed scope.', 'Number of issues found after handoff.', 'Share of agent drafts accepted without rework.'] },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'Workflow design, agent roles, scripts, gates, knowledge structure and daily operation.' },
        { title: 'What I decided', text: 'To keep approval with a person, even where an agent could technically continue.' },
        { title: 'What I learned', text: 'Clear roles and a visible reason for each failure matter more than adding another agent.' },
        { title: 'What I would improve', text: 'Add monitoring to the scheduled check and time the process, so the next claim has a number behind it.' },
      ] },
    ]),
  ],
  related: ['lunio-design-system', 'lunio-taiwan-ecommerce', 'dash-diet-plus'],
};

export const designSystem: CaseStudyItem = {
  kind: 'case-study',
  slug: 'lunio-design-system',
  shortTitle: 'Design System',
  title: 'Lunio design system: one set of tokens for five brand themes',
  summary:
    'A token-based design system with public documentation, connecting Figma variables to shadcn/ui components for a Taiwan e-commerce family.',
  category: 'Design System',
  categories: ['Design System', 'E-commerce', 'Software Product'],
  featured: true,
  year: '2026',
  role: 'Design System Designer & Developer',
  context: 'Public documentation, version 1.5.0',
  tools: 'Figma Variables, Next.js 16, React 19, Tailwind CSS v4, shadcn/ui, Radix',
  tags: ['Design tokens', 'shadcn/ui', 'Next.js', 'Figma variables'],
  team: 'Solo build, for designers and developers',
  liveUrl: 'https://lunio-design-system-shadcn.vercel.app',
  liveLabel: 'Open the documentation',
  cardBg: '#faf9f5',
  thumbnail: dsCover,
  thumbnailAlt: 'Lunio design system documentation pages',
  coverImage: dsCover,
  coverAlt: 'Price block and button documentation from the Lunio design system',
  sections: [
    section('overview', [
      { type: 'p', text: 'Several brands share one store: Lunio, Nooz Helix, Nooz Sunset, Lunio Bedding and Lunio Life. They need different colours but the same behaviour. This system gives them one set of components and lets the theme change.' },
      { type: 'stats', source: 'Public documentation and changelog, v1.5.0', items: [
        { value: '147', label: 'Figma variables in 7 collections' },
        { value: '5', label: 'brand themes in code' },
        { value: '12', label: 'typography roles' },
      ] },
    ]),
    section('discover', [
      { type: 'p', text: 'The starting point was the live store, not a research study. The system covers the patterns a shopper meets most: price, promotion, product card, size selector, reassurance row and sticky buying bar.' },
      { type: 'list', items: [
        'Prices need one format, so a discount can be compared at a glance.',
        'Each brand needs its own colour without its own copy of every component.',
        'Traditional Chinese text needs its own line heights and weights.',
      ] },
    ]),
    section('define', [
      { type: 'callout', label: 'Problem', text: 'How might five brands look different while a designer and a developer still talk about one component?' },
    ]),
    section('ideate', [
      { type: 'h3', text: 'From decision to code' },
      { type: 'steps', items: [
        { title: 'DESIGN.md + Figma', text: 'Rules and visual decisions' },
        { title: 'tokens.json', text: 'One source for values' },
        { title: 'Docs + UI', text: 'shadcn/ui base and commerce patterns' },
        { title: 'Store', text: 'Product data from the commerce API' },
      ] },
      { type: 'p', text: 'Components use semantic names such as action, surface and sale. A brand theme changes the values behind those names, so no component is copied per brand.' },
    ]),
    section('design', [
      { type: 'h3', text: 'Core components' },
      { type: 'p', text: 'The documentation shows 22 shadcn/ui and Radix components with states and copy-ready code.' },
      { type: 'images', items: [{ src: dsComponents, alt: 'Button variants with default, disabled and loading states', caption: 'Button variants, states and source code together.' }] },
      { type: 'h3', text: 'Commerce patterns' },
      { type: 'p', text: 'Nineteen commerce components handle the parts a generic library does not: Taiwan bed sizes, instalments, promotion banners and reassurance.' },
      { type: 'images', cols: 2, items: [
        { src: dsPrice, alt: 'Price block with sale price, discount and instalments', caption: 'PriceBlock: one format for every price.' },
        { src: dsCommerce, alt: 'Promotion banner and mega menu documentation', caption: 'Promotion banner and brand menu.' },
      ] },
      { type: 'h3', text: 'Typography' },
      { type: 'images', cols: 2, items: [
        { src: dsType, alt: 'Interactive typography playground', caption: 'Type roles can be tried at mobile and desktop size.' },
        { src: dsTypeTable, alt: 'Typography table with mobile and desktop values', caption: 'Twelve roles, including two made for prices.' },
      ] },
    ]),
    section('validate', [
      { type: 'p', text: 'Token values are checked by script before a build. Component states are reviewed in the documentation, and the changelog records what changed in each version.' },
      { type: 'images', items: [{ src: dsChangelog, alt: 'Design system changelog', caption: 'The changelog separates finished code from Figma work not yet built in React.' }] },
      { type: 'note', text: 'Full parity between Figma and React is not claimed. The documentation lists the gaps.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'The documentation is a Next.js site. Developers can read DESIGN.md, copy a component or start from the token file.' },
      { type: 'images', items: [{ src: dsStart, alt: 'Getting started page of the design system', caption: 'The getting started page explains the order: rules, tokens, components, data.' }] },
      { type: 'p', text: 'The documentation uses sample product content. Final product data comes from the store.' },
    ]),
    section('outcome', [
      { type: 'p', text: 'Version 1.5.0 is public with documentation, tokens, components and a changelog. Adoption across the live stores has not been measured, so no figure is given.' },
      { type: 'h3', text: 'Proposed success metrics' },
      { type: 'list', items: ['Share of store components that use semantic tokens.', 'Number of one-off styles added per release.', 'Questions raised during handoff.'] },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'Token model, Figma variables, components, documentation and release notes.' },
        { title: 'What I decided', text: 'To name tokens by purpose, and to publish known gaps with each version.' },
        { title: 'What I learned', text: 'In e-commerce, a price needs the same care as a button.' },
        { title: 'What I would improve', text: 'Add visual regression tests and track adoption in the store code.' },
      ] },
    ]),
  ],
  related: ['lunio-taiwan-ecommerce', 'agentic-design-delivery', 'dropstock'],
};
