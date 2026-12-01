import { existsSync, readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";

/**
 * Fails the build when a page shows a site image or video that isn't in the
 * build, so a typo in a `mainImage.src`, a `mainVideo` or a markdown image can't
 * ship as a broken icon.
 */
export default function checkImages(): AstroIntegration {
  return {
    name: "check-images",
    hooks: {
      "astro:build:done": ({ dir }) => {
        const root = fileURLToPath(dir);
        const missing = new Set<string>();
        const pages = readdirSync(root, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".html"));
        for (const page of pages) {
          const html = readFileSync(`${root}/${page}`, "utf8");
          // An image's src, and a video's src and poster.
          for (const [tag] of html.matchAll(/<(?:img|video)\b[^>]*>/g)) {
            for (const [, src] of tag.matchAll(/\s(?:src|poster)="(\/[^"/][^"]*)"/g)) {
              const path = decodeURIComponent(src.split(/[?#]/)[0]);
              if (!existsSync(`${root}${path}`)) missing.add(`  - ${src} on /${page}`);
            }
          }
        }
        if (missing.size > 0) {
          throw new Error(`Images missing from the build:\n${[...missing].join("\n")}`);
        }
      },
    },
  };
}
