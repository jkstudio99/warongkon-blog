import type { ImageMetadata } from 'astro';
import { SITE_AUTHOR } from '@src/consts';

import heroPortrait from '@src/assets/portfolio/profile2.png';
import pyramidShape from '@src/assets/portfolio/8ULWmjUE8faDWYiI9IfXDP56B7A.webp';
import cylinderShape from '@src/assets/portfolio/IqIjv1C6nN44glroV3rt14wZJZk.webp';

// Tool Icons
import figmaIcon from '@src/assets/portfolio/zvf4nHLySrrXaHD33Ky645SILk.svg';
import framerIcon from '@src/assets/portfolio/wVEiXiw7Y2sJUPc0odLCqc0XR4.svg';
import psIcon from '@src/assets/portfolio/3jsa5s90EF7fe36v2gkXd0QdIXw.svg';
import notionIcon from '@src/assets/portfolio/yZRunGQQLTjFAqRrpIP2YkhJ0.svg';
import miroIcon from '@src/assets/portfolio/pBlWIDgGDrIfdBxQlG8tDZuNT4.svg';
import aeIcon from '@src/assets/portfolio/QACx3DtPKyAz6I7wirR1Z0rsam8.svg';
import affinityIcon from '@src/assets/portfolio/NYlAklF2xZ9h9c54Pbot3cIJ2Ts.svg';
import claudeIcon from '@src/assets/portfolio/sTyWGv6SIznFzEuOiu0XwepMU.svg';
import expertiseFigmaPng from '@src/assets/portfolio/r5GxuBP8IpUWy4WjI86yaptxLcU.png';
import expertiseAdobePng from '@src/assets/portfolio/dVnrIURehTAFjUPdVBs4L6KAlZU.png';
import expertiseClaudePng from '@src/assets/portfolio/Hh2EOAwsAVHuzlIdbF4zmemZLE.png';

import toolAnthropic from '@src/assets/portfolio/tools/anthropic.png';
import toolCodex from '@src/assets/portfolio/tools/codex.png';
import toolIllustrator from '@src/assets/portfolio/tools/illustrator.png';
import toolPhotoshop from '@src/assets/portfolio/tools/photoshop.png';
import toolAfterEffects from '@src/assets/portfolio/tools/after-effects.png';
import toolNotion from '@src/assets/portfolio/tools/notion.png';
import toolHiggsfield from '@src/assets/portfolio/tools/higgsfield.png';
import toolGrokbot from '@src/assets/portfolio/tools/grokbot.png';
import toolObsidian from '@src/assets/portfolio/tools/obsidian.png';

// Country Flags
import flagIndia from '@src/assets/portfolio/YuSyHIuDy5idwEatpEH6iU4OJs.png';
import flagChina from '@src/assets/portfolio/CwpqFu8ApUVdxQGW9qhkEF9Vqs.png';
import flagUsa from '@src/assets/portfolio/gtzKOW2pOlogX5NW6J3GhShw7qY.png';
import flagRussia from '@src/assets/portfolio/XLHMGF5TMn1ivoKyw2lYiYuNwqw.png';
import flagAustralia from '@src/assets/portfolio/Oyoyu2oITGVy05Tmvdyl0AuOzw0.png';


// About Experience & Education & Hobbies
import certGoogle from '@src/assets/portfolio/certs/google.svg';
import certChula from '@src/assets/portfolio/certs/chulalongkorn.png';
import certMahidol from '@src/assets/portfolio/certs/mahidol.png';
import certUxuiStudio from '@src/assets/portfolio/certs/uxui-studio.png';
import certUdemy from '@src/assets/portfolio/certs/udemy.png';
import certCoursera from '@src/assets/portfolio/certs/coursera.png';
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
};

