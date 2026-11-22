import type { ImageMetadata } from 'astro';
import { SITE_AUTHOR } from '@src/consts';

import heroPortrait from '@src/assets/portfolio/hsUj3tjLoB5kJY9gu8fwqLl1gs.png';
import pyramidShape from '@src/assets/portfolio/8ULWmjUE8faDWYiI9IfXDP56B7A.webp';
import cylinderShape from '@src/assets/portfolio/IqIjv1C6nN44glroV3rt14wZJZk.webp';

// Tool Icons
import figmaIcon from '@src/assets/portfolio/zvf4nHLySrrXaHD33Ky645SILk.svg';
import framerIcon from '@src/assets/portfolio/wVEiXiw7Y2sJUPc0odLCqc0XR4.svg';
import aiIcon from '@src/assets/portfolio/fg1ffD8an2AuRJmbz0cXCph9K0.svg';
import psIcon from '@src/assets/portfolio/3jsa5s90EF7fe36v2gkXd0QdIXw.svg';
import notionIcon from '@src/assets/portfolio/yZRunGQQLTjFAqRrpIP2YkhJ0.svg';
import miroIcon from '@src/assets/portfolio/pBlWIDgGDrIfdBxQlG8tDZuNT4.svg';
import aeIcon from '@src/assets/portfolio/QACx3DtPKyAz6I7wirR1Z0rsam8.svg';
import affinityIcon from '@src/assets/portfolio/NYlAklF2xZ9h9c54Pbot3cIJ2Ts.svg';
import claudeIcon from '@src/assets/portfolio/sTyWGv6SIznFzEuOiu0XwepMU.svg';

// Country Flags
import flagIndia from '@src/assets/portfolio/YuSyHIuDy5idwEatpEH6iU4OJs.png';
import flagChina from '@src/assets/portfolio/CwpqFu8ApUVdxQGW9qhkEF9Vqs.png';
import flagUsa from '@src/assets/portfolio/gtzKOW2pOlogX5NW6J3GhShw7qY.png';
import flagRussia from '@src/assets/portfolio/XLHMGF5TMn1ivoKyw2lYiYuNwqw.png';
import flagAustralia from '@src/assets/portfolio/Oyoyu2oITGVy05Tmvdyl0AuOzw0.png';

// Testimonial Avatars & Quote mark
import avatarAhmed from '@src/assets/portfolio/ZgyAQaciQLUQkfqC19a14bg8jRU.jpg';
import avatarRachel from '@src/assets/portfolio/yP9w9Ov5nZWwevRSKoPOQfCSiGw.jpg';
import avatarEthan from '@src/assets/portfolio/pIfHRJO3iPUyVoq4JcuGCOrHogI.jpg';
import avatarLisa from '@src/assets/portfolio/B6wANS4Lv7W3urLt8fH8Y8Dsy0.jpg';
import quoteMarkImg from '@src/assets/portfolio/nrvh7HQTnlI5mRj7yY6MDccVPA.png';

// About Experience & Education & Hobbies
import logoHorizon from '@src/assets/portfolio/md5NHD1fyRnccGj0EVl47AkPxw.png';
import logoBigC from '@src/assets/portfolio/IbLRoOLxZ8UDiR9zchorDmzmgCM.png';
import logoJd from '@src/assets/portfolio/LkTJJWOJis2oMOIcOkjmAQ8bUU.png';
import logoMoomall from '@src/assets/portfolio/ES6KGXEiPetFjMm72O9DzaOqxkQ.png';
import logoCoco from '@src/assets/portfolio/hCAuRPqigr8fDleETJorLKv1m4.png';
import logoExness from '@src/assets/portfolio/HglWj7KTZUrlo6OmTwNrNwo23fg.png';
import logoDpu from '@src/assets/portfolio/nkGs3KW2UFqNOrsx9Cs78MBfQf8.png';
import logoMfu from '@src/assets/portfolio/gndVTGUgIzH7FzBbIH7dLXHWhqg.png';

