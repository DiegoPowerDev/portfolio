"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import useSection from "@/hooks/useSection";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { HOLIDAY_MODE } from "@/content/season";
import { LOCALE_COOKIE, localePath, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

/** Selector EN / ES: guarda la elección para que "/" no vuelva a redirigir */
function LanguageSwitch({ lang, label }: { lang: Locale; label: string }) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex items-center rounded-xl border border-white/10 bg-white/5 p-0.5 text-xs font-semibold"
    >
      {locales.map((l) => (
        <a
          key={l}
          href={localePath(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
          }}
          className={cn(
            "rounded-lg px-2.5 py-1.5 uppercase transition-colors",
            l === lang ? "bg-brand text-white" : "text-white/60 hover:text-white",
          )}
        >
          {l}
        </a>
      ))}
    </div>
  );
}

function Brand() {
  return (
    <a href="#about" className="group flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-sm font-black text-white shadow-lg shadow-orange-500/30 transition-transform group-hover:-rotate-6">
        DT
      </span>
      <span className="text-sm font-bold tracking-tight text-white">
        Diego <span className="text-brand">Torres</span>
      </span>
    </a>
  );
}

export default function Header({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const menuOptions = t.items;
  const { section, setSection } = useSection();
  const [open, setOpen] = useState(false);

  const handleNavClick = (url: string) => {
    setSection(url);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#0d0a08]/85">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        {HOLIDAY_MODE ? (
          <a href="#about" aria-label={t.backToTop} className="flex items-center">
            <Image
              src="/holidays.webp"
              alt={t.holidaysAlt}
              width={308}
              height={80}
              priority
              className="h-9 w-auto"
            />
          </a>
        ) : (
          <Brand />
        )}

        {/* Escritorio */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-1">
            {menuOptions.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  onClick={() => setSection(item.url)}
                  className={cn(
                    "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    section === item.url
                      ? "text-white"
                      : "text-white/60 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {item.title}
                  {section === item.url && (
                    <span className="absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-brand" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} label={t.language} />
          <a
            href="#contact"
            className="hidden h-9 items-center rounded-xl bg-brand px-4 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-110 md:inline-flex"
          >
            {t.hireMe}
          </a>

        {/* Móvil */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 focus:outline-none md:hidden"
            aria-label={t.openMenu}
          >
            <Menu className="h-6 w-6" />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="w-[280px] border-white/10 bg-[#14110f] p-0 text-white sm:w-[320px]"
          >
            <SheetHeader className="border-b border-white/10 px-6 pt-6 pb-4">
              <SheetTitle className="text-left text-lg font-semibold text-white">
                Diego <span className="text-brand">Torres</span>
              </SheetTitle>
            </SheetHeader>

            <nav className="flex flex-col gap-1 p-4">
              {menuOptions.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  onClick={() => handleNavClick(item.url)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-base font-medium transition-colors",
                    section === item.url
                      ? "bg-brand text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white",
                  )}
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        </div>
      </div>
    </header>
  );
}