export const HERO_DATA = {
  roleLabel: 'Senior Digital Designer',
  headlinePrefix: 'I design',
  headlineSecondLine: 'things that',
  typingWords: [
    { text: 'Convert', wordColor: '#E85D00', cursorColor: '#FFB37A' },
    { text: 'Work', wordColor: '#1E6FFF', cursorColor: '#93B4FF' },
    { text: 'Scale', wordColor: '#22A722', cursorColor: '#7FD97F' },
  ],
  bio: 'Senior Digital Designer with 5+ years of experience in e-commerce, specializing in UX/UI design, full-stack web development, and AI-powered visual content. Skilled in creating intuitive digital experiences, high-impact visuals, and scalable design solutions that bridge creativity, technology, and business goals.',
  ctaLabel: 'Download Resume',
  ctaHref: 'https://drive.google.com/file/d/1fI4MnVKv4TBxysHl3JlPcgFuUWw4Ri4y/view?usp=sharing',
  ctaTarget: '_blank',
  metrics: [
    { value: '5', suffix: '+', label: 'YEARS' },
    { value: '6', suffix: '', label: 'COMPANIES' },
    { value: '9', suffix: '', label: 'CASE STUDIES' },
  ],
};

export const DISCIPLINE_TICKER_ITEMS = [
  'UX/UI Design',
  'Visual Design',
  'Design System',
  'Full-Stack Development',
  'Motion Design',
  'AI Visual Content',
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
      title: 'UX/UI & Visual Design',
      description: 'UX research, design systems, color theory, typography, wireframing, and interactive prototypes in Figma.',
      iconKey: 'uiux',
    },
    {
      id: 'webdev',
      title: 'Full-Stack Development',
      description: 'Responsive e-commerce and web apps, from Next.js, WordPress, and Shopify front ends to Laravel, Express, and .NET APIs.',
      iconKey: 'webdev',
    },
    {
      id: 'systems',
      title: 'Design Systems',
      description: 'Scalable component libraries, UI guidelines, brand guidelines, and consistent design management.',
      iconKey: 'systems',
    },
    {
      id: 'mobile',
      title: 'Branding & Identity Design',
      description: 'Brand identity, packaging, product labels, and localized visual systems tailored to regional audiences.',
      iconKey: 'mobile',
    },
    {
      id: 'brand',
      title: 'AI & 3D Product Visuals',
      description: 'AI-powered 3D-style product visualization, promotional videos, and conversion-focused e-commerce visuals.',
      iconKey: 'brand',
    },
    {
      id: 'motion',
      title: 'Motion & Campaign Graphics',
      description: 'Creative campaign visuals, product animations, motion graphics, and digital marketing assets across web and social media.',
      iconKey: 'motion',
    },
  ],
};

