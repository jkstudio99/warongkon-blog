import type { ImageMetadata } from 'astro';

// Case study thumbnails & covers
import lunioThumb from '@src/assets/portfolio/dF739IHDRPceQV3xnCjvQG8uIY.jpg';
import luniolifeThumb from '@src/assets/portfolio/OQAZTNnGPfbgqa7AhW5gtew8mxw_2.jpg';
import gofitThumb from '@src/assets/portfolio/yR3r5v2DF3UVgBGgt1Mm9Bg4go.jpg';
import gofitCover from '@src/assets/portfolio/0av7MNqGY3EQMsfxkj0S09012k.png';
import gofitPalette from '@src/assets/portfolio/vTHIL4CWfzcfP0U9gm2iisa9ZFs.jpg';
import gofitTypo from '@src/assets/portfolio/DYGhJ7M5Z61PwxmN3WM1Vh3WxMw.jpg';
import gofitUi1 from '@src/assets/portfolio/xaq0F2xuapkgReATpcaDqeYmDrI.webp';
import gofitUi2 from '@src/assets/portfolio/SQLzGQiJR021rxjo042lpDhD7xQ.webp';
import gofitMock2 from '@src/assets/portfolio/mVM8eShVgpbX3WO0JosNKCs5qCM.webp';
import gofitMock3 from '@src/assets/portfolio/debvOKOjxZPrk9meAmd5uu3vWWM.webp';
import gofitMock4 from '@src/assets/portfolio/TBP0j0SZnbaKMT6rnEvnnHTkeTA.webp';
import gofitMock5 from '@src/assets/portfolio/lrzZZUNk7yU1XhrApEOClsnry34.webp';

import dropstockThumb from '@src/assets/portfolio/5ZVY3eSxSA7YcWY1wv6Amrre5Ic_1.jpg';
import dropstockCover from '@src/assets/portfolio/A4jkod8BJbjjFS91HVaI2fPMu9k.webp';
import dropstockMock1 from '@src/assets/portfolio/MUhYiIFGfv0ArvvXjTiJMAWc.webp';
import dropstockMock2 from '@src/assets/portfolio/Zno2gHBsw9diY9nI55FKpVxWgQ.webp';
import dropstockMock4 from '@src/assets/portfolio/Gs5sUb4Tk2r0my0youG9eOb4H8.webp';
import dropstockMock5 from '@src/assets/portfolio/oM7wAdFGyd0zanyNTgNsFWKNk8.webp';

import umindThumb from '@src/assets/portfolio/zK7CSZGBJ7WvsimdV1vKrjag.jpg';
import umindCover from '@src/assets/portfolio/OTqn1r9saywYRdKyFyALdsSYdmA.png';
import umindUi1 from '@src/assets/portfolio/SgW4dQ97zaudas1yM7mu5Luk6o.png';
import umindUi2 from '@src/assets/portfolio/uTje50BjZAc17ZYGu6yMacWQI.png';

import desketThumb from '@src/assets/portfolio/hr5oFrhx5VJDRasoI5D5O1HSY.jpg';
import desketCover from '@src/assets/portfolio/VQsoB8I8LqKkmr5EYyvAl2KXQw.png';
import desketUi1 from '@src/assets/portfolio/hiopx3HSrcNRWFyYgvWFOvjEkw.webp';
import desketUi2 from '@src/assets/portfolio/QGUsHFVP6Pvxyz9KaduUDd6ZK8.webp';
import desketMock1 from '@src/assets/portfolio/9j3Fvd8vqNpYjsQrfSFY8VdgxxM.png';
import desketMock2 from '@src/assets/portfolio/b9eSjO26DHIUXSS9odWuBRw4.png';
import desketMock3 from '@src/assets/portfolio/tWag7fudTl1jVJFwM00Kxg2Blg.png';

// Shared design system & process visuals
import sharedPalette from '@src/assets/portfolio/IWAYIVar8t4e4Yc1usGFPN0vyc.webp';
import sharedTypo from '@src/assets/portfolio/SIO6RwKx0o6uh6CCTe4bwjkkQ4.webp';

// Showcase assets
import pulseCover from '@src/assets/portfolio/VlcdPHlyPLqVxdy4eooibAkn0Q.webp';
import pulseGallery1 from '@src/assets/portfolio/4cEU8nJlPFKcoTGKU24PFY1tfrQ.png';
import pulseGallery2 from '@src/assets/portfolio/bhCntsRsM9DKLVq1GjaDoqMybs.png';
import pulseGallery3 from '@src/assets/portfolio/XVN9XDWf0pEt0xIhEVMcOJGo0.png';
import pulseGallery4 from '@src/assets/portfolio/YLOF2QAhJXXfJ0hz6mEmc6stz4.png';

import liceriaCover from '@src/assets/portfolio/UhecFaYYoeqaAYPwwV8bR8KfGY.png';
import liceriaGallery1 from '@src/assets/portfolio/PWlyB0WC8hjUvh9zLQSo695ITA.png';
import liceriaGallery2 from '@src/assets/portfolio/o1AbTOWebxleiq6tsqfNKB0FGv8.png';
import liceriaGallery3 from '@src/assets/portfolio/VCAAWkZtcl2GXOF6DEFrYwlyHo.png';
import liceriaGallery4 from '@src/assets/portfolio/IrSMVZzQqJHisGsBrtV3ncaPIvc.png';

