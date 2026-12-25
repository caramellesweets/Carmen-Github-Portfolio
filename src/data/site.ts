// All the editable content for the site lives here.
import type { ImageMetadata } from 'astro';
import sauceNDunk from '../assets/work/sauce-n-dunk.png';
import ultraStriker from '../assets/work/ultra-striker.png';
import tapdownTycoon from '../assets/work/tapdown-tycoon.png';
import crowdConnect from '../assets/work/crowd-connect.jpg';
import homeIceAdvantage from '../assets/work/home-ice-advantage.png';
import shutoutSuperstars from '../assets/work/shutout-superstars.png';
import tradableBitsTile from '../assets/work/tradable-bits-tile.jpg';
import shutoutSuperstarsTile from '../assets/work/shutout-superstars-tile.jpg';
import legendOfLolla2Tile from '../assets/work/legend-of-lolla-2-tile.png';
import myReflection from '../assets/gallery/my-reflection.png';
import pixelArt from '../assets/gallery/pixel-art.png';
import conceptWork from '../assets/gallery/concept-work.png';
import animation from '../assets/gallery/animation.png';
import threeD from '../assets/gallery/three-d.png';

export const site = {
  name: 'Carmen Yuen',
  title: 'Carmen Yuen - Artist',
  copyright: '©2027 CARMEN YUEN',
  // Messages from the About page's contact form are sent here.
  contactEmail: 'carmenyuen08@gmail.com',
  description: 'Carmen Yuen is a multidisciplinary designer and artist in Toronto.',
  links: {
    instagram: 'https://www.instagram.com/caramellesart/?hl=en',
    linkedin: 'http://www.linkedin.com/in/carmen-yuen-2b4aa7186',
  },
};

// Listed under Creative Expertise on the About page.
export const expertise = [
  'Creative Strategy & Collaboration',
  'Game Art, Development & Design',
  'Graphic Design',
  'Illustration',
  'Video & Motion Content',
];

export type Project = {
  title: string;
  image: ImageMetadata;
  // CSS object-position for the thumbnail crop (defaults to centered).
  position?: string;
  // Case study page this thumbnail links to (path within the site).
  href?: string;
};

// The Gallery page's thumbnails, in the same grid as the homepage's.
export const gallery: Project[] = [
  { title: 'My Reflection - Game Experience', image: myReflection, href: '/my-reflection/' },
  { title: 'Pixel Art Illustration', image: pixelArt, href: '/pixel-art/' },
  { title: 'Concept Work', image: conceptWork, href: '/concept-work/' },
  { title: 'Animation', image: animation, href: '/animation/' },
  { title: '3D', image: threeD, href: '/3d/' },
];

// The homepage's thumbnails, shown left to right, top to bottom in a 3-column grid.
export const projects: Project[] = [
  { title: "Raptors x Hellmann's: Sauce N' Dunk", image: sauceNDunk, href: '/sauce-n-dunk/' },
  { title: 'TFC x LG: Ultra Striker', image: ultraStriker, href: '/ultra-striker/' },
  { title: 'Argos x Coinbase: Tapdown Tycoon', image: tapdownTycoon, href: '/tapdown-tycoon/' },
  { title: 'Raptors x Bell: Crowd Connect', image: crowdConnect, position: '28.6% 50%', href: '/crowd-connect/' },
  { title: 'Toronto Maple Leafs x OLG: Home Ice Advantage', image: homeIceAdvantage, href: '/home-ice-advantage/' },
  { title: 'Toronto Maple Leafs x PointsBet: Shutout Superstars', image: shutoutSuperstarsTile, href: '/shutout-superstars/' },
  { title: 'Lollapalooza: Legend of Lolla 2', image: legendOfLolla2Tile, href: '/legend-of-lolla-2/' },
  { title: 'MLSE ARCADE x Tradable Bits', image: tradableBitsTile, href: '/tradable-bits/' },
  { title: 'MLSE ARCADE: FanAccess', image: shutoutSuperstars },
];
