import { Locale, defaultLocale, locales } from "@/i18n/config";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

/**
 * Generate alternates metadata for canonical URL and hreflang tags
 * @param locale - Current locale
 * @param path - Path without locale prefix (e.g., "/about", "/blog/my-post")
 * @param availableLocales - Locales the page exists in (hreflang must not point at 404s)
 */
export function getAlternates(
  locale: Locale,
  path: string = "",
  availableLocales: readonly Locale[] = locales
) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const pathSuffix = normalizedPath === "/" ? "" : normalizedPath;

  const languages: Record<string, string> = {};
  for (const loc of availableLocales) {
    languages[loc] = `${baseUrl}/${loc}${pathSuffix}`;
  }
  languages["x-default"] =
    languages[defaultLocale] ?? `${baseUrl}/${locale}${pathSuffix}`;

  return {
    canonical: `${baseUrl}/${locale}${pathSuffix}`,
    languages,
  };
}
