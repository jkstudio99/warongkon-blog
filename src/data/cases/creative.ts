import type { ShowcaseItem } from '../case-study-types';
import exness from '@src/assets/portfolio/showcase/exness.webp';
import exnessPoster from '@src/assets/portfolio/showcase/exness-poster.webp';
import exnessStoryboard from '@src/assets/portfolio/showcase/exness-storyboard.webp';
import exnessChart from '@src/assets/portfolio/showcase/exness-chart.webp';
import exnessPartner from '@src/assets/portfolio/showcase/exness-partner.webp';
import exnessWebinar from '@src/assets/portfolio/showcase/exness-webinar.webp';
import exnessBlog from '@src/assets/portfolio/showcase/exness-blog.webp';
import bigcOnlinePoster from '@src/assets/portfolio/showcase/bigc-online-poster.webp';
import bigcBrand from '@src/assets/portfolio/showcase/bigc-brand.webp';
import bigcApp from '@src/assets/portfolio/showcase/bigc-app.webp';
import bigc99 from '@src/assets/portfolio/showcase/bigc-99.webp';
import bigcThursday from '@src/assets/portfolio/showcase/bigc-thursday.webp';
import bigc88 from '@src/assets/portfolio/showcase/bigc-88.webp';
import bigcOneFree from '@src/assets/portfolio/showcase/bigc-onefree.webp';
import bigcTikTok from '@src/assets/portfolio/showcase/bigc-tiktok.webp';
import bigcStore from '@src/assets/portfolio/showcase/bigc-store.webp';
import bigcCubic from '@src/assets/portfolio/showcase/bigc-cubic.webp';
import jdcentral from '@src/assets/portfolio/showcase/jdcentral.webp';
import jdcentralCover from '@src/assets/portfolio/showcase/jdcentral-cover.webp';
import jdcentralBanner from '@src/assets/portfolio/showcase/jdcentral-banner.webp';
import jdcentralWatch from '@src/assets/portfolio/showcase/jdcentral-watch.webp';
import jdcentralPayday from '@src/assets/portfolio/showcase/jdcentral-payday.webp';
import jdcentralAircon from '@src/assets/portfolio/showcase/jdcentral-aircon.webp';
import jdcentralTefal from '@src/assets/portfolio/showcase/jdcentral-tefal.webp';
import jdcentralNestle from '@src/assets/portfolio/showcase/jdcentral-nestle.webp';
import jdcentralLaundry from '@src/assets/portfolio/showcase/jdcentral-laundry.webp';
import yellowthing from '@src/assets/portfolio/showcase/yellowthing.webp';
import mark from '@src/assets/portfolio/showcase/yellowthing-mark.webp';
import pattern from '@src/assets/portfolio/showcase/yellowthing-pattern.webp';
import coffee from '@src/assets/portfolio/showcase/yellowthing-coffee.webp';
import bakery from '@src/assets/portfolio/showcase/yellowthing-bakery.webp';
import shirt from '@src/assets/portfolio/showcase/yellowthing-shirt.webp';
import tote from '@src/assets/portfolio/showcase/yellowthing-tote.webp';
import kmp from '@src/assets/portfolio/showcase/kmp.webp';
import kmpWhite from '@src/assets/portfolio/showcase/kmp-white.webp';
import kmpBlack from '@src/assets/portfolio/showcase/kmp-black.webp';

