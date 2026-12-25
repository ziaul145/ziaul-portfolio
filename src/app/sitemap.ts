import type { MetadataRoute } from "next";

/**
 * Fixed content date so the sitemap stays static (required by cacheComponents).
 * Bump this when page content changes.
 */
const CONTENT_LAST_MODIFIED = "2026-12-25";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://devziaul.vercel.app";

  return [
    {
      url: baseUrl,
      lastModified: CONTENT_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
