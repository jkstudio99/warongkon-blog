import type { ShowcaseItem } from '../case-study-types';
import brezi from '@src/assets/portfolio/showcase/brezi.webp';
import breziWide from '@src/assets/portfolio/showcase/brezi-wide.webp';
import breziSocial from '@src/assets/portfolio/showcase/brezi-social.webp';
import lunio from '@src/assets/portfolio/showcase/lunio.webp';
import lunioDetail from '@src/assets/portfolio/showcase/lunio-detail.webp';
import lunioLifestyle from '@src/assets/portfolio/showcase/lunio-lifestyle.webp';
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
    slug: 'brezi-cold-brew',
    title: 'Brezi Cold Brew',
    category: 'Motion graphics · Design test',
    categories: ['Graphic & Creative'],
    summary: 'A coffee machine in a dark café, with the pour at the centre of a 16-second social ad.',
    year: '2026',
    role: 'Graphic & Motion Designer',
    client: 'Brezi',
    tools: 'Illustrator, Photoshop, After Effects',
    tags: ['Motion graphics', 'Campaign design'],
    thumbnail: brezi,
    thumbnailAlt: 'Black Brezi coffee machine pouring cold brew over ice in a dark café',
    coverImage: brezi,
    motion: {
      src: '/portfolio/showcase/brezi.mp4',
      seconds: 16,
      description: 'Thai headlines slide into place above a glass of iced coffee. Steam drifts behind the machine before the Brezi logo appears on black.',
    },
    brief: 'Show how easy it is to make cold brew at home. The artwork had to work as a square social ad and a wide storefront banner.',
    approach: 'I lit the edges of the black machine against a smoky background. In the wide banner the offer sits beside the machine. In the square edit it moves below the glass, leaving the pour in view.',
    gallery: [
      { src: breziSocial, alt: 'Square Thai social post with the coffee machine above a row of offer details', caption: 'Square social artwork' },
      { src: breziWide, alt: 'Wide café banner with Thai copy to the left of the Brezi machine', caption: 'Storefront banner' },
    ],
  },
  {
    kind: 'showcase',
    slug: 'lunio-boot-motion',
    title: 'Lunio 12.12',
    category: 'Motion graphics · Design test',
    categories: ['Graphic & Creative'],
    summary: 'A purple stage, moving spotlights and a pair of floating massage boots for a year-end sale concept.',
    year: '2026',
    role: 'Graphic & Motion Designer',
    client: 'Lunio',
    tools: 'Illustrator, After Effects',
    tags: ['Motion graphics', 'Product compositing'],
    thumbnail: lunio,
    thumbnailAlt: 'Purple Lunio Boot Massager and controller under the 12.12 sale headline',
    coverImage: lunio,
    motion: {
      src: '/portfolio/showcase/lunio.mp4',
      seconds: 23,
      description: 'Fireworks light up a purple stage behind the massage boots and controller. The sale headline stays above the product until the Lunio logo fills the frame.',
    },
    brief: 'Introduce a boot massager in a square sale ad and show how a customer would wear it in two companion graphics.',
    approach: 'I separated the boots and controller against a pool of light. The fireworks move behind the headline, keeping the offer readable. The stills move from a close-up of the fit to a wider view of the boots in use.',
    gallery: [
      { src: lunioDetail, alt: 'Close-up of a seated person wearing the purple massage boots', caption: 'Product fit' },
      { src: lunioLifestyle, alt: 'A woman wearing the massage boots at home with feature icons alongside', caption: 'In use at home' },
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
