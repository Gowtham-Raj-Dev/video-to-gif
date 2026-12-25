import type { MetadataRoute } from "next";
import { KEYWORD_PAGES, TOOLS } from "@/lib/tools";
import { absoluteUrl } from "@/lib/site";

// Required for `output: "export"`: render /sitemap.xml once at build time.
export const dynamic = "force-static";

// Date the pages text last really changed. Update it by hand when content changes; a lastmod that moves on every
// deploy teaches Google to ignore it.
// 2026-12-06: made-up testimonials and stats removed from the home page and shared content (7dd866a).
// 2026-12-08: home and footer copy rewritten with specific, true settings; generic marketing and unbacked claims removed.
// 2026-12-25: GIF keyword pages added; the three video-only tools are noindex (their indexed home is videotoimages).
const LAST_CONTENT_UPDATE = "2026-12-25";

/**
 * Emitted as /sitemap.xml by the static export. Tool URLs come from the same
 * TOOLS list that feeds generateStaticParams in app/[slug]/page.tsx, so the
 * sitemap cannot drift from the pages that are actually built. lastmod is
 * LAST_CONTENT_UPDATE above, not the build time.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = LAST_CONTENT_UPDATE;
  const entries: Array<{ path: string; changeFrequency: "daily" | "weekly" | "monthly"; priority: number }> = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/tools", changeFrequency: "weekly", priority: 0.9 },
    ...TOOLS.filter((t) => !t.noindex).map((t) => ({ path: `/${t.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...KEYWORD_PAGES.map((t) => ({ path: `/${t.slug}`, changeFrequency: "weekly" as const, priority: 0.9 })),
    { path: "/about", changeFrequency: "monthly", priority: 0.6 },
    // /community is noindex while its board is empty to crawlers (see app/community/page.tsx), so it is not listed.
    { path: "/contact", changeFrequency: "monthly", priority: 0.5 },
    { path: "/privacy", changeFrequency: "monthly", priority: 0.3 },
    { path: "/terms", changeFrequency: "monthly", priority: 0.3 },
  ];
  return entries.map(({ path, changeFrequency, priority }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency,
    priority,
  }));
}