import hobbyFitness from '@src/assets/portfolio/F7x4PS65roJ71Ou6UeRk7xXcpW0.png';
import hobbyDesigning from '@src/assets/portfolio/BH1g5XjSlL3ZOWTdkEdqSnCyQ.png';
import hobbyTraveling from '@src/assets/portfolio/sCPskWFzENaMWcpGzvSjGneUDMg.png';
import hobbyMusic from '@src/assets/portfolio/81DkxiUZbc8MJM152vYouhgFw.png';
import hobbyLearning from '@src/assets/portfolio/JYNo6VUjL9iYJ2FoWL1qo8Og.png';
import hobbyTrekking from '@src/assets/portfolio/yMIc4fCCTG2ArirpRGVrqqFM.png';

export const PORTFOLIO_ASSETS = {
  portrait: heroPortrait,
  pyramidShape,
  cylinderShape,
  quoteMarkImg,
};

export const HERO_DATA = {
  roleLabel: 'Senior Digital Designer',
  headlinePrefix: 'I design',
  headlineSecondLine: 'things that',
  typingWords: [
    { text: 'Convert', wordColor: '#ea6c11', cursorColor: '#ff8d4a' },
    { text: 'Work', wordColor: '#1c6ffa', cursorColor: '#598cff' },
    { text: 'Scale', wordColor: '#00a825', cursorColor: '#31c53c' },
  ],
  bio: 'Based in Bangkok, Thailand, with 5+ years of experience in e-commerce, digital products, and full-stack web development—driven by a passion for minimalist, high-impact design.',
  ctaLabel: 'Download Resume',
  ctaHref: '/about/#experience',
  metrics: [
    { value: '5', suffix: '+', label: 'YEARS' },
    { value: '25', suffix: '+', label: 'CLIENTS' },
    { value: '20', suffix: '+', label: 'PROJECTS' },
  ],
};

export const DISCIPLINE_TICKER_ITEMS = [
  'Product Strategy',
  'UI / UX Design',
  'User Research',
  'Prototyping',
  'Typography',
  'A/B Testing',
  'Design Thinking',
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'uiux' | 'webdev' | 'systems' | 'mobile' | 'brand' | 'motion';
}

export const SERVICES_DATA: {
  eyebrow: string;
  heading: string;
  items: ServiceItem[];
} = {
  eyebrow: 'What I Do',
  heading: 'Services I offer to bring your vision to life.',
  items: [
    {
      id: 'uiux',
      title: 'UI/UX Design',
      description: 'User research, wireframing, user flows, and high-fidelity minimalist interfaces in Figma',
      iconKey: 'uiux',
    },
    {
      id: 'webdev',
      title: 'Web Development',
      description: 'Full-stack web applications, Framer websites, WordPress/WooCommerce, React, Angular, .NET',
      iconKey: 'webdev',
    },
    {
      id: 'systems',
      title: 'Design Systems',
      description: 'Scalable design tokens, variables, CI guidelines, and component libraries',
      iconKey: 'systems',
    },
    {
      id: 'mobile',
      title: 'Mobile App Design',
      description: 'iOS & Android app experiences focused on usability and engagement',
      iconKey: 'mobile',
    },
    {
      id: 'brand',
      title: 'Brand & E-Commerce Design',
      description: 'Campaign visuals, social media, and conversion-focused e-commerce assets',
      iconKey: 'brand',
    },
    {
      id: 'motion',
      title: 'Motion & Prototyping',
      description: 'Interactive prototypes, micro-interactions, and motion graphics',
      iconKey: 'motion',
    },
  ],
};