export const EXPERTISE_DATA = {
  eyebrow: 'EXPERTISE',
  headingLine1: "I'm highly skilled in",
  headingLine2: 'the tools that matter.',
  gridIcons: [
    { name: 'Anthropic', src: toolAnthropic },
    { name: 'OpenAI Codex', src: toolCodex },
    { name: 'Adobe Illustrator', src: toolIllustrator },
    { name: 'Adobe Photoshop', src: toolPhotoshop },
    { name: 'Adobe After Effects', src: toolAfterEffects },
    { name: 'Notion', src: toolNotion },
    { name: 'Higgsfield', src: toolHiggsfield },
    { name: 'Grokbot', src: toolGrokbot },
    { name: 'Obsidian', src: toolObsidian },
  ],
  cards: [
    { title: 'Figma', description: 'UX/UI Design, Design Systems, Auto Layout, Variables, Interactive Prototyping, and Developer Handoff.', iconSrc: expertiseFigmaPng, iconAlt: 'Figma' },
    { title: 'Claude', description: 'Agentic Coding, AI Agent Development, Workflow Automation, MCP Integrations, and Full-Stack Development.', iconSrc: expertiseClaudePng, iconAlt: 'Claude' },
    { title: 'Adobe Creative Suite', description: 'Brand Identity, Art Direction, Performance Marketing Creatives, Motion Graphics, and Video Production.', iconSrc: expertiseAdobePng, iconAlt: 'Adobe Creative Suite' },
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
  experienceTitle: 'E-Commerce & Digital Design',
  experienceBody: '5+ years crafting UX/UI, responsive e-commerce websites, and AI-powered visual content.',
  collaborationEyebrow: 'COLLABORATION',
  collaborationTitle: 'Cross-functional Workflow',
  collaborationBody: 'Aligning marketing, design, and web development teams across Bangkok and regional markets.',
  projectsCount: '9',
  projectsTitle: 'Case Studies',
  projectsBody: 'Across e-commerce, design systems, health and business software.',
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
      summary: 'Stakeholder interviews, market localization insights, and UX research to uncover conversion opportunities.',
    },
    {
      step: 'Define',
      summary: 'Synthesizing personas, brand guidelines, user journeys, and information architecture around clear business goals.',
    },
    {
      step: 'Design',
      summary: 'Crafting Figma design systems, AI-powered 3D product visuals, motion graphics, and responsive web interfaces.',
    },
    {
      step: 'Validate',
      summary: 'Usability checks, conversion optimization, and cross-functional review to verify clarity and visual consistency.',
    },
    {
      step: 'Deliver',
      summary: 'Shipping responsive Next.js, WordPress, and Shopify experiences alongside ready-to-launch campaign assets.',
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
  subheading: 'Working together on UX/UI design, full-stack development, and AI-powered visual content.',
  items: [
    {
      question: 'What services do you offer?',
      answer: 'I offer UX/UI design, full-stack and e-commerce web development, design systems, branding & identity design, motion graphics, and AI-powered 3D product visualization.',
    },
    {
      question: 'Which tools and technologies do you use?',
      answer: 'I work with Figma, Adobe Creative Suite (Photoshop, Illustrator, After Effects, Premiere Pro), Canva, CapCut, Next.js, Laravel, Express, .NET, WordPress, Shopify, Notion, ClickUp, Obsidian, YouTrack, Miro, analytics tools (GA4, Google Search Console, Microsoft Clarity), and AI tools including ClaudeCode, Codex, ChatGPT, Higgsfield, Flow, and MiroFish.',
    },
    {
      question: 'What kinds of projects do you work on?',
      answer: 'My work spans e-commerce websites (Next.js, WordPress, Shopify), UX/UI design systems, regional brand localization, campaign & motion graphics, and AI-powered 3D product visuals.',
    },
    {
      question: 'Where are you based?',
      answer: 'I’m based in Bangkok, Thailand, and speak Thai (Native) and English (Conversation working).',
    },
    {
      question: 'Are you available for work?',
      answer: 'I’m open to discussing freelance projects, design consulting, and digital product collaborations.',
    },
    {
      question: 'How can we get started?',
      answer: 'Email warongkon.gen@gmail.com with your project goals, scope, and timeline.',
    },
    {
      question: 'Can you handle both design and web development?',
      answer: 'Yes. I bridge UX/UI and visual design in Figma with full-stack development: Next.js, WordPress, and Shopify on the front end, and Laravel, Express, and .NET on the back end.',
    },
    {
      question: 'How can I contact you?',
      answer: 'Email warongkon.gen@gmail.com or call (+66) 99 383 1496.',
    },
  ],
};

export const CONTACT_DATA = {
  heading: 'Ready to Elevate Your Product Experience ?',
  body: "Whether you're launching an e-commerce store, refining a digital product, or building AI-powered visual campaigns, I'm here to help. Share your project details and I'll get back to you.",
  email: SITE_AUTHOR.email,
  phone: SITE_AUTHOR.phone,
  location: SITE_AUTHOR.location,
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

export interface ExperienceHighlight {
  label?: string;
  text: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  logo: ImageMetadata;
  highlights: ExperienceHighlight[];
}

export const ABOUT_DATA = {
  greeting: 'Hello!',
  headline: 'This is Warongkon Fukthongyoo.',
  role: 'Senior Digital Designer',
  bio: 'Senior Digital Designer with 5+ years of experience in e-commerce, specializing in UX/UI design, full-stack web development, and AI-powered visual content. Skilled in creating intuitive digital experiences, high-impact visuals, and scalable design solutions that bridge creativity, technology, and business goals.',
  phone: SITE_AUTHOR.phone,
  location: SITE_AUTHOR.location,
  keySkills: ['#UXUIDesign', '#VisualDesign', '#ProjectManagement', '#DesignThinking'],
  languages: [
    { name: 'Thailand', level: 'Native' },
    { name: 'English', level: 'Conversation working' },
  ],
  thesis: {
    title: 'THE DEVELOPMENT OF A WEB APPLICATION TO PROMOTE RUNNING USING GAMIFICATION PRINCIPLES',
    caseStudyHref: '/works/gofit-app/',
    liveHref: 'https://gofitrunnow.com',
  },
  fullTimeExperience: [
    {
      company: 'Horizon Group (Thailand) co. ltd',
      role: 'Senior Digital Designer',
      period: 'Mar 2026 – Present',
      location: 'Bangkok, Thailand',
      logo: logoHorizon,
      highlights: [
        {
          label: 'End-to-End Delivery',
          text: 'Own the full stream for Lunio Taiwan and Lunio Life — from brief, research, and UX strategy through UI design, frontend build, content production, and launch.',
        },
        {
          label: 'UX/UI & Design System',
          text: 'Designed responsive e-commerce journeys and reusable UI components for lunio.com.tw and luniolife.com.tw, focused on usability, consistency, and conversion.',
        },
        {
          label: 'Data-Driven UX & CRO',
          text: 'Read GA4, Google Search Console, and Microsoft Clarity to see what people search for, how they use each page, and where they drop off before booking, then turn the findings into prioritized UX fixes.',
        },
        {
          label: 'AI-Assisted Customer Insight',
          text: 'Work with the Taiwan marketing team’s Claude setup on audience intent and ad messaging, and set up MiroFish, an open-source multi-agent simulator, to explore booking barriers worth testing with real customers.',
        },
        {
          label: 'Frontend Development',
          text: 'Built and shipped responsive pages and features with Next.js and WordPress, working directly in the codebase instead of handing designs off.',
        },
        {
          label: 'AI & 3D Product Visualization',
          text: 'Created AI-powered 3D-style product visuals and promotional videos for Lunio Boots, Calf Massager, and Neck Massager, from concept and prompting to final edit.',
        },
        {
          label: 'Visual & Motion Graphics',
          text: 'Produced creative campaign visuals, product animations, motion graphics, and digital marketing assets for Lunio Life across web and social media.',
        },
      ],
    },
    {
      company: 'cocosymbiosis',
      role: 'Senior Graphic Designer & Web Developer (1 year contract)',
      period: 'Nov 2024 – Nov 2025',
      location: 'Bangkok, Thailand',
      logo: logoCoco,
      highlights: [
        {
          text: 'Developed and maintained a Shopify-based e-commerce website, ensuring responsive design, SEO optimization, and seamless user experience.',
        },
        {
          text: 'Designed branding materials, product labels, and packaging using Adobe Creative Suite and Figma to strengthen brand identity.',
        },
        {
          text: 'Collaborated with cross-functional teams to align marketing, design, and web development for cohesive visual storytelling.',
        },
      ],
    },
    {
      company: 'Big C Digital',
      role: 'Senior Digital Designer',
      period: 'Aug 2022 – Oct 2024',
      location: 'Bangkok, Thailand',
      logo: logoBigC,
      highlights: [
        {
          text: 'Develop and implement creative strategies and brand guidelines for Big C Call Chat Shop.',
        },
        {
          text: 'Design motion graphics and create presentations to effectively communicate ideas to senior management.',
        },
        {
          text: 'Develop UI design guidelines in Figma to enhance user interface and optimize design performance.',
        },
      ],
    },
    {
      company: 'JD CENTRAL',
      role: 'Graphic Designer',
      period: 'Nov 2020 – Aug 2022',
      location: 'Bangkok, Thailand',
      logo: logoJd,
      highlights: [
        {
          text: 'Design marketing and sales materials: Internal ads, online ads, print ads, presentations, and more.',
        },
        {
          text: 'Collaborate with the team: Provide design templates that adhere to brand guidelines.',
        },
        {
          text: 'Manage the entire design process: From layout and design to proofreading, supervision, and implementation.',
        },
      ],
    },
    {
      company: 'moomall',
      role: 'Graphic Designer',
      period: 'Apr 2020 – Nov 2020',
      location: 'Bangkok, Thailand',
      logo: logoMoomall,
      highlights: [
        {
          text: 'Design and create a range of graphics, including banners, websites, motion graphics, and landing pages.',
        },
        {
          text: 'Develop brand elements such as packaging, logos, and visual content.',
        },
        {
          text: 'Collaborate on content creation to align with branding and marketing strategies.',
        },
      ],
    },
  ] as ExperienceItem[],
  freelanceExperience: [
    {
      company: 'Exness (VG) Ltd.',
      role: 'Senior Visual Designer',
      period: 'May 2024 – Dec 2024',
      location: 'Bangkok, Thailand',
      logo: logoExness,
      highlights: [
        {
          label: 'Thai Market Localization',
          text: 'Developed localized visual strategies and high-quality design assets specifically for the Thai market, enhancing brand resonance and credibility within the local trading community.',
        },
        {
          label: 'Localized Engagement & Motion',
          text: 'Created high-impact graphics and motion content tailored to Thai consumer behavior for regional social media platforms.',
        },
        {
          label: 'Regional Brand Adaptation',
          text: 'Adapted global brand guidelines for the Thai context, ensuring cultural relevance and visual consistency across all domestic marketing initiatives and localized product features.',
        },
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: 'Master of Science Program in Web Engineering and Mobile Application Development',
      school: 'Dhurakij Pundit University',
      period: 'Aug 2023 – Jul 2025',
      location: 'Bangkok',
      logo: logoDpu,
    },
    {
      degree: 'Bachelor of Science, Information Technology',
      school: 'Mae Fah Luang University',
      period: 'Aug 2015 – Sep 2019',
      location: 'Chiang Rai',
      logo: logoMfu,
    },
  ],
  certifications: [
    {
      title: 'Build Wireframes and Low-Fidelity Prototypes',
      issuer: 'Google',
      duration: 'Aug 2023',
      credentialId: '7JDYN33Y4JLQ',
      url: 'https://www.coursera.org/account/accomplishments/certificate/7JDYN33Y4JLQ',
      logo: certGoogle,
    },
    {
      title: 'Start the UX Design Process: Empathize, Define, and Ideate',
      issuer: 'Google',
      duration: 'Aug 2023',
      credentialId: '9NUP48CLYJ5G',
      url: 'https://www.coursera.org/account/accomplishments/certificate/9NUP48CLYJ5G',
      logo: certGoogle,
    },
    {
      title: 'Design Thinking for Digital Solutions',
      issuer: 'Chulalongkorn University',
      duration: 'Aug 2023',
      url: 'https://mycourseville-default.s3.ap-southeast-1.amazonaws.com/system_course_files/2022_2/34873/cvcert_usercert_miniature/cvcert_miniature_544543_64c967663ba90-1037788-16909208062540.jpg',
      logo: certChula,
    },
    {
      title: 'User Experience Design for Mobile Applications Development',
      issuer: 'Mahidol University',
      duration: 'Jul 2023',
      url: 'https://mux.mahidol.ac.th/edxphp/getcer/81845ac9888cc1fc6a7934aba30e72ba8cbbfeaf',
      logo: certMahidol,
    },
    {
      title: 'Foundations of User Experience (UX) Design',
      issuer: 'Google',
      duration: 'Jul 2023',
      credentialId: 'AW3MHJSQTYCY',
      url: 'https://www.coursera.org/account/accomplishments/certificate/AW3MHJSQTYCY',
      logo: certGoogle,
    },
    {
      // No link: the Google Drive file listed on LinkedIn returns 404.
      title: 'Unlock Skill UX/UI 18',
      issuer: 'UXUI STUDIO',
      duration: 'Sep 2022',
      logo: certUxuiStudio,
    },
    {
      title: 'Human–Computer Interaction (HCI)',
      issuer: 'Udemy',
      duration: '2 Months',
      url: 'https://www.udemy.com/course/human-computer-interactions/',
      logo: certUdemy,
    },
    {
      title: 'Google UX designer',
      issuer: 'Coursera',
      duration: '6 Months',
      url: 'https://www.coursera.org/professional-certificates/google-ux-design',
      logo: certCoursera,
    },
    {
      title: 'Figma Masterclass',
      issuer: 'Udemy',
      duration: '1 Month',
      url: 'https://www.udemy.com/course/figma-ux-ui-design-user-experience-tutorial-course/',
      logo: certUdemy,
    },
  ],
  toolsDevelopment: {
    designTools: [
      'Figma',
      'Canva',
      'Capcut',
      'Wordpress',
      'Adobe After Effects',
      'Adobe Illustrator',
      'Adobe Photoshop',
      'Adobe Premiere Pro',
    ],
    projectManagementTools: [
      'Notion',
      'Clickup',
      'Obsidian',
      'Youtrack',
      'Miro',
    ],
  },
  designDevelopment: {
    uxUiVisualDesign: [
      'UX Research',
      'Design System',
      'Color Theory',
      'Visual Design',
      'Prototype',
      'Branding & Identity Design',
      'Typography',
      'Motion Design',
      'Design Management',
    ],
    aiTools: [
      'ClaudeCode',
      'Codex',
      'Grokbot',
      'Opencode',
      'ChatGPT',
      'Higgsfield',
      'Flow',
    ],
  },
  coreSkillCategories: [
    {
      id: 'product',
      label: 'Product & UX/UI Design',
      skills: [
        'UX Research',
        'User Flows & Information Architecture',
        'Wireframing',
        'UI Design',
        'Design Systems',
        'Design Tokens',
        'Prototyping',
        'Interaction Design',
        'Accessibility (WCAG)',
        'A/B Testing',
        'Conversion Optimization (CRO)',
        'Google Analytics 4 (GA4)',
        'Google Search Console',
        'Microsoft Clarity',
        'Design Thinking',
        'Design Management',
      ],
    },
    {
      id: 'fullstack',
      label: 'Full-Stack Development',
      skills: [
        'Next.js',
        'React',
        'Angular',
        'Astro',
        'JavaScript & TypeScript',
        'HTML / CSS',
        'Tailwind CSS',
        'Laravel (PHP)',
        'Express (Node.js)',
        '.NET (C#)',
        'REST APIs',
        'PostgreSQL & MySQL',
        'WordPress',
        'Shopify',
        'Responsive Web Design',
        'Git & GitHub',
        'Vercel',
        'SEO & Web Performance',
      ],
    },
    {
      id: 'ai',
      label: 'AI & Automation',
      skills: [
        'AI Visual Content',
        'Prompt Engineering',
        'AI Image & Video Generation',
        'Agentic Workflows',
        'AI-Assisted Prototyping',
        'Claude Code',
        'Codex',
        'Opencode',
        'ChatGPT',
        'Higgsfield',
        'Flow',
        'MiroFish',
      ],
    },
    {
      id: 'visual',
      label: 'Visual, Brand & Motion',
      skills: [
        'Brand Identity',
        'Typography',
        'Color Theory',
        'Campaign Visuals',
        'Motion Graphics',
        '3D Product Visualization',
        'Figma',
        'Adobe After Effects',
        'Adobe Photoshop',
        'Adobe Illustrator',
        'Adobe Premiere Pro',
        'Canva',
        'CapCut',
      ],
    },
    {
      id: 'pm',
      label: 'Project & Collaboration',
      skills: [
        'Project Management',
        'Cross-functional Collaboration',
        'Notion',
        'ClickUp',
        'Miro',
        'Obsidian',
        'YouTrack',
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