export const creativeWork: ShowcaseItem[] = [
  {
    kind: 'showcase',
    slug: 'exness',
    title: 'Exness',
    category: 'Social campaign · Motion graphics',
    categories: ['Graphic & Creative'],
    summary: 'Thai-market social campaign for Exness — a gold challenge key visual, trading charts, partner posts, webinars and blog graphics.',
    year: '2024',
    role: 'Senior Visual Designer (Freelance)',
    client: 'Exness (VG) Ltd.',
    tools: 'Illustrator, Photoshop, After Effects',
    tags: ['Motion graphics', 'Social campaign', 'Localisation'],
    thumbnail: exness,
    thumbnailAlt: 'Exness Gold Challenge poster beside a dark XAUUSD technical analysis chart',
    coverImage: exness,
    brief: 'Adapt a global trading brand for Thai traders. The brief covered a Q3 2024 social contest, #ExnessGoldChallenge, and a run of evergreen content: technical analysis charts, partner posts, webinar invitations and blog covers.',
    approach: 'The contest used a pale sage and Exness yellow palette, with a pyramid of 3D gold bars below the XAUUSD ticker. For the education series I kept a dark chart frame for technical posts and a lighter 3D system for partner, webinar and blog artwork in Thai and English.',
    gallery: [
      { src: exnessPoster, alt: 'Exness Gold Challenge Thai key visual with a pyramid of gold bars labelled XAUUSD', caption: 'Gold Contest Challenge key visual' },
      { src: exnessStoryboard, alt: 'Two rows of storyboard frames for the Exness Gold Challenge motion graphic', caption: 'Storyboard & wireframe' },
      { src: exnessChart, alt: 'Dark technical analysis card asking whether NFP data can move the gold price, with an XAUUSD candlestick chart', caption: 'Technical analysis chart' },
      { src: exnessPartner, alt: 'Dark purple Exness partner content graphic with dotted prediction-market icons', caption: "Partner's content" },
      { src: exnessWebinar, alt: 'Exness webinar registration graphic reading Don’t miss out with pale green 3D spheres', caption: 'Webinar content' },
      { src: exnessBlog, alt: 'Exness blog post graphic explaining Stop Loss with a white balance scale on grey', caption: 'Blog post content' },
    ],
  },
  {
    kind: 'showcase',
    slug: 'bigc',
    title: 'Big C',
    category: 'Brand identity & retail campaigns',
    categories: ['Graphic & Creative'],
    summary: 'Corporate identity and year-round retail design for Big C and Big C Mini — from POS and LINE broadcasts to TikTok Live and motion.',
    year: '2022–2024',
    role: 'Senior Digital Designer',
    client: 'Big C Digital',
    tools: 'Illustrator, Photoshop, After Effects, Figma',
    tags: ['Brand identity', 'E-commerce & banners', 'Offline media', 'Motion graphics'],
    thumbnail: bigcOnlinePoster,
    thumbnailAlt: 'Big C Online 10.10 sale film frame with the Big C logo, green 10.10 headline, coins and product tiles on purple',
    coverImage: bigcOnlinePoster,
    motion: {
      src: '/portfolio/showcase/bigc-online-1010.mp4',
      seconds: 15,
      description: 'Big C Online 10.10 sale film: oversized 10.10 type, coins and product tiles move through red, yellow and purple frames, before a ฿100 new-customer coupon and the Big C Online closing card.',
    },
    brief: 'As Senior Digital Designer at Big C Digital I worked across the group’s brands — Big C, Big C Mini, foodplace and Call Chat Shop — on corporate identity, seasonal campaigns and online-to-offline touchpoints.',
    approach: 'The identity pairs Big C’s green and red with Noto Sans Thai for readable Thai and English. Seasonal campaigns carry one offer from app sliders and Facebook posts to LINE broadcasts and in-store standees, while my motion graphics and presentations brought the same palette to screen.',
    gallery: [
      { src: bigcBrand, alt: 'Big C corporate identity board with the green and red logo, PANTONE 375C swatch and foodplace, mini and Prompt typeface lockups', caption: 'Corporate identity' },
      { src: bigcApp, alt: 'Two phone mockups showing Big C app promotion banners on a dark background', caption: 'Big C app campaign visuals' },
      { src: bigc99, alt: 'Green Big C Mini 9.9 Shopping Day LINE broadcast with ฿49 coupon', caption: 'Big C Mini 9.9 Shopping Day' },
      { src: bigcThursday, alt: 'Big C Mini Thursday WOW Facebook artwork with fresh food and ฿20 coupon', caption: 'Big C Mini FreshFood & Thursday WOW' },
      { src: bigc88, alt: 'Green Big C Hyper 8.8 campaign banner with DDAY70 coupons', caption: 'Big C Hyper 8.8' },
      { src: bigcOneFree, alt: 'Red and green Big C Call Chat Shop LINE broadcast offering one free item', caption: 'Call Chat Shop LINE broadcast' },
      { src: bigcTikTok, alt: 'Pink Big C TikTok Live poster with singer Pimrypie', caption: 'Big C × Pimrypie TikTok Live' },
      { src: bigcStore, alt: 'Big C Mini Call Chat Shop standee photographed beside products in a store', caption: 'In-store standee' },
      { src: bigcCubic, alt: 'Two printed cubic display mockups for Big C Call Chat Shop on a pale background', caption: 'Foodplace counter display' },
    ],
  },
  {
    kind: 'showcase',
    slug: 'jdcentral',
    title: 'JD CENTRAL',
    category: 'E-commerce campaigns & banners',
    categories: ['Graphic & Creative'],
    summary: '9.9 Wow Deals and seasonal campaign artwork for JD Central — one key visual adapted into feed ads, LINE, capsules and category banners.',
    year: '2020–2022',
    role: 'Graphic Designer',
    client: 'JD CENTRAL',
    tools: 'Illustrator, Photoshop',
    tags: ['E-commerce', 'Digital banners', 'Campaign adaptation'],
    thumbnail: jdcentral,
    thumbnailAlt: 'JD Central 9.9 Wow Deals electronics key visual beside an Electronics Super Joy Super Sale banner',
    coverImage: jdcentralCover,
    brief: 'JD Central ran a major 9.9 sale across electronics, home appliances and FMCG. I produced the campaign key visual and rolled it out across digital formats and category-level promotions.',
    approach: 'The 9.9 Wow Deals artwork uses a celebratory red-and-yellow palette around up to 90% off. I adapted it to Facebook, LINE, shop-in-shop and capsule placements, then made separate sale posters for electronics, appliances and FMCG brands such as Apple, Samsung, Tefal and Nestlé.',
    gallery: [
      { src: jdcentralBanner, alt: 'Electronics 9.9 Wow Deals horizontal banner with laptops, smartwatch and game console on a pink and yellow checkered floor', caption: '9.9 Wow Deals display banner' },
      { src: jdcentralWatch, alt: 'Apple Watch 6.6 Super Joy campaign card with a ring of watches and a 1,250 baht price', caption: 'Apple Watch 6.6 Super Joy' },
      { src: jdcentralPayday, alt: 'Blue Electronics Payday banner with a gaming monitor and up to 70% off', caption: 'Electronics Payday' },
      { src: jdcentralAircon, alt: 'Purple Air Conditioner Mega Sale banner with air conditioners and up to 50% off', caption: 'Air Conditioner Mega Sale' },
      { src: jdcentralTefal, alt: 'Light pink Tefal sale poster with cookware and up to 70% off', caption: 'Tefal' },
      { src: jdcentralNestle, alt: 'Dark blue Nestlé home delivery banner with coffee, milk and Milo products', caption: 'Nestlé home delivery' },
      { src: jdcentralLaundry, alt: 'Turquoise laundry rainy-season banner with Dettol, Downy and Comfort bottles', caption: 'Laundry rainy season' },
    ],
  },
  {
    kind: 'showcase',
    slug: 'yellowthing-identity',
    title: 'Yellowthing',
    category: 'Brand identity & packaging',
    categories: ['Graphic & Creative'],
    summary: 'A greater-than sign becomes a letter, a pattern and a packaging device for a café built around coding.',
    year: '2024',
    role: 'Graphic Designer',
    client: 'Yellowthing',
    tools: 'Illustrator',
    tags: ['Visual identity', 'Packaging'],
    thumbnail: yellowthing,
    thumbnailAlt: 'Yellowthing café tagline on yellow beside a black tote with the white and yellow wordmark',
    coverImage: yellowthing,
    brief: 'Give a café for people who code an identity that works on a coffee bag, a pastry sleeve and a staff T-shirt.',
    approach: 'I replaced the letter O in Yellowthing with a yellow greater-than sign. Repeating it creates a pattern, while enlarging it gives the packaging a recognisable shape even when part of the wordmark is hidden.',
    gallery: [
      { src: mark, alt: 'The Yellowthing wordmark on a clear-space grid', caption: 'Wordmark construction' },
      { src: pattern, alt: 'Six black and yellow patterns made from the greater-than symbol', caption: 'Pattern variations' },
      { src: coffee, alt: 'Black coffee bags with the white wordmark and yellow labels', caption: 'Coffee packaging' },
      { src: bakery, alt: 'Pastries in black printed sleeves', caption: 'Bakery sleeves' },
      { src: shirt, alt: 'Front and back of a black Yellowthing T-shirt', caption: 'Staff apparel' },
      { src: tote, alt: 'Canvas tote with a vertical café tagline', caption: 'Tote bag' },
    ],
  },
  {
    kind: 'showcase',
    slug: 'kmp-digital-identity',
    title: 'KMP Digital Group',
    category: 'Graphic design · Brand identity',
    categories: ['Graphic & Creative'],
    summary: 'A lowercase wordmark and a blue asterisk carry across light and dark mobile brand posters.',
    year: '2024',
    role: 'Graphic Designer',
    client: 'KMP Digital Group',
    tools: 'Illustrator, Photoshop',
    tags: ['Visual identity', 'Posters'],
    thumbnail: kmp,
    thumbnailAlt: 'KMP Digital Group wordmark on a tilted phone against a white platform and blue sky',
    coverImage: kmp,
    brief: 'Introduce the KMP Digital Group identity in vertical posters designed for a phone screen.',
    approach: 'I paired the rounded lettering with a small blue asterisk. On the light poster, a glass-like shape echoes the asterisk behind the phone. On black, two screens show the wordmark in both colourways.',
    gallery: [
      { src: kmpWhite, alt: 'White KMP poster with a phone over a translucent asterisk', caption: 'Light poster' },
      { src: kmpBlack, alt: 'Two floating phones showing black and white versions of the KMP logo', caption: 'Dark poster' },
    ],
  },
];