export const EXPERTISE_DATA = {
  eyebrow: 'EXPERTISE',
  headingLine1: "I'm highly skilled in",
  headingLine2: 'the tools that matter.',
  gridIcons: [
    { name: 'Figma', src: figmaIcon },
    { name: 'Framer', src: framerIcon },
    { name: 'Adobe Illustrator', src: aiIcon },
    { name: 'Adobe Photoshop', src: psIcon },
    { name: 'Notion', src: notionIcon },
    { name: 'Miro', src: miroIcon },
    { name: 'Adobe After Effects', src: aeIcon },
    { name: 'Affinity Designer', src: affinityIcon },
    { name: 'Claude', src: claudeIcon },
  ],
  cards: [
    {
      title: 'Figma',
      description: 'UI/UX design, research, wireframing, prototypes, variables, and component libraries.',
      iconSrc: figmaIcon,
      iconAlt: 'Figma',
    },
    {
      title: 'Adobe Creative Suite',
      description: 'Branding, campaign visuals, e-commerce assets, and motion graphics.',
      iconSrc: aiIcon,
      iconAlt: 'Adobe Creative Suite',
    },
    {
      title: 'Framer',
      description: 'Framer websites; WordPress / Shopify; React / Angular / .NET; Notion / ClickUp / Jira.',
      iconSrc: framerIcon,
      iconAlt: 'Framer',
    },
  ],
};

export const BENTO_DATA = {
  designThinkingTitle: 'Design Thinking & Craft',
  craftCards: [
    { id: 'alignment', label: 'ALIGNMENT', accentBg: '#eef0ff', accentColor: '#4a4dcf' },
    { id: 'colors', label: 'COLORS', accentBg: '#ffedea', accentColor: '#e32e25' },
    { id: 'consistency', label: 'CONSISTENCY', accentBg: '#eeffeb', accentColor: '#00a825' },
    { id: 'typography', label: 'TYPOGRAPHY', accentBg: '#ffedea', accentColor: '#ff5545' },
    { id: 'visual-cues', label: 'VISUAL CUES', accentBg: '#ffecf5', accentColor: '#ca36b2' },
    { id: 'hierarchy', label: 'HIERARCHY', accentBg: '#eef0ff', accentColor: '#1c6ffa' },
    { id: 'proximity', label: 'PROXIMITY', accentBg: '#ffefd0', accentColor: '#c98100' },
  ],
  craftsmanshipTitle: 'Craftmanship',
  craftsmanshipQuote: 'I don’t design to impress.  I design to express, solve, and simplify.',
  craftsmanshipBy: 'Warongkon',
  experienceEyebrow: 'EXPERIENCE',
  experienceYears: '5',
  experienceTitle: 'Crafting Digital Products',
  experienceBody: 'Designing user-centered web and mobile experiences across SaaS and consumer platforms.',
  collaborationEyebrow: 'COLLABORATION',
  collaborationTitle: 'Cross-functional Workflow',
  collaborationBody: 'Working closely with product and engineering teams.',
  projectsCount: '20',
  projectsTitle: 'Projects Shipped',
  projectsBody: 'Delivered across startups & growing teams.',
  languagesEyebrow: 'LANGUAGES',
  languages: ['THAILAND', 'ENGLISH'],
  countryFlags: [
    { name: 'India', src: flagIndia },
    { name: 'China', src: flagChina },
    { name: 'USA', src: flagUsa },
    { name: 'Russia', src: flagRussia },
    { name: 'Australia', src: flagAustralia },
  ],
  designProcessEyebrow: 'MY DESIGN PROCESS',
  designProcessSteps: [
    {
      step: 'Discover',
      summary: 'Stakeholder interviews, analytics audit, and user research to uncover real bottlenecks.',
    },
    {
      step: 'Define',
      summary: 'Synthesizing personas, user journeys, and information architecture around measurable goals.',
    },
    {
      step: 'Design',
      summary: 'Iterative wireframes, design systems, and responsive full-stack interfaces built cleanly.',
    },
    {
      step: 'Validate',
      summary: 'Usability testing, A/B experiments, and engineering QA to verify clarity and speed.',
    },
    {
      step: 'Deliver',
      summary: 'Production launch, design token handoff, performance tuning, and post-launch analytics.',
    },
  ],
};

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  avatar: ImageMetadata;
}

