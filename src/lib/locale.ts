export const locales = ["en"] as const;

export type Locale = (typeof locales)[number];

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en";
}

/** Old /fr, /en and /ar prefixes stay readable so existing links land on the English page. */
export function splitLocalePrefix(pathname: string): { locale: string | null; path: string } {
  const match = pathname.match(/^\/(fr|en|ar)(?=\/|$)/);
  if (!match) return { locale: null, path: pathname || "/" };
  const rest = pathname.slice(match[0].length);
  return { locale: match[1] ?? null, path: rest.length > 0 ? rest : "/" };
}

export function localePath(_locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean.length > 1 && clean.endsWith("/") ? clean.slice(0, -1) : clean;
}
