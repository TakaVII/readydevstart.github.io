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
  programs: "https://indiegameacademy.com/class-schedule/",
  /** Hosted signup for the separate Ready Dev Start Mailchimp audience (updates only). */
  rdsEmail: "https://indiegameacademy.us1.list-manage.com/subscribe?u=2be4dae947a152d6376f7a23d&id=0b109cd9d5",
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
  /** Spanish copy for /es/ pages. Falls back to English when absent. */
  es?: { eyebrow: string; title: string; text: string; cta: string };
  until?: string;
  match: string[];
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  slots?: ("page-end" | "sidebar")[];
  /** "email-form" renders the RDS Mailchimp capture form instead of a link button. */
  kind?: "link" | "email-form";
}

export const promos: Promo[] = [
  {
    id: "l2-holiday",
    until: "2026-12-31",
    match: ["/equipment/game-engines", "/quest-logs/your-first-game", "/quest-logs/getting-started", "/career-guide", "/"],
    eyebrow: "Level 2 starts January 19",
    title: "Build a 3D platformer in Unreal, live",
    text: "Four weeks of live classes, Tuesdays and Thursdays 6:30-8:30pm EST. Build a 3D platformer in Unreal with Blueprints and light code. $449 until December 31 (then $599). $99 holds your spot.",
    cta: "See Level 2",
    href: iga.level2,
    es: {
      eyebrow: "Level 2 empieza el 19 de enero",
      title: "Haz un juego de plataformas 3D en Unreal, en vivo",
      text: "Cuatro semanas de clases en vivo, martes y jueves de 6:30 a 8:30 pm EST. Haz un juego de plataformas 3D en Unreal con Blueprints y algo de código. US$449 hasta el 31 de diciembre (luego US$599). US$99 reserva tu cupo.",
      cta: "Ver Level 2",
    },
  },
  {
    id: "l2-jan",
    until: "2027-01-18",
    match: ["/equipment/game-engines", "/quest-logs/your-first-game", "/quest-logs/getting-started", "/career-guide", "/"],
    eyebrow: "Level 2 starts January 19",
    title: "Build a 3D platformer in Unreal, live",
    text: "Four weeks of live classes, Tuesdays and Thursdays 6:30-8:30pm EST. Build a 3D platformer in Unreal with Blueprints and light code. $599, or $299 with a scholarship. $99 holds your spot.",
    cta: "See Level 2",
    href: iga.level2,
    es: {
      eyebrow: "Level 2 empieza el 19 de enero",
      title: "Haz un juego de plataformas 3D en Unreal, en vivo",
      text: "Cuatro semanas de clases en vivo, martes y jueves de 6:30 a 8:30 pm EST. Haz un juego de plataformas 3D en Unreal con Blueprints y algo de código. US$599, o US$299 con beca. US$99 reserva tu cupo.",
      cta: "Ver Level 2",
    },
  },
  {
    id: "rds-email-templates",
    match: ["/blueprints", "/quest-logs/publishing-guide"],
    slots: ["sidebar"],
    kind: "email-form",
    eyebrow: "Ready Dev Start updates",
    title: "Get new templates by email",
    text: "One email a month when we add or update a guide or template.",
    cta: "Get RDS updates",
    href: iga.rdsEmail,
    es: {
      eyebrow: "Novedades de Ready Dev Start",
      title: "Recibe las plantillas nuevas por correo",
      text: "Un correo al mes cuando agreguemos o actualicemos una guía o plantilla.",
      cta: "Quiero las novedades",
    },
  },
  {
    id: "rds-email",
    match: [],
    slots: ["page-end"],
    kind: "email-form",
    eyebrow: "Ready Dev Start updates",
    title: "New guides, once a month",
    text: "One email a month with new Ready Dev Start guides, templates and resources. This is the RDS list, separate from Indie Game Academy course emails.",
    cta: "Get RDS updates",
    href: iga.rdsEmail,
    es: {
      eyebrow: "Novedades de Ready Dev Start",
      title: "Guías nuevas, una vez al mes",
      text: "Un correo al mes con guías, plantillas y recursos nuevos de Ready Dev Start. Es la lista de RDS, separada de los correos de cursos de Indie Game Academy.",
      cta: "Quiero las novedades",
    },
  },
];

/** The site-wide top bar. Set to null for none. */
export const topBar: { id: string; until: string; text: string; cta: string; href: string; es?: { text: string; cta: string } } | null = {
  id: "l2-jan",
  until: "2027-01-18",
  text: "Live class: build a 3D platformer in Unreal with Indie Game Academy. Level 2 starts January 19.",
  cta: "See Level 2",
  href: iga.level2,
  es: {
    text: "Clase en vivo: haz un juego de plataformas 3D en Unreal con Indie Game Academy. Level 2 empieza el 19 de enero.",
    cta: "Ver Level 2",
  },
};

const endOf = (d: string) => new Date(`${d}T23:59:59-05:00`).getTime();
export const isActive = (p: { until?: string }) => !p.until || endOf(p.until) > Date.now();

/** Active promos for a path, most specific first; the page shows the first one still active in the browser. */
export function promosFor(pathname: string, slot?: "page-end" | "sidebar"): Promo[] {
  return promos.filter((p) => isActive(p) && (!slot || !p.slots || p.slots.includes(slot)) && (p.match.length === 0 || p.match.some((m) => (m === "/" ? pathname === "/" : pathname.startsWith(m)))));
}