export const TESTIMONIALS_DATA: {
  eyebrow: string;
  heading: string;
  subheading: string;
  items: TestimonialItem[];
} = {
  eyebrow: 'Testimonials',
  heading: 'Design That Delivers - Globally',
  subheading: 'From early-stage startups to scaling SaaS teams, real impact across continents.',
  items: [
    {
      name: 'Ahmed Al Mansoori',
      role: 'Operations Director',
      quote: 'Professional, structured, and extremely reliable. The UX thinking behind every component showed maturity.',
      avatar: avatarAhmed,
    },
    {
      name: 'Rachel Tan',
      role: 'Co-Founder',
      quote: 'Clear communication, strong design rationale, and scalable solutions. He understands business goals, not just aesthetics. That’s rare.',
      avatar: avatarRachel,
    },
    {
      name: 'Ethan Brooks',
      role: 'Startup Advisor',
      quote: 'One of the few designers who truly understands visual hierarchy at a deep level. The result was a product that feels premium and performs better.',
      avatar: avatarEthan,
    },
    {
      name: 'Lisa',
      role: 'Director of ABC Foods',
      quote: 'The product designer has an incredible eye for detail and consistently delivers user-friendly interfaces with a modern aesthetic.',
      avatar: avatarLisa,
    },
  ],
};

export const FAQ_DATA: {
  headingLine1: string;
  headingLine2: string;
  subheading: string;
  items: { question: string; answer: string }[];
} = {
  headingLine1: 'Frequently',
  headingLine2: 'Asked Questions',
  subheading: 'Working together on design, development, and digital products.',
  items: [
    {
      question: 'What services do you offer?',
      answer: 'I offer UI/UX design, web development, design systems, mobile app design, brand and e-commerce design, and motion prototyping.',
    },
    {
      question: 'Which technologies do you use?',
      answer: 'I work with Figma, Framer, Adobe Creative Suite, WordPress, Shopify, React, Angular, and .NET.',
    },
    {
      question: 'What kinds of projects do you work on?',
      answer: 'My work spans e-commerce, digital products, mobile experiences, and full-stack web applications.',
    },
    {
      question: 'Where are you based?',
      answer: 'I’m based in Bangkok, Thailand.',
    },
    {
      question: 'Are you available for work?',
      answer: 'I’m available for freelance projects and full-time opportunities.',
    },
    {
      question: 'How can we get started?',
      answer: 'Email warongkon.gen@gmail.com with your project goals, scope, and timeline.',
    },
    {
      question: 'Can you handle design and development?',
      answer: 'Yes. I combine minimalist UX/UI design with full-stack web development.',
    },
    {
      question: 'How can I contact you?',
      answer: 'Email warongkon.gen@gmail.com or call (+66) 99 383 1496.',
    },
  ],
};

export const CONTACT_DATA = {
  heading: 'Ready to Elevate Your Product Experience ?',
  body: "Whether you're launching a new product or refining an existing digital product, I'm here to help. Share the details about your project and I'll get back to you to work something out.",
  email: SITE_AUTHOR.email,
  phone: '(+66) 99 383 1496',
  location: 'Bangkok, Thailand',
};

export const FOOTER_DATA = {
  cycleWords: ['design', 'shape', 'elevate'],
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Works', href: '/works/' },
    { label: 'Blog', href: '/posts/' },
    { label: 'About', href: '/about/' },
    { label: 'Tags', href: '/tags/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'RSS', href: '/rss.xml' },
    { label: 'Sitemap', href: '/sitemap-index.xml' },
    { label: 'LLMs.txt', href: '/llms.txt' },
  ],
  socialLinks: [
    {
      label: 'GitHub',
      ariaLabel: 'Visit Warongkon GitHub profile',
      href: SITE_AUTHOR.github,
    },
    {
      label: 'LinkedIn',
      ariaLabel: 'Visit Warongkon LinkedIn profile',
      href: SITE_AUTHOR.linkedin,
    },
    {
      label: 'Email',
      ariaLabel: 'Email Warongkon Fukthongyoo',
      href: `mailto:${SITE_AUTHOR.email}`,
    },
  ],
};