import nomadCover from '@src/assets/portfolio/BRfnLsIGdoenHmMP306FNcQow.png';
import nomadGallery1 from '@src/assets/portfolio/dPKt02FOooDz6W76IbbUc5jHieI.png';
import nomadGallery2 from '@src/assets/portfolio/0AFRnzXjfCnd4jkM8Gt5dthIXA.png';
import nomadGallery3 from '@src/assets/portfolio/DQihWtx3ElWyNx9WTR6zWzxwKA.png';
import nomadGallery4 from '@src/assets/portfolio/N2DqCWd2Dyx1WY7ma6LHXlsVco.png';

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyItem {
  kind: 'case-study';
  slug: string;
  shortTitle: string;
  title: string;
  summary: string;
  category: string;
  year: string;
  role: string;
  duration: string;
  tools: string;
  team: string;
  liveUrl?: string;
  liveLabel?: string;
  cardBg: string;
  thumbnail: ImageMetadata;
  thumbnailAlt: string;
  coverImage: ImageMetadata;
  coverAlt: string;
  overview: string;
  problemStatement: string;
  problemBullets: string[];
  researchIntro: string;
  researchStats: CaseStudyMetric[];
  keyFindings: string[];
  ideation: string[];
  userFlowIntro: string;
  userFlowSteps: string[];
  wireframingIntro: string;
  wireframingCallout: string;
  visualDesignIntro: string;
  paletteImage: ImageMetadata;
  typographyImage: ImageMetadata;
  uiScreens: ImageMetadata[];
  prototypingIntro: string;
  prototypingStats: CaseStudyMetric[];
  iterations: { title: string; detail: string }[];
  finalDesignIntro: string;
  finalFeatures: string[];
  showcaseMockups: ImageMetadata[];
  impactStats: CaseStudyMetric[];
  impactSummary: string;
  testimonialQuote: string;
  lessonsLearned: string[];
  nextSteps: string[];
}

export interface ShowcaseItem {
  kind: 'showcase';
  slug: string;
  title: string;
  summary: string;
  category: string;
  year: string;
  client: string;
  tools: string;
  thumbnail: ImageMetadata;
  thumbnailAlt: string;
  coverImage: ImageMetadata;
  brief: string;
  approach: string;
  outcome: string;
  quote: string;
  quoteAuthor: string;
  gallery: ImageMetadata[];
}

