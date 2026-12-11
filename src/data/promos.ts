/**
 * Indie Game Academy promotions shown across Ready Dev Start.
 * One place to change what the wiki promotes: the top bar, the box at the end of each page,
 * the sidebar block and the text banners all read from here.
 *
 * - `until` (YYYY-MM-DD): the promo disappears after that day ends (EST), even if the site isn't rebuilt.
 * - `match`: path prefixes where the promo is the page's box. Empty = everywhere.
 * - `slots`: where it may show. Default both. The catch-all email promo is page-end only, so a page
 *   never asks for the same thing twice (sidebar + end) and the sidebar only carries promos that fit the page.
 *   Frequency rule (2026-12-11): "free class" was on every page twice and read as nagging; keep the word
 *   "free" for the page that is about the free class, and vary the ask elsewhere.
 *   The first active promo in `promos` that matches a page wins, so put the most specific ones first.
 *
 * Academy URLs: the old WordPress URLs below work today and redirect on the new site after the DNS switch.
 * After go-live, switch them to the clean paths (/programs/level-2/ ...).
 */

export const iga = {
  home: "https://indiegameacademy.com/",
  level1: "https://indiegameacademy.com/level-1-class-schedule/",
  level2: "https://indiegameacademy.com/level-2-class-schedule/",
  level3: "https://indiegameacademy.com/class-schedule-level-3/",
  programs: "https://indiegameacademy.com/class-schedule/",
  freeClass: "https://mailchi.mp/a607b7639271/iga-email-signup",
  gddGuide: "https://indiegameacademy.com/free-game-design-document-template-how-to-guide/",
};

/** Adds UTM tags so GA4 shows which wiki placement sent the visit. */
export function track(url: string, campaign: string, placement: string): string {
  const u = new URL(url);
  u.searchParams.set("utm_source", "readydevstart");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_campaign", campaign);
  u.searchParams.set("utm_content", placement);
  return u.toString();
}

export interface Promo {
  id: string;
  until?: string;
  match: string[];
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  slots?: ("page-end" | "sidebar")[];
}

export const promos: Promo[] = [
  {
    id: "l2-holiday",
    until: "2026-12-31",
    match: ["/equipment/game-engines", "/quest-logs/your-first-game", "/quest-logs/getting-started", "/career-guide", "/"],
    eyebrow: "Level 2 starts January 19",
    title: "Build a 3D platformer in Unreal, live",
    text: "Four weeks, two live classes a week with an industry veteran, Blueprints and light code. Holiday price $449 until December 31 (then $599).",
    cta: "See Level 2",
    href: iga.level2,
  },
  {
    id: "l2-jan",
    until: "2027-01-18",
    match: ["/equipment/game-engines", "/quest-logs/your-first-game", "/quest-logs/getting-started", "/career-guide", "/"],
    eyebrow: "Level 2 starts January 19",
    title: "Build a 3D platformer in Unreal, live",
    text: "Four weeks, two live classes a week with an industry veteran, Blueprints and light code. $599, or $299 with a scholarship.",
    cta: "See Level 2",
    href: iga.level2,
  },
  {
    id: "l3-blueprints",
    match: ["/blueprints", "/quest-logs/publishing-guide"],
    eyebrow: "Level 3: Publish",
    title: "Use these templates on a real game",
    text: "In Level 3 your team writes its GDD and pitch deck, launches the game on itch.io in 8 weeks and pitches it to publishers at Pitch Night.",
    cta: "See Level 3",
    href: iga.level3,
  },
  {
    id: "iga-email",
    match: [],
    slots: ["page-end"],
    eyebrow: "From Indie Game Academy",
    title: "Learn game dev live, with working developers",
    text: "One email when something is happening: open classes, Pitch Night and new cohort dates.",
    cta: "Join the IGA email",
    href: iga.freeClass,
  },
];

/** The site-wide top bar. Set to null for none. */
export const topBar: { id: string; until: string; text: string; cta: string; href: string } | null = {
  id: "l2-jan",
  until: "2027-01-18",
  text: "Live class: build a 3D platformer in Unreal with Indie Game Academy. Level 2 starts January 19.",
  cta: "See Level 2",
  href: iga.level2,
};

const endOf = (d: string) => new Date(`${d}T23:59:59-05:00`).getTime();
export const isActive = (p: { until?: string }) => !p.until || endOf(p.until) > Date.now();

/** Active promos for a path, most specific first; the page shows the first one still active in the browser. */
export function promosFor(pathname: string, slot?: "page-end" | "sidebar"): Promo[] {
  return promos.filter((p) => isActive(p) && (!slot || !p.slots || p.slots.includes(slot)) && (p.match.length === 0 || p.match.some((m) => (m === "/" ? pathname === "/" : pathname.startsWith(m)))));
}