export const ABOUT_DATA = {
  greeting: 'Hello!',
  headline: 'This is Warongkon Fukthongyoo.',
  role: 'Senior Digital Designer & Software Developer',
  bio: 'Based in Bangkok, Thailand, with 5+ years of experience in e-commerce, digital products, and full-stack web development—driven by a passion for minimalist, high-impact design.',
  fullTimeExperience: [
    {
      company: 'Horizon Group (Thailand) Co., Ltd.',
      role: 'Senior Graphic Designer',
      period: 'Mar 2026 – Present',
      logo: logoHorizon,
    },
    {
      company: 'Big C Digital',
      role: 'Senior Digital Designer',
      period: 'Aug 2022 – Oct 2024',
      logo: logoBigC,
    },
    {
      company: 'JD CENTRAL',
      role: 'Graphic Designer',
      period: 'Nov 2020 – Aug 2022',
      logo: logoJd,
    },
    {
      company: 'Moomall',
      role: 'Graphic Designer',
      period: 'Apr 2020 – Nov 2020',
      logo: logoMoomall,
    },
  ],
  freelanceExperience: [
    {
      company: 'Cocosymbiosis',
      role: 'Senior UX/UI Designer & Web Developer',
      period: 'Nov 2024 – Nov 2025',
      logo: logoCoco,
    },
    {
      company: 'Exness',
      role: 'Senior Digital Designer, Freelance',
      period: 'May 2024 – Dec 2024',
      logo: logoExness,
    },
  ],
  education: [
    {
      degree: 'M.Sc. in Web Engineering and Mobile Application Development',
      school: 'Dhurakij Pundit University',
      period: '2023 – 2025',
      logo: logoDpu,
    },
    {
      degree: 'B.Sc. in Information Technology',
      school: 'Mae Fah Luang University',
      period: '2015 – 2019',
      logo: logoMfu,
    },
  ],
  certifications: [
    {
      title: 'Human–Computer Interaction (HCI)',
      issuer: 'Udemy',
      duration: '2 Months',
      url: 'https://www.udemy.com/course/human-computer-interactions/',
      logo: figmaIcon,
    },
    {
      title: 'Google UX designer',
      issuer: 'Coursera',
      duration: '6 Months',
      url: 'https://www.coursera.org/professional-certificates/google-ux-design',
      logo: aiIcon,
    },
    {
      title: 'Figma Masterclass',
      issuer: 'Udemy',
      duration: '1 Month',
      url: 'https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/',
      logo: figmaIcon,
    },
  ],
  coreSkillCategories: [
    {
      id: 'ui',
      label: 'User Interface',
      skills: [
        'Conference Booth Design',
        'Professional Logo Design',
        'Brand Guidelines',
        'Icon Design',
        'Mockup',
        'Business Card',
        'Brochure',
        'Typography',
        'Well Structured Layout Practice',
      ],
    },
    {
      id: 'research',
      label: 'User Research and Strategy',
      skills: [
        'Primary User Research',
        'Double Diamond Process',
        'User Personas',
        'User Journey Map',
        'User Flow',
        'Information Architecture',
        'Competitive Analysis',
        'User Interviews',
        'A/B Testing',
        'Heuristic Evaluation',
      ],
    },
    {
      id: 'branding',
      label: 'Branding',
      skills: [
        'Professional Logo Design',
        'Brand guidelines',
        'Icon Design',
        'Mockup',
        'Business card',
        'Brochure',
        'Conference Booth Design',
        'Social media Post',
        'Illustration',
        'Story board design',
        'Packaging Design and Other Merchadise',
      ],
    },
  ],
  hobbies: [
    { label: 'FITNESS', image: hobbyFitness, alt: 'Fitness' },
    { label: 'DESIGNING', image: hobbyDesigning, alt: 'Designing' },
    { label: 'TRAVELING', image: hobbyTraveling, alt: 'Traveling' },
    { label: 'MUSIC', image: hobbyMusic, alt: 'Music' },
    { label: 'LEARNING', image: hobbyLearning, alt: 'Learning' },
    { label: 'TREKKING', image: hobbyTrekking, alt: 'Trekking' },
  ],
};
