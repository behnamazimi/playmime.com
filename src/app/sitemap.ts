import { BLOG_ITEMS } from "@/constants/blog";
import { locales } from "@/i18n/config";
import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

// Pages that exist in every locale; unprefixed paths 404, so always list /en and /fa URLs.
const PAGES: [path: string, priority: number][] = [
  ["", 1],
  ["/play", 0.9],
  ["/play/heads-up", 0.8],
  ["/play/random-word", 0.8],
  ["/how-to-play", 0.8],
  ["/about", 0.5],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = PAGES.flatMap(([path, priority]) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${path}`,
      lastModified,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((loc) => [loc, `${baseUrl}/${loc}${path}`])
        ),
      },
    }))
  );

  // Blog hubs and posts only where posts exist (the empty /fa/blog is thin content).
  const blog = locales.flatMap((locale) =>
    BLOG_ITEMS[locale].length === 0
      ? []
      : [
          { url: `${baseUrl}/${locale}/blog`, lastModified, priority: 0.7 },
          ...BLOG_ITEMS[locale].map((slug) => ({
            url: `${baseUrl}/${locale}/blog/${slug}`,
            lastModified,
            priority: 0.6,
          })),
        ]
  );

  return [...pages, ...blog];
}
