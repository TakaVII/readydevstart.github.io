/**
 * Ready Dev Start i18n (Oleada 0, Dec 2026).
 *
 * English lives at the root, Spanish under /es/. Existing sections keep their
 * English slug under /es/ (/es/blueprints/...); new genre guides get localized
 * slugs in each language. `translatedPairs` is the single registry of pages
 * that exist in BOTH languages: hreflang alternates, the language switcher,
 * internal links and the sitemap all read from it, so a page only advertises
 * a translation once that translation is actually published. Add a pair here
 * in the same PR that publishes the Spanish page, never before.
 */

export type Locale = "en" | "es";

export interface TranslatedPair {
  en: string;
  es: string;
}

export const translatedPairs: TranslatedPair[] = [
  { en: "/", es: "/es/" },
];

export function localeFromPath(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

/** The published pair this path belongs to, if any. */
export function pairFor(pathname: string): TranslatedPair | undefined {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return translatedPairs.find((p) => p.en === path || p.es === path);
}

/**
 * Where an internal link to `enPath` should point for a reader in `locale`.
 * Spanish readers get the Spanish page when it exists; until then the link
 * stays on the English page and callers label it as English.
 */
export function localizedHref(enPath: string, locale: Locale): string {
  if (locale === "en") return enPath;
  const pair = translatedPairs.find((p) => p.en === enPath);
  return pair ? pair.es : enPath;
}

export function hasTranslation(enPath: string): boolean {
  return translatedPairs.some((p) => p.en === enPath);
}

/** Chrome strings. Page content is translated in the page itself. */
export const ui = {
  en: {
    home: "Home",
    questLogs: "Quest Logs",
    equipment: "Equipment",
    popularTools: "Popular Tools",
    blueprints: "Blueprints",
    careerGuide: "Career Guide",
    about: "About",
    liveClasses: "Live classes",
    homeAria: "Ready Dev Start, home",
    menuAria: "Toggle navigation menu",
    sidebarAria: "Toggle sidebar navigation",
    languageAria: "Language",
    switchToEs: "Español",
    switchToEsNote: "Español (home page for now)",
    switchToEn: "English",
    inEnglish: "in English for now",
    footerBy: "a free wiki by",
    footerSchool: "the live online game dev school",
    footerLevel2: "Level 2: 3D platformer in Unreal",
    footerEmailList: "Ready Dev Start email list",
    footerAuditor: "Steam Page & Wishlist Auditor",
    defaultDescription:
      "Ready Dev Start! A free repository of knowledge for indie game devs. Made by Indie Game Academy",
    imageAlt: "Ready Dev Start: free game development wiki for indie devs",
    orgDescription:
      "Indie Game Academy is a live online game development school and the publisher of Ready Dev Start, a free game development wiki for indie devs.",
  },
  es: {
    home: "Inicio",
    questLogs: "Quest Logs",
    equipment: "Herramientas",
    popularTools: "Herramientas populares",
    blueprints: "Plantillas",
    careerGuide: "Guía de carreras",
    about: "Acerca de",
    liveClasses: "Clases en vivo",
    homeAria: "Ready Dev Start, inicio",
    menuAria: "Abrir o cerrar el menú de navegación",
    sidebarAria: "Abrir o cerrar la barra lateral",
    languageAria: "Idioma",
    switchToEs: "Español",
    switchToEsNote: "Español (página de inicio por ahora)",
    switchToEn: "English",
    inEnglish: "inglés por ahora",
    footerBy: "una wiki gratuita de",
    footerSchool: "la escuela en línea de desarrollo de videojuegos con clases en vivo",
    footerLevel2: "Level 2: platformer 3D en Unreal",
    footerEmailList: "Lista de correo de Ready Dev Start",
    footerAuditor: "Auditor de página y wishlists de Steam",
    defaultDescription:
      "Ready Dev Start: wiki gratuita de desarrollo de videojuegos para devs indie, hecha por Indie Game Academy.",
    imageAlt: "Ready Dev Start: wiki gratuita de desarrollo de videojuegos para devs indie",
    orgDescription:
      "Indie Game Academy es una escuela en línea de desarrollo de videojuegos con clases en vivo y publica Ready Dev Start, una wiki gratuita para devs indie.",
  },
} as const;

export type UiStrings = (typeof ui)["en"];
