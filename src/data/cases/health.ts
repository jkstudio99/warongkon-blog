import type { CaseStudyItem } from '../case-study-types';
import { section } from '../case-study-types';
import gLanding from '@src/assets/portfolio/cases/gofit-landing.jpg';
import gDashboard from '@src/assets/portfolio/cases/gofit-dashboard.jpg';
import gRun from '@src/assets/portfolio/cases/gofit-run.jpg';
import gRewards from '@src/assets/portfolio/cases/gofit-rewards.jpg';
import gBadges from '@src/assets/portfolio/cases/gofit-badges.jpg';
import gGoals from '@src/assets/portfolio/cases/gofit-goals.jpg';
import gAdmin from '@src/assets/portfolio/cases/gofit-admin.jpg';
import gReports from '@src/assets/portfolio/cases/gofit-reports.jpg';
import gWire from '@src/assets/portfolio/cases/gofit-wire.jpg';
import gHifi from '@src/assets/portfolio/cases/gofit-hifi.jpg';
import gIa from '@src/assets/portfolio/cases/gofit-ia.jpg';
import dLog from '@src/assets/portfolio/cases/dash-log.jpg';
import dStats from '@src/assets/portfolio/cases/dash-stats.jpg';
import dMenu from '@src/assets/portfolio/cases/dash-menu.jpg';
import dProfile from '@src/assets/portfolio/cases/dash-profile.jpg';
import uResearch from '@src/assets/portfolio/cases/umind-research.jpg';
import uPersona from '@src/assets/portfolio/cases/umind-persona.jpg';
import uJourney from '@src/assets/portfolio/cases/umind-journey-map.jpg';
import uEmpathy from '@src/assets/portfolio/cases/umind-empathy.jpg';
import uStory from '@src/assets/portfolio/cases/umind-storyboard.jpg';
import uIa from '@src/assets/portfolio/cases/umind-ia.jpg';
import uHome from '@src/assets/portfolio/cases/umind-home.jpg';
import uMood from '@src/assets/portfolio/cases/umind-mood.jpg';
import uAssess from '@src/assets/portfolio/cases/umind-assess.jpg';
import uConsult from '@src/assets/portfolio/cases/umind-consult.jpg';
import uCommunity from '@src/assets/portfolio/cases/umind-community.jpg';
import uColour from '@src/assets/portfolio/cases/umind-colour.jpg';
import uTimeline from '@src/assets/portfolio/cases/umind-timeline.jpg';
import coverGofit from '@src/assets/portfolio/covers/gofit.webp';
import coverDashDiet from '@src/assets/portfolio/covers/dash-diet.webp';
import coverUmind from '@src/assets/portfolio/covers/umind.webp';

