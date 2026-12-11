/**
 * Persistent Header Announcement Banners Configuration
 * 
 * Instructions for adding or replacing banners:
 * 1. Place your banner image file in `/public/assets/banners/` (e.g. `/public/assets/banners/my-banner.jpg`).
 * 2. Recommended dimensions: 600 x 170 pixels (Aspect ratio ~3.5:1, or 1200 x 340 for Retina displays).
 * 3. Update the `defaultBanners` array below with your new image path, link URL, title, and alt text.
 *    Use WebP or JPG (under ~80 KB). Canva SVG exports embed full PNGs and weigh 1-2.5 MB each.
 *    A banner can also be text only (`kind: 'text'`): no image to make, loads instantly, good for dated offers.
 *    `until` (YYYY-MM-DD) hides a banner after that day ends (EST).
 * 4. The slideshow displays exactly 2 banners per screen on desktop/tablet, and 1 banner per screen on mobile.
 */

import { iga, track } from './promos';

export interface Banner {
  id: string;
  title: string;
  linkUrl: string;
  kind?: 'image' | 'text';
  imageUrl?: string;
  altText?: string;
  /** Text banners: small line above the title, and the button label. */
  eyebrow?: string;
  cta?: string;
  /** Text banners: small image on the right (e.g. a Level badge). */
  badge?: string;
  until?: string;
  /** Shows only after this day ends (EST). */
  after?: string;
}

const steamUtm = 'utm_source=iga&utm_medium=rds&utm_campaign=header_banner';

export const defaultBanners: Banner[] = [
  {
    id: 'banner-l2-holiday',
    kind: 'text',
    until: '2026-12-31',
    eyebrow: 'Level 2 · starts January 19 · $449 until December 31',
    title: 'Build a 3D platformer in Unreal, live',
    cta: 'See Level 2',
    badge: '/assets/banners/level-2-badge.webp',
    linkUrl: track(iga.level2, 'l2-holiday', 'header-banner')
  },
  {
    id: 'banner-l2-jan',
    kind: 'text',
    after: '2026-12-31',
    until: '2027-01-18',
    eyebrow: 'Level 2 · starts January 19',
    title: 'Build a 3D platformer in Unreal, live',
    cta: 'See Level 2',
    badge: '/assets/banners/level-2-badge.webp',
    linkUrl: track(iga.level2, 'l2-jan', 'header-banner')
  },
  {
    id: 'banner-l3',
    title: 'Level 3 - Indie Game Academy',
    imageUrl: '/assets/banners/level-3-2026.webp',
    altText: 'Level 3: Publish. Launch a game with a team at Indie Game Academy',
    linkUrl: track(iga.level3, 'l3', 'header-banner')
  },
  {
    id: 'banner-dotr',
    title: 'Daughter of the Rift - Play it on Steam',
    imageUrl: '/assets/banners/dotr.webp',
    altText: 'Daughter of the Rift - Play it on Steam',
    linkUrl: `https://store.steampowered.com/app/3588170/Daughter_of_the_Rift/?${steamUtm}`
  },
  {
    id: 'banner-www',
    title: 'Whiskers, Wizards and Wands - Play it on Steam',
    imageUrl: '/assets/banners/www.webp',
    altText: 'Whiskers, Wizards and Wands - Play it on Steam',
    linkUrl: `https://store.steampowered.com/app/3588160/Whiskers_Wizards_and_Wands/?${steamUtm}`
  },
  {
    id: 'banner-tbia',
    title: 'The Box is Alive - Play it on Steam',
    imageUrl: '/assets/banners/tbia.webp',
    altText: 'The Box is Alive - Play it on Steam',
    linkUrl: `https://store.steampowered.com/app/3961120/The_Box_is_Alive/?${steamUtm}`
  }
];

const endOf = (d: string) => new Date(`${d}T23:59:59-05:00`).getTime();
/** Banners not expired at build time. Expired ones are also dropped in the browser. */
export const activeBanners = defaultBanners.filter((b) => !b.until || endOf(b.until) > Date.now());
// Banners with `after` stay in the list; the browser drops them until that day has ended.