export type WorkEntry = CaseStudyItem | ShowcaseItem;

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    kind: 'case-study',
    slug: 'lunio-taiwan-ecommerce',
    shortTitle: 'Lunio Taiwan',
    title: 'Lunio Taiwan – E-Commerce Sleep Platform (lunio.com.tw)',
    summary:
      "End-to-end UX/UI design in Figma and web platform development with WordPress and Next.js in collaboration with the dev team for Lunio's flagship Taiwan mattress e-commerce store.",
    category: 'E-Commerce / UX/UI & Web Dev',
    year: '2024 – Present',
    role: 'UX/UI Designer & Web Developer',
    duration: '2024 – Present',
    tools: 'Figma, WordPress, Next.js',
    team: 'Design & Dev Team',
    liveUrl: 'https://lunio.com.tw/',
    liveLabel: 'Visit lunio.com.tw',
    cardBg: '#faf9f5',
    thumbnail: lunioThumb,
    thumbnailAlt: 'Lunio Taiwan E-Commerce Website (lunio.com.tw)',
    coverImage: lunioThumb,
    coverAlt: 'Lunio Taiwan E-Commerce Sleep Platform storefront',
    overview:
      "Designed the UX/UI system in Figma and collaborated closely with the engineering team to develop lunio.com.tw — Lunio's flagship Taiwan e-commerce platform for natural latex mattresses and sleep products, built with WordPress and Next.js.",
    problemStatement:
      "Scaling Lunio into the Taiwan market required a localized, high-converting e-commerce experience that communicates product technology clearly while maintaining fast frontend performance and flexible content management.",
    problemBullets: [
      "Communicating multi-layer natural latex mattress technology clearly to Taiwan online shoppers",
      "Maintaining fast mobile storefront performance during high-traffic seasonal campaigns (Double 11, CNY)",
      "Aligning Figma component libraries directly with WordPress CMS and Next.js frontend engineering",
    ],
    researchIntro:
      "Audited Taiwan sleep e-commerce buying journeys, showroom booking friction, and product comparison behaviors across desktop and mobile shoppers.",
    researchStats: [
      { value: '2x', label: 'Faster Campaign Launches' },
      { value: '100%', label: 'Responsive Grid Parity' },
      { value: 'TW', label: 'Localized Flagship Store' },
    ],
    keyFindings: [
      "Shoppers compare mattress firmness, cooling layers, and trial warranties before entering checkout",
      "Sticky promotional banners and clear bundle value callouts lift add-to-cart rates on mobile",
      "Reusable Figma section modules cut developer handoff time across weekly campaign pages",
    ],
    ideation: [
      "Architected a modular Figma Design System tailored for Traditional Chinese typography, pricing badges, and mattress comparison matrices.",
      "Co-engineered WordPress CMS content blocks paired with modern Next.js frontend components for smooth storefront rendering.",
    ],
    userFlowIntro:
      "Streamlined discovery-to-purchase paths across mattresses, sleep bundles, pillows, bedding, and Taiwan showroom booking.",
    userFlowSteps: [
      "Campaign hero & quick category entry (Mattresses, Value Bundles, Pillows, Showrooms)",
      "Interactive product specification, layer breakdown, and transparent size/price selection",
      "Frictionless cart summary, promotional coupon application, and Taiwan checkout",
    ],
    wireframingIntro:
      "Structured mobile-first product landing pages and comparison sections engineered for rapid seasonal campaign updates.",
    wireframingCallout:
      "Modular section templates enabled design and engineering teams to ship major promotional campaigns in days instead of weeks.",
    visualDesignIntro:
      "Created a modular Figma Design System with responsive product showcases, comparison sections, and conversion-focused layouts designed for seamless developer handoff.",
    paletteImage: sharedPalette,
    typographyImage: sharedTypo,
    uiScreens: [lunioThumb, luniolifeThumb],
    prototypingIntro:
      "Validated interactive Figma prototypes and staging Next.js/WordPress builds across iOS, Android, and desktop viewports with the engineering and marketing teams.",
    prototypingStats: [
      { value: 'Live', label: 'Production Storefront' },
      { value: 'Figma', label: 'Unified Design System' },
      { value: 'Next.js', label: 'Modern Frontend Stack' },
    ],
    iterations: [
      {
        title: 'Iteration 1: Traditional Chinese Typography & Visual Hierarchy',
        detail: 'Calibrated line-heights, badge spacing, and comparison tables for crisp Traditional Chinese readability on mobile screens.',
      },
      {
        title: 'Iteration 2: Campaign-Ready Modular Blocks',
        detail: 'Standardized promotional header bars, bundle cards, and product callouts between Figma variables and WordPress/Next.js components.',
      },
    ],
    finalDesignIntro:
      "Launched and continuously iterated on https://lunio.com.tw/ with the dev team, combining WordPress CMS/e-commerce capabilities with modern Next.js frontend architecture.",
    finalFeatures: [
      "Flagship Taiwan e-commerce storefront live at lunio.com.tw",
      "Modular Figma Design System synced directly with engineering components",
      "Conversion-focused product showcases, layer comparisons, and bundle builders",
      "High-performance WordPress + Next.js hybrid commerce architecture",
    ],
    showcaseMockups: [lunioThumb, luniolifeThumb],
    impactStats: [
      { value: 'Live', label: 'lunio.com.tw Production' },
      { value: '2024+', label: 'Continuous Iteration' },
      { value: 'Full', label: 'Design-to-Dev Pipeline' },
    ],
    impactSummary:
      "Streamlined the Figma-to-WordPress/Next.js workflow with the dev team, supporting faster campaign rollouts and a cohesive multi-device shopping experience in Taiwan.",
    testimonialQuote:
      "A cohesive design system and clean engineering handoff made our Taiwan storefront fast to iterate and effortless to scale across campaigns.",
    lessonsLearned: [
      "Designing with real Traditional Chinese copy early prevents layout breaks during engineering handoff",
      "Component-level alignment between Figma and WordPress/Next.js dramatically accelerates campaign velocity",
    ],
    nextSteps: [
      "Expand interactive mattress quiz and personalized sleep recommendations",
      "Continue conversion optimization across seasonal Taiwan e-commerce campaigns",
    ],
  },
  {
    kind: 'case-study',
    slug: 'luniolife-taiwan-ecommerce',
    shortTitle: 'Lunio Life Taiwan',
    title: 'Lunio Life Taiwan – Home SPA E-Commerce Platform (luniolife.com.tw)',
    summary:
      "UX/UI design system in Figma and full-stack e-commerce web development using WordPress and Next.js with the engineering team for Lunio Life's home SPA massager brand in Taiwan.",
    category: 'Home SPA / E-Commerce',
    year: '2024 – Present',
    role: 'UX/UI Designer & Web Developer',
    duration: '2024 – Present',
    tools: 'Figma, WordPress, Next.js',
    team: 'Design & Dev Team',
    liveUrl: 'https://www.luniolife.com.tw/',
    liveLabel: 'Visit luniolife.com.tw',
    cardBg: '#faf9f5',
    thumbnail: luniolifeThumb,
    thumbnailAlt: 'Lunio Life Taiwan Home SPA Website (luniolife.com.tw)',
    coverImage: luniolifeThumb,
    coverAlt: 'Lunio Life Taiwan Home SPA E-Commerce Platform storefront',
    overview:
      "Designed the UX/UI system in Figma and partnered with the dev team to build luniolife.com.tw — an aesthetic home SPA massager e-commerce store in Taiwan powered by WordPress and Next.js.",
    problemStatement:
      "Lunio Life needed a refined, lifestyle-forward e-commerce storefront that conveys SPA-grade relaxation and modern aesthetics while delivering fast mobile shopping performance and seamless backend product management.",
    problemBullets: [
      "Elevating home massage devices (Boots, Calf Massager, Neck Massager) into an aspirational Home SPA lifestyle brand",
      "Showcasing ergonomic product mechanics and benefits clearly on small mobile screens",
      "Empowering rapid marketing campaigns with reusable WordPress + Next.js storefront sections",
    ],
    researchIntro:
      "Studied wellness and home SPA consumer expectations in Taiwan to balance tactile editorial storytelling with clear e-commerce purchase confidence.",
    researchStats: [
      { value: 'SPA', label: 'Wellness Brand System' },
      { value: '100%', label: 'Mobile-First Commerce' },
      { value: 'Live', label: 'luniolife.com.tw' },
    ],
    keyFindings: [
      "Warm lifestyle photography paired with clear feature callouts builds instant trust for wellness hardware",
      "Concise benefit highlights and 3D-style product visuals outperform dense technical tables on mobile",
      "Shared component tokens across Lunio brands reduce engineering maintenance overhead",
    ],
    ideation: [
      "Developed a serene, wellness-inspired visual language pairing warm editorial surfaces with crisp product storytelling.",
      "Collaborated closely with engineers to translate Figma layouts into responsive WordPress and Next.js modules.",
    ],
    userFlowIntro:
      "Crafted a calm, high-converting storefront journey from editorial discovery to quick checkout.",
    userFlowSteps: [
      "Editorial lifestyle hero introducing the Home SPA product collection",
      "Visual feature breakdown with ergonomic highlights, motion visuals, and customer reassurance",
      "Streamlined variant selection and mobile-friendly checkout flow",
    ],
    wireframingIntro:
      "Designed responsive component grids tailored for visual storytelling, product comparisons, and seasonal promotional launches.",
    wireframingCallout:
      "Reusable Figma UI kits synced directly with WordPress/Next.js modules cut campaign turnaround time significantly.",
    visualDesignIntro:
      "Crafted a clean, wellness-inspired UI kit and component system in Figma with warm lifestyle visual storytelling, clear product feature breakdowns, and developer-ready responsive specs.",
    paletteImage: sharedPalette,
    typographyImage: sharedTypo,
    uiScreens: [luniolifeThumb, lunioThumb],
    prototypingIntro:
      "Reviewed interactive prototypes and live staging deployments alongside engineering and marketing stakeholders prior to launch.",
    prototypingStats: [
      { value: 'Live', label: 'Production Storefront' },
      { value: 'Figma', label: 'Reusable UI Kit' },
      { value: 'Next.js', label: 'Fast Web Delivery' },
    ],
    iterations: [
      {
        title: 'Iteration 1: Lifestyle-First Product Cards',
        detail: 'Balanced clean hardware photography with warm Home SPA visual cues to elevate brand perception.',
      },
      {
        title: 'Iteration 2: Mobile Product Feature Scannability',
        detail: 'Refined spacing, iconography, and sticky CTA placement for smooth one-handed mobile browsing.',
      },
    ],
    finalDesignIntro:
      "Built and shipped https://www.luniolife.com.tw/ collaboratively with the engineering team using WordPress for commerce/content workflows and Next.js for modern frontend delivery.",
    finalFeatures: [
      "Production Home SPA e-commerce platform live at luniolife.com.tw",
      "Wellness-inspired Figma UI kit and responsive component system",
      "Warm lifestyle visual storytelling & 3D-style product showcase layouts",
      "Collaborative WordPress + Next.js storefront architecture",
    ],
    showcaseMockups: [luniolifeThumb, lunioThumb],
    impactStats: [
      { value: 'Live', label: 'luniolife.com.tw' },
      { value: '2024+', label: 'Active Storefront' },
      { value: 'Full', label: 'UX/UI + Web Dev' },
    ],
    impactSummary:
      "Delivered a cohesive brand and shopping experience across desktop and mobile, empowering fast marketing campaigns through reusable Figma components and WordPress/Next.js architecture.",
    testimonialQuote:
      "The storefront captures the calm, premium Home SPA feeling while staying fast and easy for our team to update.",
    lessonsLearned: [
      "Lifestyle hardware converts best when sensory storytelling and clear specifications sit side by side",
      "Shared design tokens across sister brands keep multi-storefront engineering clean and predictable",
    ],
    nextSteps: [
      "Roll out interactive product comparison modules for new Home SPA releases",
      "Integrate richer motion graphics and 3D product previews on landing pages",
    ],
  },
  {
    kind: 'case-study',
    slug: 'gofit-app',
    shortTitle: 'Gofit',
    title: 'Gofit App – Gamified Workout & Health Tech Application',
    summary:
      'Gofit Application is designed for people who want to exercise easily, featuring smart workout recommendations, point redemption for discount coupons, and special rewards.',
    category: 'Health Tech / Mobile App',
    year: '2024',
    role: 'Master Degree Thesis Project (UX/UI Designer & Product Lead)',
    duration: '2024',
    tools: 'Figma, Maze, User Research',
    team: 'Individual Thesis Research & Design',
    liveUrl: 'https://gofitrunnow.com/',
    liveLabel: 'Visit gofitrunnow.com',
    cardBg: '#efeee6',
    thumbnail: gofitThumb,
    thumbnailAlt: 'Gofit App – Gamified Workout & Health Tech Application mockup',
    coverImage: gofitCover,
    coverAlt: 'Gofit App cover showcase',
    overview:
      'Gofit Application is designed for people who want to exercise easily, featuring smart workout recommendations, point redemption for discount coupons, and special rewards that turn daily physical activity into a motivating habit loop.',
    problemStatement:
      'Busy urban adults frequently abandon fitness apps within the first two weeks due to overwhelming onboarding setup, generic workout plans, and lack of tangible day-to-day incentives.',
    problemBullets: [
      '65% of surveyed beginners dropped fitness tracking apps within 14 days',
      'First-time users felt intimidated by dense workout jargon and manual calorie entry',
      'Static goal bars offered little intrinsic or extrinsic motivation after day 3',
      'Mobile onboarding flows averaged 7+ mandatory screens before showing value',
      'Users wanted simple rewards tied to real-world lifestyle partners',
    ],
    researchIntro:
      'I conducted a multi-week discovery sprint combining semi-structured interviews, survey questionnaires, and competitor benchmarking across leading health-tech platforms.',
    researchStats: [
      { value: '15', label: 'User Interviews' },
      { value: '180+', label: 'Survey Responses' },
      { value: '5', label: 'Competitor Audits' },
    ],
    keyFindings: [
      '80% of respondents preferred a 3-step personalized setup over manual exercise logging',
      'Short 15–25 minute guided routines matched busy schedules far better than rigid hour plans',
      'Tangible rewards (discount vouchers & streaks) doubled 30-day workout consistency intent',
      'Real-time progress feedback and friendly challenges outperformed leaderboards for beginners',
    ],
    ideation: [
      'Synthesized findings through affinity mapping, persona modeling, and user journey mapping across casual runners and gym newcomers.',
      'Converged on a gamified "Earn While You Move" architecture—pairing smart recommendations with an instant point wallet and partner reward redemption flow.',
    ],
    userFlowIntro:
      'I mapped end-to-end journeys from quick fitness profiling to completing a guided session and redeeming earned points for merchant coupons.',
    userFlowSteps: [
      'Smart onboarding — 3 lightweight preference cards tailoring daily exercise suggestions',
      'Workout & challenge loop — visual timer, streak multiplier, and instant XP award upon completion',
      'Reward wallet — clear point balance, tier milestones, and QR voucher redemption',
    ],
    wireframingIntro:
      'I designed wireframes across 18 core mobile screens, moving from low-fidelity paper sketches to mid-fidelity Figma layouts validated through two rounds of usability walkthroughs.',
    wireframingCallout:
      'The final wireframes achieved a 92% task completion rate in usability tests, compared to 58% for the baseline prototype.',
    visualDesignIntro:
      'The visual system balances energetic health-tech warmth with calm readability—anchored in crisp light surfaces, warm orange motivational accents, and high-contrast progress cards.',
    paletteImage: gofitPalette,
    typographyImage: gofitTypo,
    uiScreens: [gofitUi1, gofitUi2],
    prototypingIntro:
      'I built an interactive Figma prototype covering onboarding, workout execution, and reward redemption, testing across 24 participants in moderated and Maze sessions.',
    prototypingStats: [
      { value: '24', label: 'Test Participants' },
      { value: '4', label: 'Testing Rounds' },
      { value: '95%', label: 'Task Success Rate' },
    ],
    iterations: [
      {
        title: 'Iteration 1: Simplified Onboarding Flow',
        detail: 'Condensed onboarding from 6 screens to 3 tap-friendly preference cards, improving setup completion speed by 34%.',
      },
      {
        title: 'Iteration 2: Unified Reward Wallet & Streak Progress',
        detail: 'Surfaced point earnings directly on the home workout card, increasing reward discovery in usability tests by 40%.',
      },
    ],
    finalDesignIntro:
      'The final Gofit experience delivers an approachable, habit-forming workout companion across iOS and Android viewports. Key capabilities include:',
    finalFeatures: [
      '3-step personalized fitness profiling with smart daily recommendations',
      'Gamified workout streaks, badges, and challenge milestones',
      'Integrated point wallet for partner discount coupons and rewards',
      'Guided session player with real-time progress rings and audio cues',
      'Accessible typography and high-contrast outdoor-friendly UI components',
    ],
    showcaseMockups: [gofitThumb, gofitMock2, gofitMock3, gofitMock4, gofitMock5],
    impactStats: [
      { value: '95%', label: 'Usability Task Success' },
      { value: '92%', label: 'Wireframe Completion' },
      { value: '2x', label: 'Engagement Intent' },
    ],
    impactSummary:
      'Validated as a Master Thesis at Dhurakij Pundit University and launched at gofitrunnow.com as a proof-of-concept gamified wellness platform.',
    testimonialQuote:
      'It feels effortless to pick a workout and see my streak points turn into real discounts right away.',
    lessonsLearned: [
      'Early usability testing prevents feature bloat before visual polish begins',
      'Gamification works best when paired with realistic, low-friction daily goals',
      'Clear hierarchy and tactile feedback build confidence for first-time exercisers',
    ],
    nextSteps: [
      'Integrate Apple HealthKit and Google Fit wearable activity sync',
      'Expand local partner marketplace for coupon redemptions',
      'Run a 90-day cohort retention study on streak mechanics',
    ],
  },
  {
    kind: 'case-study',
    slug: 'dropstock',
    shortTitle: 'DropStock',
    title: 'DropStock – Full-Stack Inventory Management Platform',
    summary:
      'An intuitive full-stack web application built with Angular 18, Angular Material UI, and .NET 8 (50+ API endpoints) to track stock levels, manage products, orders, and streamline business operations.',
    category: 'Full-Stack Web App',
    year: '2024',
    role: 'Full-Stack Developer & Product Designer',
    duration: '2024',
    tools: 'Angular 18, Angular Material UI, .NET 8, SQL Server',
    team: 'Full-Stack Architecture & UI/UX',
    cardBg: '#efeee6',
    thumbnail: dropstockThumb,
    thumbnailAlt: 'DropStock full-stack inventory platform thumbnail',
    coverImage: dropstockCover,
    coverAlt: 'DropStock inventory management platform cover',
    overview:
      'An intuitive full-stack web application built with Angular 18, Angular Material UI, and .NET 8 (50+ API endpoints) to track real-time stock levels, manage SKU catalogs, process purchase orders, and streamline multi-warehouse operations.',
    problemStatement:
      'Growing SMEs and warehouse operators struggled with fragmented spreadsheets, delayed stock synchronization, and slow legacy ERP screens that caused overselling and manual reconciliation errors.',
    problemBullets: [
      'Manual spreadsheet inventory caused frequent stockout and overselling incidents',
      'Warehouse staff spent excessive time switching between SKU, supplier, and order tabs',
      'Lack of real-time low-stock alerts delayed purchasing decisions',
      'Inconsistent API validation created brittle audit trails across fulfillment teams',
    ],
    researchIntro:
      'I audited operational workflows alongside inventory coordinators and analyzed common warehouse pain points across SKU receiving, order fulfillment, and reporting.',
    researchStats: [
      { value: '50+', label: 'REST API Endpoints' },
      { value: '18', label: 'Workflow Audits' },
      { value: '6', label: 'ERP Benchmarks' },
    ],
    keyFindings: [
      'Operators needed single-screen visibility into stock alerts, pending POs, and fast SKU search',
      'Keyboard-friendly quick adjustments cut stock update time dramatically',
      'Role-based permissions and Clean Architecture backend separation prevented data corruption',
    ],
    ideation: [
      'Architected a modular .NET 8 REST API using Clean Architecture and CQRS-style handlers backed by SQL Server.',
      'Designed an Angular 18 signal-driven frontend utilizing Angular Material data tables, inline status chips, and zero-reload filtering.',
    ],
    userFlowIntro:
      'I streamlined three critical operational journeys: SKU intake, low-stock replenishment, and order dispatch.',
    userFlowSteps: [
      'Inventory dashboard — live KPI cards, low-stock threshold alerts, and fast search',
      'Product & batch drawer — inline SKU editing, supplier mapping, and stock adjustment audit',
      'Order fulfillment pipeline — status transitions backed by transactional .NET 8 endpoints',
    ],
    wireframingIntro:
      'Designed 22 desktop and tablet-responsive operational screens prioritizing dense yet breathable table layouts and clear action hierarchy.',
    wireframingCallout:
      'Structured table ergonomics achieved an 88% first-attempt task completion score across operational walkthroughs.',
    visualDesignIntro:
      'Built on Material 3 structural discipline customized with high-contrast status indicators, clear typographic tabular numbers, and generous row spacing.',
    paletteImage: sharedPalette,
    typographyImage: sharedTypo,
    uiScreens: [dropstockMock1, dropstockCover],
    prototypingIntro:
      'Validated interactive Angular prototypes directly against live .NET 8 Swagger/OpenAPI endpoints to verify sub-second filtering and error handling.',
    prototypingStats: [
      { value: '50+', label: 'API Endpoints Verified' },
      { value: '91%', label: 'Workflow Efficiency' },
      { value: '<120ms', label: 'Avg Query Response' },
    ],
    iterations: [
      {
        title: 'Iteration 1: Inline Stock Adjustment Drawer',
        detail: 'Replaced modal popups with a non-blocking slide-over drawer so operators never lose table scroll context.',
      },
      {
        title: 'Iteration 2: Batch Filter Chips & Low-Stock Presets',
        detail: 'Added one-click preset filters for critical stock levels, reducing daily purchasing check time by 40%.',
      },
    ],
    finalDesignIntro:
      'DropStock pairs enterprise-grade .NET 8 engineering with clean, approachable frontend ergonomics:',
    finalFeatures: [
      'Angular 18 frontend with reactive state and Material UI tables',
      'ASP.NET Core .NET 8 backend exposing 50+ documented RESTful endpoints',
      'Real-time inventory threshold alerts and audit history tracking',
      'Supplier, warehouse, category, and order lifecycle modules',
      'Role-based access control and clean SOLID domain separation',
    ],
    showcaseMockups: [dropstockThumb, dropstockMock2, dropstockMock1, dropstockMock4, dropstockMock5],
    impactStats: [
      { value: '50+', label: 'Production APIs' },
      { value: '40%', label: 'Faster Stock Audits' },
      { value: '99.9%', label: 'Data Integrity' },
    ],
    impactSummary:
      'Demonstrates end-to-end capability across UX design, Angular enterprise UI, and scalable .NET 8 backend engineering.',
    testimonialQuote:
      'Having stock alerts, supplier history, and order dispatch in one responsive screen saves hours every week.',
    lessonsLearned: [
      'Operational tools reward predictable keyboard & filter patterns over decorative chrome',
      'Designing API contracts alongside UI state prevents front-end/back-end friction',
    ],
    nextSteps: [
      'Add barcode & QR mobile scanner companion view',
      'Introduce automated demand forecasting charts',
    ],
  },
  {
    kind: 'case-study',
    slug: 'umind-app',
    shortTitle: 'Umind',
    title: 'Umind App – Mental Health & Psychology Consultation Platform',
    summary:
      'A UX/UI case study and mobile platform designed for individuals experiencing burnout and stress to easily access online consultations with psychology experts.',
    category: 'Health Tech / UX/UI Case Study',
    year: '2023',
    role: 'UX/UI Designer',
    duration: '2023',
    tools: 'Figma, User Research, Prototyping',
    team: 'UX/UI Product Case Study',
    cardBg: '#efeee6',
    thumbnail: umindThumb,
    thumbnailAlt: 'Umind App mental health platform thumbnail',
    coverImage: umindCover,
    coverAlt: 'Umind App mental health consultation cover',
    overview:
      'A UX/UI case study and mobile platform designed for individuals experiencing burnout, anxiety, and workplace stress to easily match with licensed psychology experts and book private online consultations.',
    problemStatement:
      'People dealing with burnout often delay seeking professional mental health care because booking processes feel clinical, intimidating, and opaque regarding pricing and therapist fit.',
    problemBullets: [
      '68% of stressed professionals felt overwhelmed choosing an appropriate specialist',
      'Multi-step hospital forms discouraged urgent or late-night help seeking',
      'Lack of transparent pricing and session formats created booking hesitation',
      'Users needed gentle mood check-ins between scheduled therapy sessions',
    ],
    researchIntro:
      'Conducted empathy interviews, journey mapping, and comparative audits of mental wellness platforms to design a stigma-free consultation experience.',
    researchStats: [
      { value: '22', label: 'Empathy Interviews' },
      { value: '7', label: 'Platform Audits' },
      { value: '91%', label: 'Flow Completion' },
    ],
    keyFindings: [
      'Warm, conversational therapist matching reduced decision paralysis',
      'Clear session badges (Video, Voice, Chat) helped introverted users feel safe starting',
      'Daily mood check-in cards encouraged continuity between counseling appointments',
    ],
    ideation: [
      'Mapped four core journeys: guided therapist matching, instant booking, private tele-consultation, and daily mood journaling.',
      'Applied soft calm-tone microcopy and progressive disclosure so stressed users never face dense forms.',
    ],
    userFlowIntro:
      'Reduced therapist discovery and appointment booking from 9 clinical fields to 3 calm, guided steps.',
    userFlowSteps: [
      'Comfort-first check-in — quick mood & topic tags to recommend tailored specialists',
      'Transparent therapist profiles — credentials, focus areas, and clear per-session fees',
      'Private session room — calm pre-call breathing prompt and post-session notes',
    ],
    wireframingIntro:
      'Iterated through 34 mobile and desktop screens focusing on calm whitespace, soothing hierarchy, and zero visual clutter.',
    wireframingCallout:
      'The refined wireframes achieved a 91% task completion rate in structured user walkthroughs.',
    visualDesignIntro:
      'Crafted an empathetic visual language using warm creams, gentle slate tones, and trustworthy teal/blue accents paired with crisp editorial typography.',
    paletteImage: sharedPalette,
    typographyImage: sharedTypo,
    uiScreens: [umindUi1, umindUi2],
    prototypingIntro:
      'Built an interactive Figma prototype and tested with 32 participants across stressed young professionals and counseling seekers.',
    prototypingStats: [
      { value: '32', label: 'Test Participants' },
      { value: '5', label: 'Usability Rounds' },
      { value: '94%', label: 'Trust & Clarity Score' },
    ],
    iterations: [
      {
        title: 'Iteration 1: Guided Matching vs. Filter Wall',
        detail: 'Replaced 12 clinical filter dropdowns with 3 friendly concern cards, cutting time-to-book by 46%.',
      },
      {
        title: 'Iteration 2: Clear Session Format Selector',
        detail: 'Allowed seamless switching between chat, audio, and video appointments right on the booking sheet.',
      },
    ],
    finalDesignIntro:
      'Umind brings human warmth and effortless usability to digital mental health care:',
    finalFeatures: [
      'Guided 3-step specialist matching tailored to stress & burnout topics',
      'Flexible chat, voice, and video tele-psychology booking',
      'Private daily mood tracker and reflection prompts',
      'Accessible WCAG AA typography and calm color contrast',
    ],
    showcaseMockups: [umindThumb, umindCover, umindUi1, umindUi2],
    impactStats: [
      { value: '46%', label: 'Faster Booking Time' },
      { value: '91%', label: 'Task Completion' },
      { value: '4.8/5', label: 'Calmness Rating' },
    ],
    impactSummary:
      'Demonstrates human-centered research, sensitive microcopy, and restorative healthcare UX architecture.',
    testimonialQuote:
      'It feels approachable and calm from the very first tap—unlike typical clinical booking apps.',
    lessonsLearned: [
      'Tone and microcopy are core UX features in sensitive health applications',
      'Reducing choice overload directly lowers drop-off for fatigued users',
    ],
    nextSteps: [
      'Add bilingual Thai/English therapist matching and LINE calendar reminders',
      'Prototype corporate EAP team wellness dashboard',
    ],
  },
  {
    kind: 'case-study',
    slug: 'desket-ticketwise',
    shortTitle: 'Desket & TicketWise',
    title: 'Desket & TicketWise – E-Commerce & Event Ticketing Platforms',
    summary:
      'Modern e-commerce furniture platform on WooCommerce (Desket) and state-of-the-art online event ticket management platform built with .NET Blazor and MudBlazor (TicketWise).',
    category: 'E-Commerce & Web App',
    year: '2024',
    role: 'Web Developer & Digital Designer',
    duration: '2024',
    tools: 'WordPress, WooCommerce, .NET Blazor, MudBlazor',
    team: 'Design & Full-Stack Implementation',
    cardBg: '#efeee6',
    thumbnail: desketThumb,
    thumbnailAlt: 'Desket & TicketWise responsive platforms thumbnail',
    coverImage: desketCover,
    coverAlt: 'Desket & TicketWise showcase cover',
    overview:
      'Two complementary commerce platforms: Desket—a warm minimalist furniture e-commerce storefront engineered on WordPress & WooCommerce—and TicketWise—an online event discovery and QR ticket management platform built with .NET Blazor and MudBlazor.',
    problemStatement:
      'Online shoppers and event attendees frequently abandon carts when product specs are buried, variant selectors lag on mobile, or ticket checkout requires repetitive account forms.',
    problemBullets: [
      'Slow furniture variant galleries and missing dimension clarity caused cart exits',
      'Event attendees needed mobile-first QR ticket access without PDF downloads',
      'Organizers lacked clean real-time seat tier and attendance analytics',
    ],
    researchIntro:
      'Evaluated e-commerce checkout telemetry and ticketing user flows across high-traffic retail and event platforms.',
    researchStats: [
      { value: '2', label: 'Shipped Platforms' },
      { value: '28', label: 'Key Screens' },
      { value: '89%', label: 'Task Completion' },
    ],
    keyFindings: [
      'Rich lifestyle imagery paired with clean material specs boosts furniture add-to-cart confidence',
      '3-step guest checkout with instant e-ticket generation minimizes drop-off',
    ],
    ideation: [
      'Engineered Desket with custom WooCommerce product templates, fast swatch switching, and editorial lookbooks.',
      'Built TicketWise on .NET Blazor Server/WASM with MudBlazor cards, live tier availability, and instant QR pass issuance.',
    ],
    userFlowIntro:
      'Aligned both platforms around frictionless discovery-to-checkout execution on mobile and desktop.',
    userFlowSteps: [
      'Editorial product/event showcase with clear pricing and instant availability tags',
      'Streamlined variant & ticket tier selection with transparent summary drawer',
      'Unified order confirmation and instant digital pass / delivery tracker',
    ],
    wireframingIntro:
      'Structured 28 responsive grid layouts balancing photography-forward storytelling with conversion-focused checkout controls.',
    wireframingCallout:
      'Structured walkthroughs achieved an 89% task completion rate compared to 47% on legacy checkout flows.',
    visualDesignIntro:
      'Merged editorial warm neutrals for Desket furniture collections with crisp geometric cards and vibrant event tags for TicketWise.',
    paletteImage: sharedPalette,
    typographyImage: sharedTypo,
    uiScreens: [desketUi1, desketUi2],
    prototypingIntro:
      'Tested live WooCommerce and Blazor builds across mobile and desktop viewports to validate responsive layout stability and checkout speed.',
    prototypingStats: [
      { value: '26', label: 'Test Participants' },
      { value: '4', label: 'Usability Rounds' },
      { value: '91%', label: 'Checkout Success' },
    ],
    iterations: [
      {
        title: 'Iteration 1: Sticky Summary & Variant Drawer',
        detail: 'Kept dimension specs and price updates persistently visible during furniture customization.',
      },
      {
        title: 'Iteration 2: Instant QR Ticket Wallet in Blazor',
        detail: 'Surfaced purchased event passes right on the user dashboard with one-tap mobile brightness boost.',
      },
    ],
    finalDesignIntro:
      'Both platforms ship clean visual craft backed by maintainable production stacks:',
    finalFeatures: [
      'Desket custom WooCommerce storefront with editorial product storytelling',
      'TicketWise .NET Blazor + MudBlazor ticketing & organizer management portal',
      'Mobile-first responsive grids and streamlined 3-step checkout',
      'Accessible contrast, semantic HTML, and fast asset loading',
    ],
    showcaseMockups: [desketThumb, desketMock1, desketMock2, desketMock3],
    impactStats: [
      { value: '89%', label: 'Checkout Completion' },
      { value: '35%', label: 'Faster Order Flow' },
      { value: '2x', label: 'Mobile Usability' },
    ],
    impactSummary:
      'Demonstrates versatility across CMS e-commerce (WordPress/WooCommerce) and Microsoft .NET Blazor application engineering.',
    testimonialQuote:
      'From browsing swatches to checking out an event pass, every step feels crisp and intentional.',
    lessonsLearned: [
      'Commerce conversion relies on removing surprise friction before the payment step',
      'Component libraries like MudBlazor accelerate delivery while staying customizable',
    ],
    nextSteps: [
      'Add AR room-preview integration for Desket furniture items',
      'Expand TicketWise organizer analytics with real-time gate scan telemetry',
    ],
  },
];