export const gofit: CaseStudyItem = {
  kind: 'case-study',
  slug: 'gofit-app',
  shortTitle: 'Gofit',
  title: 'Gofit: a running web app tested with 20 people',
  summary:
    'Master’s thesis project covering research, design, development and evaluation of a web app that uses badges, goals and rewards to encourage running.',
  category: 'Software Product',
  categories: ['Software Product', 'UX/UI & Mobile'],
  featured: true,
  year: '2024 – 2025',
  role: 'Researcher, Product Designer & Developer',
  context: 'M.Sc. thesis, Dhurakij Pundit University',
  tools: 'Figma, Laravel, MySQL, Leaflet, OpenStreetMap',
  tags: ['Laravel', 'MySQL', 'Maps & GPS', 'User testing'],
  team: 'Solo, with a thesis advisor',
  cardBg: '#faf9f5',
  thumbnail: coverGofit,
  thumbnailAlt: 'Large gofit wordmark on a green glow over the Gofit landing page and member dashboard',
  coverImage: coverGofit,
  coverAlt: 'Large gofit wordmark on a green glow over the Gofit landing page and member dashboard',
  sections: [
    section('overview', [
      { type: 'p', text: 'Gofit is a responsive web app for recording a run, setting goals and collecting badges that can be exchanged for rewards. It has two roles: the runner and the administrator who manages badges, rewards, events and health articles.' },
      { type: 'stats', source: 'Thesis evaluation, 5-point scale', items: [
        { value: '20', label: 'participants aged 20–60' },
        { value: '4.50', label: 'design and usability, simulated run group' },
        { value: '4.20', label: 'performance, real outdoor run group' },
      ] },
      { type: 'images', items: [{ src: gLanding, alt: 'Gofit landing page', caption: 'Landing page of the finished web app.' }] },
    ]),
    section('discover', [
      { type: 'p', text: 'The study began with literature on motivation and gamification, then compared features with Nike Run Club and Fitbit. The comparison showed where a lightweight web app could help: no installation, simple goals and rewards managed by a local organiser.' },
      { type: 'list', items: [
        '20 functional requirements, split between runners and administrators.',
        'Non-functional targets for security, responsive layout, accessibility and at least 200 concurrent users.',
        'GPS permission is requested each time, because location is sensitive data.',
      ] },
      { type: 'note', text: 'The accessibility and concurrency figures are requirements in the thesis, not test results.' },
    ]),
    section('define', [
      { type: 'callout', label: 'Problem', text: 'Starting to run is easy and continuing is hard. How might visible progress and small rewards give people a reason to come back?' },
    ]),
    section('ideate', [
      { type: 'h3', text: 'Motivation loop' },
      { type: 'steps', items: [
        { title: 'Set a goal', text: 'Distance, time or frequency' },
        { title: 'Run', text: 'Live map and statistics' },
        { title: 'Earn', text: 'Badges and points' },
        { title: 'Exchange', text: 'Rewards and events' },
      ] },
      { type: 'h3', text: 'Early mobile concept' },
      { type: 'p', text: 'The first version was a mobile app concept with daily check-in and missions. Its structure and reward loop shaped the web app that was later built for the thesis.' },
      { type: 'images', items: [{ src: gIa, alt: 'Gofit information architecture', caption: 'Information architecture of the early mobile concept.' }] },
    ]),
    section('design', [
      { type: 'images', items: [
        { src: gWire, alt: 'Gofit low fidelity wireframes', caption: 'Wireframes: onboarding, home, search, check-in, mission, reward and profile.' },
        { src: gHifi, alt: 'Gofit high fidelity mobile screens', caption: 'The same flows as high-fidelity mobile screens.' },
      ] },
      { type: 'h3', text: 'The web app that was built' },
      { type: 'images', cols: 2, items: [
        { src: gDashboard, alt: 'Gofit runner dashboard', caption: 'Runner dashboard.' },
        { src: gRun, alt: 'Gofit run tracking screen with map', caption: 'Run tracking with distance, time, speed and calories.' },
        { src: gBadges, alt: 'Gofit badge history', caption: 'Badge history.' },
        { src: gRewards, alt: 'Gofit reward catalogue', caption: 'Rewards grouped by points.' },
      ] },
      { type: 'images', items: [{ src: gGoals, alt: 'Gofit empty goals screen', caption: 'An empty state that explains how goals work.' }] },
      { type: 'h3', text: 'Administration' },
      { type: 'images', cols: 2, items: [
        { src: gAdmin, alt: 'Gofit administrator dashboard', caption: 'Administrator dashboard.' },
        { src: gReports, alt: 'Gofit reports screen', caption: 'Reports grouped by running, badges and articles.' },
      ] },
    ]),
    section('validate', [
      { type: 'p', text: 'Twenty people were selected to match the target group. Five used the app on a real outdoor run and fifteen used a simulated run. One administrator tested the back office. Participants answered a 5-point questionnaire.' },
      { type: 'table', caption: 'Selected results from the thesis tables (mean out of 5)', head: ['Measure', 'Group', 'Score'], rows: [
        ['Time recording', 'Real run, 5 people', '4.60'],
        ['Distance recording', 'Real run, 5 people', '4.40'],
        ['Live route accuracy', 'Real run, 5 people', '4.00'],
        ['Calorie estimate', 'Real run, 5 people', '3.80'],
        ['Functionality', 'Simulated run, 15 people', '4.51'],
        ['Responsiveness', 'Simulated run, 15 people', '4.53'],
      ] },
      { type: 'p', text: 'The lower scores were useful. Calorie and route accuracy depend on GPS quality, which was weaker near tall buildings and trees.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'I built the app with Laravel and MySQL. Leaflet and OpenStreetMap show the route. The back office covers users, badges, rewards, events, articles and reports.' },
    ]),
    section('outcome', [
      { type: 'p', text: 'The project completed the full path from research to a working system and evaluation. Participants gave high scores to design and badges, and reported running more often. This was a small, self-reported study, so it shows promise and not proof of long-term change.' },
      { type: 'note', text: 'The thesis contains a few averages that differ between chapters. This page uses the figures in the detailed result tables. The public demo is currently offline.' },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'Research, requirements, UX/UI, development and evaluation.' },
        { title: 'What I decided', text: 'To build a web app, so testers could join without installing anything.' },
        { title: 'What I learned', text: 'Sensor accuracy is part of the user experience. Good UI cannot hide a wrong route.' },
        { title: 'What I would improve', text: 'Add offline recording and notifications, then run a longer study with a comparison group.' },
      ] },
    ]),
  ],
  related: ['dash-diet-plus', 'umind-app', 'dropstock'],
};

