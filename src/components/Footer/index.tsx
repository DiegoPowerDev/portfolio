import SocialLinks from "@/components/SocialLinks";
import Highlight from "@/components/SectionTitle/Highlight";
import type { Dictionary } from "@/i18n";

export default function Footer({ t }: { t: Dictionary["footer"] }) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 w-full border-t border-white/[0.08] bg-[#0d0a08]/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-300 uppercase">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {t.available}
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-white">
              <Highlight text={t.title} />
            </h3>
          </div>
          <SocialLinks />
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-6 text-sm text-white/50 sm:flex-row">
          <p>© {year} Diego Torres. {t.rights}</p>
          <a
            href="https://trendly.studio"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber-200"
          >
            {t.founderOf}Trendly<span className="text-brand">Studio</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
