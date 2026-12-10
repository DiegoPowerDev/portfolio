/**
 * Idiomas del portafolio.
 *
 * - "/"   → inglés (URL principal, la que ya está indexada)
 * - "/es" → español
 *
 * src/proxy.ts manda a "/es" a quien entra a "/" con el navegador en español,
 * salvo que haya elegido otro idioma con el selector (cookie LOCALE_COOKIE).
 */
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "lang";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}

/** Ruta pública de cada idioma: el inglés no lleva prefijo */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`;
}