export const dashDiet: CaseStudyItem = {
  kind: 'case-study',
  slug: 'dash-diet-plus',
  shortTitle: 'DASH Diet+',
  title: 'DASH Diet+: food logging inside LINE',
  summary:
    'A web app that lets people with high blood pressure or diabetes log a meal from a photo, check the AI result and see how it fits the DASH diet.',
  category: 'Software Product',
  categories: ['Software Product', 'AI & Automation', 'UX/UI & Mobile'],
  featured: false,
  year: '2025',
  role: 'Product & UX/UI Design',
  context: 'Faculty of Nursing, Naresuan University',
  tools: 'Figma, LINE LIFF, React, Node.js, PostgreSQL',
  tags: ['LINE LIFF', 'React', 'AI food photo', 'Health'],
  team: 'DASH Diet+ project team',
  cardBg: '#faf9f5',
  thumbnail: coverDashDiet,
  thumbnailAlt: 'Large DASH+ wordmark on a teal glow over three phones: food photo, daily calories and stats',
  coverImage: coverDashDiet,
  coverAlt: 'Large DASH+ wordmark on a teal glow over three phones: food photo, daily calories and stats',
  sections: [
    section('overview', [
      { type: 'p', text: 'The DASH diet helps people manage blood pressure, but counting servings and sodium every day is demanding. DASH Diet+ puts food logging inside LINE, an app patients already use, and starts with a photo.' },
    ]),
    section('discover', [
      { type: 'p', text: 'The project team reports three inputs: in-depth interviews with 20 people, a survey of 150 people and clinical observation.' },
      { type: 'table', caption: 'Pain points reported by the project team', head: ['Pain point', 'Share'], rows: [
        ['Logging food is complicated', '85%'],
        ['Thai food data is incomplete', '78%'],
        ['Not enough motivation to continue', '72%'],
        ['DASH information is hard to understand', '68%'],
        ['Do not want to download another app', '55%'],
      ] },
      { type: 'h3', text: 'Three personas' },
      { type: 'cards', items: [
        { title: 'Somchai, 62', text: 'High blood pressure. Uses LINE every day but finds written food logs difficult.' },
        { title: 'Orapin, 55', text: 'Diabetes and high blood pressure. Works full time and often eats out.' },
        { title: 'Wipa, 45', text: 'Wants to prevent illness but finds DASH advice hard to apply to Thai food.' },
      ] },
    ]),
    section('define', [
      { type: 'callout', label: 'How might we', text: 'How might we make DASH food logging easy, quick and part of daily life, without asking patients to learn new technology?' },
    ]),
    section('ideate', [
      { type: 'h3', text: 'Logging a meal from a photo' },
      { type: 'steps', items: [
        { title: 'Take a photo', text: 'From LINE or the web app' },
        { title: 'Check the AI result', text: 'The person confirms the dish' },
        { title: 'Read the advice', text: 'Nutrition and DASH fit' },
        { title: 'Save', text: 'Sign in only at this point' },
      ] },
      { type: 'h3', text: 'Two decisions that shaped the flow' },
      { type: 'cards', items: [
        { title: 'AI suggests, the person confirms', text: 'A photo can be read incorrectly. The result stays editable and is saved only after confirmation.' },
        { title: 'Value before sign-in', text: 'People can analyse a first meal before creating a profile. Sign-in appears when they choose to save.' },
      ] },
    ]),
    section('design', [
      { type: 'images', items: [{ src: dLog, alt: 'DASH Diet+ home, photo and AI result screens', caption: 'Home, photo capture and the AI result with a clear DASH rating.' }] },
      { type: 'p', text: 'The LINE menu uses large buttons, because many users are older adults. Orange marks the main action, taking a photo. Green shows progress and a good result.' },
      { type: 'images', items: [
        { src: dStats, alt: 'DASH Diet+ progress screens', caption: 'Daily and weekly progress.' },
        { src: dMenu, alt: 'DASH Diet+ custom menu screens', caption: 'Creating a personal menu for dishes that repeat.' },
        { src: dProfile, alt: 'DASH Diet+ profile screens', caption: 'Profile and targets, filled in step by step.' },
      ] },
    ]),
    section('validate', [
      { type: 'p', text: 'The app was tried with real users. The written results are not available to publish, so no score is shown here.' },
      { type: 'table', caption: 'Targets in the evaluation plan, not results', head: ['Measure', 'Target'], rows: [
        ['System Usability Scale', 'Above 70'],
        ['Complete a food log', 'More than 90% of participants'],
        ['Find DASH information', 'More than 85% of participants'],
        ['Set a personal target', 'More than 80% of participants'],
      ] },
    ]),
    section('deliver', [
      { type: 'p', text: 'Version 1.0 of the user manual is dated 29 December 2025. The planned architecture uses LINE LIFF and React, a Node.js and PostgreSQL service, and computer vision for food photos.' },
    ]),
    section('outcome', [
      { type: 'p', text: 'The outcome is a working version 1.0 with a user manual. Health impact has not been measured and is not claimed.' },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I contributed', text: 'User flow, product design and UI for the web app, working with the project team.' },
        { title: 'What I learned', text: 'In a health product, showing that AI may be wrong is part of good design.' },
        { title: 'What I would improve', text: 'Publish the usability results and test the confirmation step with older adults.' },
      ] },
    ]),
  ],
  related: ['gofit-app', 'umind-app', 'agentic-design-delivery'],
};

