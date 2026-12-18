import type { ShowcaseItem } from '../case-study-types';
import psCompose from '@src/assets/portfolio/concepts/ps-compose.webp';
import psApprove from '@src/assets/portfolio/concepts/ps-approve.webp';
import twHome from '@src/assets/portfolio/concepts/tw-home.webp';
import twMobile from '@src/assets/portfolio/concepts/tw-mobile.webp';
import twSystem from '@src/assets/portfolio/concepts/tw-system.webp';
import vdQueue from '@src/assets/portfolio/concepts/vd-queue.webp';
import vdScore from '@src/assets/portfolio/concepts/vd-score.webp';
import coverPromptStudio from '@src/assets/portfolio/covers/prompt-studio.webp';
import coverCareStore from '@src/assets/portfolio/covers/care-store.webp';
import coverValuationDesk from '@src/assets/portfolio/covers/valuation-desk.webp';

const notice =
  'This is a concept rebuild. It shows the kind of work I do on projects I cannot publish. The brand, screens, copy and data were made new for this portfolio. No employer or client material is shown.';

const shared = {
  kind: 'showcase' as const,
  group: 'concept' as const,
  year: '2026',
  client: 'Concept, fictional brand',
  tools: 'HTML, CSS',
  notice,
};

export const conceptWork: ShowcaseItem[] = [
  {
    ...shared,
    slug: 'concept-prompt-studio',
    title: 'Concept: brand-safe prompt studio',
    category: 'AI workflow tool',
    categories: ['AI & Automation'],
    summary: 'A team tool that turns a short brief into an on-brand image prompt, checks it against brand rules and waits for a second person to approve.',
    role: 'Concept design',
    tags: ['AI workflow', 'Approval flow', 'Brand rules'],
    thumbnail: coverPromptStudio,
    thumbnailAlt: 'Large prompt wordmark on a dark lime glow over the concept prompt studio screens, labelled as a fictional brand with sample data',
    coverImage: coverPromptStudio,
    brief: 'AI images drift off brand when each person writes prompts their own way. The tool needs to make the brand rules part of the request, not a document people have to remember.',
    approach: 'The brief asks for product, scene, placement and format. The draft prompt stays editable, each rule check is shown beside it, and a requester cannot approve their own request.',
    gallery: [],
    sections: [
      {
        id: 'screens',
        title: 'Screens',
        groups: [
          { title: 'Brief and prompt check', columns: 1, images: [{ src: psCompose, alt: 'New visual screen with a brief form, draft prompt and three rule checks', caption: 'The rule check explains what passed and what a person still has to decide.' }] },
          { title: 'Approval queue', columns: 1, images: [{ src: psApprove, alt: 'Approval queue with a generated scene, review checklist and approve or request changes buttons', caption: 'Approval is a separate role, with the output and its checks on one screen.' }] },
        ],
      },
    ],
  },
  {
    ...shared,
    slug: 'concept-care-store',
    title: 'Concept: refill care store and UI kit',
    category: 'E-commerce & design system',
    categories: ['E-commerce', 'Design System'],
    summary: 'A small storefront for a fictional refillable body care brand: home page, mobile product and bag flow, and the UI kit behind them.',
    role: 'Concept design',
    tags: ['Storefront', 'Mobile', 'UI kit'],
    thumbnail: coverCareStore,
    thumbnailAlt: 'Large tidewell wordmark on a dark orange glow over the concept storefront on desktop and phone, labelled as a fictional brand with sample data',
    coverImage: coverCareStore,
    brief: 'A young care brand sells a few products in several sizes and as refills. Shoppers need to see the difference quickly, especially on a phone.',
    approach: 'Sizes and refill sit side by side with their prices. The bag shows the free delivery gap and one related product. Colour, type, buttons and fields come from one small kit.',
    gallery: [],
    sections: [
      {
        id: 'screens',
        title: 'Screens',
        note: 'Prices are sample values.',
        groups: [
          { title: 'Home', columns: 1, images: [{ src: twHome, alt: 'Home page with a hero of refillable bottles and four product cards', caption: 'One idea above the fold, then the products.' }] },
          { title: 'Product and bag on mobile', columns: 1, images: [{ src: twMobile, alt: 'Two phone screens: product page with size options and the shopping bag', caption: 'The main action stays at the bottom of both screens.' }] },
          { title: 'UI kit', columns: 1, images: [{ src: twSystem, alt: 'UI kit sheet with colours, type scale, button states, form fields and product card', caption: 'Includes unavailable, focus and error states.' }] },
        ],
      },
    ],
  },
  {
    ...shared,
    slug: 'concept-valuation-desk',
    title: 'Concept: creative valuation back office',
    category: 'Back office',
    categories: ['Software Product'],
    summary: 'An internal desk for a fictional studio to receive creative work, score it against set criteria and review a suggested value before it is sent.',
    role: 'Concept design',
    tags: ['Back office', 'Data tables', 'Review flow'],
    client: 'Concept, fictional studio',
    thumbnail: coverValuationDesk,
    thumbnailAlt: 'Large valuation wordmark on a dark violet glow over two back office windows, labelled as a fictional brand with sample data',
    coverImage: coverValuationDesk,
    brief: 'Valuing creative work by feel is hard to explain later. The team needs one queue, the same criteria every time and a record of who decided what.',
    approach: 'The table shows status and who acts next. Each score needs a reason, the range updates from the weights, and sending is blocked until the record is complete.',
    gallery: [],
    sections: [
      {
        id: 'screens',
        title: 'Screens',
        note: 'Names, clients and amounts are sample values.',
        groups: [
          { title: 'Request queue', columns: 1, images: [{ src: vdQueue, alt: 'Table of valuation requests with status, next step, due date and sample values', caption: 'Status and owner are readable without opening a request.' }] },
          { title: 'Scoring', columns: 1, images: [{ src: vdScore, alt: 'Scoring screen with four weighted criteria, suggested value range and history', caption: 'Send stays disabled while a reason is missing.' }] },
        ],
      },
    ],
  },
];
