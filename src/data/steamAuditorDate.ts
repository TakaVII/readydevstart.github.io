import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Single source of truth for the Steam Auditor data date.
 *
 * The data pipeline replaces public/data/steam-auditor.json on every run
 * (twice a week) and stamps `generated_at` inside it. The Auditor pages
 * (EN/ES byline + SoftwareApplication/WebPage schema) and the sitemap
 * lastmod read the date from that stamp at build time, so a data-only PR
 * updates every freshness signal on the next deploy with no code change.
 * Do not hardcode the date anywhere else.
 */
/* Build-time only. cwd is the repo root in CI and locally; the relative URL
   covers running from src/ during development. */
const candidates = [
  join(process.cwd(), "public/data/steam-auditor.json"),
  new URL("../../public/data/steam-auditor.json", import.meta.url).pathname,
];
const snapshotPath = candidates.find((c) => existsSync(c));
if (!snapshotPath) {
  throw new Error("public/data/steam-auditor.json not found: cannot derive dateModified");
}
const snapshot = readFileSync(snapshotPath, "utf8");
const match = snapshot.match(/"generated_at"\s*:\s*"(\d{4}-\d{2}-\d{2})/);
if (!match) {
  throw new Error(
    "steam-auditor.json has no generated_at stamp: cannot derive dateModified",
  );
}

/** ISO calendar date (UTC) of the current Steam Auditor data snapshot. */
export const steamAuditorDateModified: string = match[1];