export const umind: CaseStudyItem = {
  kind: 'case-study',
  slug: 'umind-app',
  shortTitle: 'Umind+',
  title: 'Umind+: support for office workers facing burnout',
  summary:
    'A three-month UX/UI case study based on interviews with 12 Bangkok office workers, from research to a design system and more than 60 screens.',
  category: 'UX/UI & Mobile',
  categories: ['UX/UI & Mobile', 'Design System'],
  featured: false,
  year: '2023',
  role: 'UX/UI Designer & Project Manager',
  context: 'UX/UI case study, health technology',
  tools: 'Figma',
  tags: ['User interviews', 'Mobile app', 'Design system'],
  team: 'Case study project',
  cardBg: '#faf9f5',
  thumbnail: coverUmind,
  thumbnailAlt: 'Large umind+ wordmark on a blue glow over three phones showing the home screen and mood check-in',
  coverImage: coverUmind,
  coverAlt: 'Large umind+ wordmark on a blue glow over three phones showing the home screen and mood check-in',
  sections: [
    section('overview', [
      { type: 'p', text: 'Umind+ is a mobile app concept that helps people notice burnout early, record their mood and reach a counsellor or a private community.' },
      { type: 'images', items: [{ src: uTimeline, alt: 'Three month project timeline', caption: 'Project plan from September to November 2023.' }] },
    ]),
    section('discover', [
      { type: 'p', text: 'I interviewed 12 office workers in Bangkok who had experienced burnout. Desk research from CMMU added wider context: in a 2019 study of 1,280 Bangkok workers, 12% were burnt out and 57% were at high risk.' },
      { type: 'images', items: [{ src: uResearch, alt: 'Summary of interviews with 12 office workers', caption: 'Interview summary: stress, work-life balance, access to help and awareness.' }] },
      { type: 'list', items: [
        'Work was the most common cause of stress, at 54.5% of answers.',
        'Talking to a psychologist was the most wanted feature, at 47.1%.',
        'A first self-assessment came second, at 23.5%.',
      ] },
      { type: 'p', text: 'I also reviewed Wysa, Headspace and Calm to see how existing products handle mood, content and support.' },
    ]),
    section('define', [
      { type: 'images', cols: 2, items: [
        { src: uPersona, alt: 'Persona of Toey, a 35 year old office worker', caption: 'Persona: Toey, 35, private company employee.' },
        { src: uEmpathy, alt: 'Empathy map', caption: 'Empathy map from the interviews.' },
      ] },
      { type: 'images', items: [{ src: uJourney, alt: 'User journey map with emotion curve', caption: 'Journey from noticing a problem to following up after support.' }] },
      { type: 'callout', label: 'Problem', text: 'People notice they are tired but do not know if it is burnout, or who to talk to. How might the app make the first step small and private?' },
    ]),
    section('ideate', [
      { type: 'images', items: [{ src: uStory, alt: 'Hand drawn storyboard', caption: 'Storyboard of the first use.' }] },
      { type: 'cards', items: [
        { title: 'Assess', text: 'A short burnout questionnaire with a clear result.' },
        { title: 'Track', text: 'A daily mood check that takes a few taps.' },
        { title: 'Talk', text: 'Find and book a counsellor by chat or video.' },
        { title: 'Share', text: 'A private community for people in a similar situation.' },
      ] },
      { type: 'images', items: [{ src: uIa, alt: 'Umind+ information architecture', caption: 'Information architecture.' }] },
    ]),
    section('design', [
      { type: 'images', items: [
        { src: uHome, alt: 'Two versions of the Umind+ home screen', caption: 'Home: mood first, services second.' },
        { src: uMood, alt: 'Mood tracking screens', caption: 'Daily mood with notes and reasons.' },
        { src: uAssess, alt: 'Burnout assessment screens', caption: 'Assessment questions and four result levels.' },
        { src: uConsult, alt: 'Counsellor booking screens', caption: 'Finding and booking a counsellor.' },
        { src: uCommunity, alt: 'Community screens', caption: 'Community and group creation.' },
        { src: uColour, alt: 'Umind+ colour system', caption: 'Colour system: calm blue with an orange accent.' },
      ] },
    ]),
    section('validate', [
      { type: 'p', text: 'Usability testing with real users was part of the final weeks of the project. The written results are not available to publish, so no success rate is shown.' },
    ]),
    section('deliver', [
      { type: 'p', text: 'The result is a Figma prototype, a design system and more than 60 screens. It was not developed into a released app.' },
    ]),
    section('outcome', [
      { type: 'p', text: 'The project shows a complete path from interviews to interface. No health or business impact is claimed.' },
    ]),
    section('reflection', [
      { type: 'cards', items: [
        { title: 'What I owned', text: 'Interviews, requirements, project plan, brand, UX/UI and design system.' },
        { title: 'What I learned', text: 'For a sensitive topic, the wording of a result matters as much as the score.' },
        { title: 'What I would improve', text: 'Work with a psychologist on the assessment and keep the test evidence in a shared place.' },
      ] },
    ]),
  ],
  related: ['dash-diet-plus', 'gofit-app', 'lunio-design-system'],
};
