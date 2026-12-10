import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, isLocale, type Locale } from "@/i18n/config";

/**
 * Idioma del portafolio.
 *
 * - "/":   si el visitante eligió idioma (cookie) se respeta; si no, se mira
 *          Accept-Language. Español → redirige a "/es". Si no, sirve el inglés
 *          (reescritura interna a "/en": la URL visible sigue siendo "/").
 * - "/en": redirige a "/" para no duplicar la versión en inglés.
 *
 * Los buscadores no envían Accept-Language en español, así que indexan "/" en
 * inglés y encuentran "/es" por los enlaces hreflang.
 */
function preferredLocale(req: NextRequest): Locale {
  const chosen = req.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(chosen)) return chosen;

  const header = req.headers.get("accept-language") || "";
  const langs = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((l) => l.tag && !Number.isNaN(l.q))
    .sort((a, b) => b.q - a.q);

  for (const { tag } of langs) {
    const base = tag.split("-")[0];
    if (base === "es") return "es";
    if (base === "en") return "en";
  }
  return "en";
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/en" || pathname === "/en/") {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/") {
    const url = req.nextUrl.clone();
    if (preferredLocale(req) === "es") {
      url.pathname = "/es";
      const res = NextResponse.redirect(url, 307);
      res.headers.set("Vary", "Accept-Language, Cookie");
      return res;
    }
    url.pathname = "/en";
    const res = NextResponse.rewrite(url);
    res.headers.set("Vary", "Accept-Language, Cookie");
    return res;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/en", "/en/"],
};
