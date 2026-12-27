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
  { en: "/about/", es: "/es/about/" },
  { en: "/quest-logs/", es: "/es/quest-logs/" },
  { en: "/quest-logs/getting-started/", es: "/es/quest-logs/getting-started/" },
  { en: "/quest-logs/game-design-101/", es: "/es/quest-logs/game-design-101/" },
  { en: "/quest-logs/your-first-game/", es: "/es/quest-logs/your-first-game/" },
  { en: "/quest-logs/publishing-guide/", es: "/es/quest-logs/publishing-guide/" },
  { en: "/guides/", es: "/es/guias/" },
  { en: "/guides/how-to-make-a-2d-platformer/", es: "/es/guias/como-hacer-un-platformer-2d/" },
  { en: "/blueprints/", es: "/es/blueprints/" },
  { en: "/blueprints/game-design-doc/", es: "/es/blueprints/game-design-doc/" },
  { en: "/blueprints/one-pager/", es: "/es/blueprints/one-pager/" },
  { en: "/blueprints/pitch-deck/", es: "/es/blueprints/pitch-deck/" },
  { en: "/blueprints/press-kit/", es: "/es/blueprints/press-kit/" },
  { en: "/blueprints/studio-template/", es: "/es/blueprints/studio-template/" },
  { en: "/equipment/", es: "/es/equipment/" },
  { en: "/equipment/game-engines/", es: "/es/equipment/game-engines/" },
  { en: "/equipment/art-tools/", es: "/es/equipment/art-tools/" },
  { en: "/equipment/audio-tools/", es: "/es/equipment/audio-tools/" },
  { en: "/equipment/project-management/", es: "/es/equipment/project-management/" },
  { en: "/equipment/project-management/planning/", es: "/es/equipment/project-management/planning/" },
  { en: "/tools/", es: "/es/tools/" },
  { en: "/tools/steam-auditor/", es: "/es/tools/steam-auditor/" },
  { en: "/career-guide/", es: "/es/career-guide/" },
  { en: "/career-guide/roles/", es: "/es/career-guide/roles/" },
  { en: "/career-guide/job-boards/", es: "/es/career-guide/job-boards/" },
  { en: "/career-guide/resources/", es: "/es/career-guide/resources/" },
  { en: "/career-guide/roles/animation/", es: "/es/career-guide/roles/animation/" },
  { en: "/career-guide/roles/art/", es: "/es/career-guide/roles/art/" },
  { en: "/career-guide/roles/audio/", es: "/es/career-guide/roles/audio/" },
  { en: "/career-guide/roles/business/", es: "/es/career-guide/roles/business/" },
  { en: "/career-guide/roles/design/", es: "/es/career-guide/roles/design/" },
  { en: "/career-guide/roles/infrastructure/", es: "/es/career-guide/roles/infrastructure/" },
  { en: "/career-guide/roles/marketing/", es: "/es/career-guide/roles/marketing/" },
  { en: "/career-guide/roles/production/", es: "/es/career-guide/roles/production/" },
  { en: "/career-guide/roles/programming/", es: "/es/career-guide/roles/programming/" },
  { en: "/career-guide/roles/qa/", es: "/es/career-guide/roles/qa/" },
  { en: "/career-guide/roles/animation/character-animator/", es: "/es/career-guide/roles/animation/character-animator/" },
  { en: "/career-guide/roles/animation/cinematic-animator/", es: "/es/career-guide/roles/animation/cinematic-animator/" },
  { en: "/career-guide/roles/animation/motion-capture-artist/", es: "/es/career-guide/roles/animation/motion-capture-artist/" },
  { en: "/career-guide/roles/animation/rigging-artist/", es: "/es/career-guide/roles/animation/rigging-artist/" },
  { en: "/career-guide/roles/animation/technical-animator/", es: "/es/career-guide/roles/animation/technical-animator/" },
  { en: "/career-guide/roles/animation/ux-ui-animator/", es: "/es/career-guide/roles/animation/ux-ui-animator/" },
  { en: "/career-guide/roles/animation/vfx-animator/", es: "/es/career-guide/roles/animation/vfx-animator/" },
  { en: "/career-guide/roles/art/3d-modeling-artist/", es: "/es/career-guide/roles/art/3d-modeling-artist/" },
  { en: "/career-guide/roles/art/character-artist/", es: "/es/career-guide/roles/art/character-artist/" },
  { en: "/career-guide/roles/art/concept-artist/", es: "/es/career-guide/roles/art/concept-artist/" },
  { en: "/career-guide/roles/art/environment-artist/", es: "/es/career-guide/roles/art/environment-artist/" },
  { en: "/career-guide/roles/art/lighting-artist/", es: "/es/career-guide/roles/art/lighting-artist/" },
  { en: "/career-guide/roles/art/storyboard-artist/", es: "/es/career-guide/roles/art/storyboard-artist/" },
  { en: "/career-guide/roles/art/technical-artist/", es: "/es/career-guide/roles/art/technical-artist/" },
  { en: "/career-guide/roles/art/texture-artist/", es: "/es/career-guide/roles/art/texture-artist/" },
  { en: "/career-guide/roles/art/ux-ui-artist/", es: "/es/career-guide/roles/art/ux-ui-artist/" },
  { en: "/career-guide/roles/art/vfx-artist/", es: "/es/career-guide/roles/art/vfx-artist/" },
  { en: "/career-guide/roles/audio/audio-producer/", es: "/es/career-guide/roles/audio/audio-producer/" },
  { en: "/career-guide/roles/audio/composer/", es: "/es/career-guide/roles/audio/composer/" },
  { en: "/career-guide/roles/audio/foley-artist/", es: "/es/career-guide/roles/audio/foley-artist/" },
  { en: "/career-guide/roles/audio/sound-designer/", es: "/es/career-guide/roles/audio/sound-designer/" },
  { en: "/career-guide/roles/audio/voiceover-artist/", es: "/es/career-guide/roles/audio/voiceover-artist/" },
  { en: "/career-guide/roles/business/business-development-executive/", es: "/es/career-guide/roles/business/business-development-executive/" },
  { en: "/career-guide/roles/business/financial-specialist/", es: "/es/career-guide/roles/business/financial-specialist/" },
  { en: "/career-guide/roles/business/human-resources-specialist/", es: "/es/career-guide/roles/business/human-resources-specialist/" },
  { en: "/career-guide/roles/business/office-studio-manager/", es: "/es/career-guide/roles/business/office-studio-manager/" },
  { en: "/career-guide/roles/business/product-manager/", es: "/es/career-guide/roles/business/product-manager/" },
  { en: "/career-guide/roles/business/specialist-lawyer/", es: "/es/career-guide/roles/business/specialist-lawyer/" },
  { en: "/career-guide/roles/business/user-acquisition-specialist/", es: "/es/career-guide/roles/business/user-acquisition-specialist/" },
  { en: "/career-guide/roles/design/game-designer/", es: "/es/career-guide/roles/design/game-designer/" },
  { en: "/career-guide/roles/design/gameplay-designer/", es: "/es/career-guide/roles/design/gameplay-designer/" },
  { en: "/career-guide/roles/design/level-designer/", es: "/es/career-guide/roles/design/level-designer/" },
  { en: "/career-guide/roles/design/narrative-designer-writer/", es: "/es/career-guide/roles/design/narrative-designer-writer/" },
  { en: "/career-guide/roles/design/system-designer/", es: "/es/career-guide/roles/design/system-designer/" },
  { en: "/career-guide/roles/design/technical-designer/", es: "/es/career-guide/roles/design/technical-designer/" },
  { en: "/career-guide/roles/design/ux-ui-designer/", es: "/es/career-guide/roles/design/ux-ui-designer/" },
  { en: "/career-guide/roles/infrastructure/customer-support-specialist/", es: "/es/career-guide/roles/infrastructure/customer-support-specialist/" },
  { en: "/career-guide/roles/infrastructure/data-analyst/", es: "/es/career-guide/roles/infrastructure/data-analyst/" },
  { en: "/career-guide/roles/infrastructure/data-scientist/", es: "/es/career-guide/roles/infrastructure/data-scientist/" },
  { en: "/career-guide/roles/infrastructure/liveops-engineer/", es: "/es/career-guide/roles/infrastructure/liveops-engineer/" },
  { en: "/career-guide/roles/marketing/campaign-specialist/", es: "/es/career-guide/roles/marketing/campaign-specialist/" },
  { en: "/career-guide/roles/marketing/community-manager/", es: "/es/career-guide/roles/marketing/community-manager/" },
  { en: "/career-guide/roles/marketing/content-marketer/", es: "/es/career-guide/roles/marketing/content-marketer/" },
  { en: "/career-guide/roles/marketing/influencer-marketer/", es: "/es/career-guide/roles/marketing/influencer-marketer/" },
  { en: "/career-guide/roles/marketing/performance-marketer/", es: "/es/career-guide/roles/marketing/performance-marketer/" },
  { en: "/career-guide/roles/marketing/pr-specialist/", es: "/es/career-guide/roles/marketing/pr-specialist/" },
  { en: "/career-guide/roles/marketing/social-media-specialist/", es: "/es/career-guide/roles/marketing/social-media-specialist/" },
  { en: "/career-guide/roles/production/executive-producer/", es: "/es/career-guide/roles/production/executive-producer/" },
  { en: "/career-guide/roles/production/game-producer/", es: "/es/career-guide/roles/production/game-producer/" },
  { en: "/career-guide/roles/production/operations-manager/", es: "/es/career-guide/roles/production/operations-manager/" },
  { en: "/career-guide/roles/production/project-manager/", es: "/es/career-guide/roles/production/project-manager/" },
  { en: "/career-guide/roles/production/publishing-manager/", es: "/es/career-guide/roles/production/publishing-manager/" },
  { en: "/career-guide/roles/programming/ai-programmer/", es: "/es/career-guide/roles/programming/ai-programmer/" },
  { en: "/career-guide/roles/programming/audio-programmer/", es: "/es/career-guide/roles/programming/audio-programmer/" },
  { en: "/career-guide/roles/programming/engine-programmer/", es: "/es/career-guide/roles/programming/engine-programmer/" },
  { en: "/career-guide/roles/programming/gameplay-programmer/", es: "/es/career-guide/roles/programming/gameplay-programmer/" },
  { en: "/career-guide/roles/programming/generalist-programmer/", es: "/es/career-guide/roles/programming/generalist-programmer/" },
  { en: "/career-guide/roles/programming/graphics-programmer/", es: "/es/career-guide/roles/programming/graphics-programmer/" },
  { en: "/career-guide/roles/programming/network-engineer/", es: "/es/career-guide/roles/programming/network-engineer/" },
  { en: "/career-guide/roles/programming/physics-programmer/", es: "/es/career-guide/roles/programming/physics-programmer/" },
  { en: "/career-guide/roles/programming/tools-programmer/", es: "/es/career-guide/roles/programming/tools-programmer/" },
  { en: "/career-guide/roles/programming/ux-ui-programmer/", es: "/es/career-guide/roles/programming/ux-ui-programmer/" },
  { en: "/career-guide/roles/programming/vr-programmer/", es: "/es/career-guide/roles/programming/vr-programmer/" },
  { en: "/career-guide/roles/qa/localization-tester/", es: "/es/career-guide/roles/qa/localization-tester/" },
  { en: "/career-guide/roles/qa/playtester/", es: "/es/career-guide/roles/qa/playtester/" },
  { en: "/career-guide/roles/qa/qa-analyst/", es: "/es/career-guide/roles/qa/qa-analyst/" },
  { en: "/career-guide/roles/qa/qa-engineer/", es: "/es/career-guide/roles/qa/qa-engineer/" },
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
    guides: "Genre Guides",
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
    guides: "Guías por género",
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
    footerLevel2: "Level 2: juego de plataformas 3D en Unreal",
    footerEmailList: "Lista de correo de Ready Dev Start",
    footerAuditor: "Auditor de tu página de Steam y su lista de deseos",
    defaultDescription:
      "Ready Dev Start: wiki gratuita de desarrollo de videojuegos para devs indie, hecha por Indie Game Academy.",
    imageAlt: "Ready Dev Start: wiki gratuita de desarrollo de videojuegos para devs indie",
    orgDescription:
      "Indie Game Academy es una escuela en línea de desarrollo de videojuegos con clases en vivo y publica Ready Dev Start, una wiki gratuita para devs indie.",
  },
} as const;

export type UiStrings = (typeof ui)["en"];
