import type { APIRoute } from "astro";
import { execFileSync } from "node:child_process";
import { translatedPairs } from "../i18n";
import { rolePagesEs } from "../data/rolePagesEs";
import { steamAuditorDateModified } from "../data/steamAuditorDate";

/*
 * Generated sitemap: every .astro page is listed automatically, so new pages
 * never need a manual entry. <lastmod> is the date of the page's last git
 * commit (the deploy workflow checks out full history for this). Pages that
 * declare a canonicalPath point at another URL, so they are left out, and so
 * is the 404 page. Dynamic routes are expanded from their data instead.
 */
const sources = import.meta.glob("./**/*.astro", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

function lastModified(file: string): string | undefined {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", `src/pages/${file}`], { encoding: "utf8" }).trim() || undefined;
  } catch {
    return undefined;
  }
}

export const GET: APIRoute = ({ site }) => {
  const pageUrls = Object.entries(sources)
    .filter(([path, source]) => path !== "./404.astro" && path !== "./es/404.astro" && !path.includes("[") && !source.includes("canonicalPath="))
    .map(([path]) => {
      const file = path.slice(2);
      const route = file.replace(/(^|\/)index\.astro$/, "$1").replace(/\.astro$/, "/");
      const routePath = route.startsWith("/") ? route : `/${route}`;
      const pair = translatedPairs.find((t) => t.en === routePath || t.es === routePath);
      const alternates = pair
        ? [
            { hreflang: "en", href: new URL(pair.en, site).href },
            { hreflang: "es", href: new URL(pair.es, site).href },
            { hreflang: "x-default", href: new URL(pair.en, site).href },
          ]
        : [];
      /* Data pages: the snapshot date is the real last change, even when
         only the data file moved in git. */
      const gitDate = lastModified(file);
      const lastmod = routePath.includes("/tools/steam-auditor/")
        ? [gitDate, steamAuditorDateModified].filter(Boolean).sort().at(-1)
        : gitDate;
      return { loc: new URL(route, site).href, lastmod, alternates };
    });

  // Spanish role pages come from one dynamic route, so expand them from data.
  const roleUrls = rolePagesEs.map((role) => {
    const routePath = `/es/career-guide/roles/${role.discipline}/${role.slug}/`;
    const pair = translatedPairs.find((t) => t.es === routePath);
    const alternates = pair
      ? [
          { hreflang: "en", href: new URL(pair.en, site).href },
          { hreflang: "es", href: new URL(pair.es, site).href },
          { hreflang: "x-default", href: new URL(pair.en, site).href },
        ]
      : [];
    return {
      loc: new URL(routePath.slice(1), site).href,
      lastmod: lastModified("es/career-guide/roles/[discipline]/[role]/index.astro"),
      alternates,
    };
  });

  const urls = [...pageUrls, ...roleUrls].sort((a, b) => a.loc.localeCompare(b.loc));

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>${u.alternates.map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`).join("")}${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ""}\n  </url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