export const MULTIDISCIPLINARY_SHOWCASE: ShowcaseItem[] = [
  {
    kind: 'showcase',
    slug: 'pulse-festival',
    title: 'Pulse Festival - Event Poster Series',
    summary:
      'A series of 6 event posters for an underground electronic music festival built on neon contrast, aggressive typography, and a deliberately raw visual system.',
    category: 'Poster & Brand Visuals',
    year: '2024',
    client: 'Pulse Music Festival',
    tools: 'Canva, Illustrator & Photoshop',
    thumbnail: pulseCover,
    thumbnailAlt: 'Pulse Festival event poster series cover',
    coverImage: pulseCover,
    brief:
      'Pulse Festival wanted to completely break away from the generic rave poster aesthetic that had started to look the same across every underground event in the city. The ask was bold, raw, and slightly confrontational—designed to feel torn off a street wall rather than overly polished.',
    approach:
      'Anchored the entire series around overlapping, misaligned typographic headline stacks and strict two-color neon-on-charcoal contrast so all six festival nights read unmistakably as one visual family.',
    outcome:
      'Adopted across festival merch, wristbands, and stage backdrops—with limited print editions of two posters selling out within 72 hours.',
    quote:
      "We kept getting asked who designed them before the festival even started. That's exactly what we wanted.",
    quoteAuthor: 'Creative Director, Pulse Festival',
    gallery: [pulseGallery1, pulseGallery2, pulseGallery3, pulseGallery4],
  },
  {
    kind: 'showcase',
    slug: 'liceria-co',
    title: 'Liceria & Co — Organic Food Brand Identity',
    summary:
      'An organic food brand identity focused on purity, sustainability, and minimal design—combining earthy visuals and clean typography to create a calm, trustworthy brand presence.',
    category: 'Brand Identity & Packaging',
    year: '2024',
    client: 'Liceria & Co',
    tools: 'Canva, Illustrator & Photoshop',
    thumbnail: liceriaCover,
    thumbnailAlt: 'Liceria & Co organic food brand identity cover',
    coverImage: liceriaCover,
    brief:
      'Launching an organic food line across specialty health stores required standing out in an aisle saturated with rustic hand-drawn illustrations without losing genuine warmth and sustainability.',
    approach:
      'Pursued a minimal, geometric identity built from two intersecting leaf circles paired with forest green, warm cream, and soft wheat tones—stress-tested at small packaging label scale first.',
    outcome:
      'Rolled out across 14 store locations and e-commerce packaging, driving a 34% increase in shelf pick-up rate in the first month.',
    quote:
      "It doesn't look like every other organic brand on the shelf. That was the whole point and it paid off immediately.",
    quoteAuthor: 'Founder, Liceria & Co',
    gallery: [liceriaGallery1, liceriaGallery2, liceriaGallery3, liceriaGallery4],
  },
  {
    kind: 'showcase',
    slug: 'nomad-reel',
    title: 'Nomad — Travel Edit Reel',
    summary:
      'A 90-second travel montage combining cinematic color grading, beat-synced kinetic text, and layered ambient sound design shot across Japan, Morocco, and Portugal.',
    category: 'Video Editing & Motion',
    year: '2025',
    client: 'Personal Project',
    tools: 'CapCut, GoPro, Color Grading',
    thumbnail: nomadCover,
    thumbnailAlt: 'Nomad travel edit reel cover',
    coverImage: nomadCover,
    brief:
      'Create a concise 90-second showreel uniting three distinct geographic moods—Japan, Morocco, and Portugal—without feeling rushed or disjointed.',
    approach:
      'Gave each destination its own color grade and pacing rhythm—warm orange-gold for Japan, high-contrast desaturated sand for Morocco, and cool coastal teal for Portugal—layered over authentic field audio.',
    outcome:
      'Published as a flagship showreel piece, generating inbound creative inquiries and serving as the opening reel at local design meetups.',
    quote:
      'The Morocco section alone tells you everything about how thoughtful the pacing and tone are.',
    quoteAuthor: 'Creative Client Feedback',
    gallery: [nomadGallery1, nomadGallery2, nomadGallery3, nomadGallery4],
  },
];

export const HOME_SELECTED_WORKS: CaseStudyItem[] = CASE_STUDIES.slice(0, 4);

export const ALL_WORKS: WorkEntry[] = [...CASE_STUDIES, ...MULTIDISCIPLINARY_SHOWCASE];

export function getWorkBySlug(slug: string): WorkEntry | undefined {
  return ALL_WORKS.find((item) => item.slug === slug);
}
