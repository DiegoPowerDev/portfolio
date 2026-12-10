import Image from "next/image";
import { Download, Mail, Rocket, Sparkles } from "lucide-react";
import SocialLinks from "../SocialLinks";
import type { Dictionary } from "@/i18n";

const mainTechnologies: string[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Firebase",
  "WordPress",
];

export default function PersonalData({ t }: { t: Dictionary["about"] }) {
  /** Datos comprobables (nada inventado): se ven en Trendly Studio y la experiencia */
  const highlights = t.highlights;
  return (
    <section id="about" className="flex w-full max-w-6xl flex-col gap-12 pt-6 md:pt-12">
      <div className="flex flex-col-reverse items-center gap-12 md:flex-row md:justify-between">
        <div className="flex max-w-2xl flex-col gap-5">
          {/* Disponibilidad */}
          <span className="mk-enter inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">
            <span className="relative flex h-2 w-2">
              <span className="mk-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t.available}
          </span>

          <div className="mk-enter space-y-3" style={{ ["--d" as string]: "80ms" }}>
            <p className="text-sm font-semibold tracking-[0.18em] text-amber-300 uppercase">
              {t.eyebrow}
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Diego <span className="text-brand">Torres</span>
            </h1>
            <p className="text-xl font-medium text-white/85 sm:text-2xl">
              {t.tagline}
            </p>
          </div>

          <ul
            className="mk-enter flex flex-wrap gap-2"
            style={{ ["--d" as string]: "160ms" }}
          >
            {mainTechnologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80"
              >
                {tech}
              </li>
            ))}
          </ul>

          <p className="mk-enter leading-relaxed text-white/70" style={{ ["--d" as string]: "240ms" }}>
            {t.intro.before}
            <a
              href="https://trendly.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-300 underline decoration-amber-300/40 underline-offset-4 hover:text-amber-200"
            >
              Trendly Studio
            </a>
            {t.intro.after}
          </p>

          <div
            className="mk-enter flex flex-wrap items-center gap-3"
            style={{ ["--d" as string]: "320ms" }}
          >
            <a
              href={t.cvFile.href}
              download={t.cvFile.name}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand px-5 font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:brightness-110"
            >
              <Download size={16} />
              {t.downloadCv}
            </a>
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 font-medium text-white transition hover:bg-white/10"
            >
              <Mail size={16} />
              {t.contactMe}
            </a>
            <div className="ml-1">
              <SocialLinks />
            </div>
          </div>
        </div>

        {/* Foto con burbujas flotantes, como la escena de trendly.studio */}
        <div className="mk-pop relative shrink-0">
          <div className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,rgba(251,146,60,0.35),transparent)]" />
          <div className="relative rounded-full bg-brand p-[3px] shadow-2xl shadow-orange-500/30">
            <div className="h-64 w-64 overflow-hidden rounded-full bg-[#14110f] sm:h-80 sm:w-80">
              <Image
                fetchPriority="high"
                src="/foto.webp"
                width={320}
                height={320}
                alt="Diego Torres"
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>

          <div className="mk-float surface absolute -left-6 top-8 flex items-center gap-2 px-3 py-2 text-sm sm:-left-12">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand text-white">
              <Rocket size={14} />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-white/50">{t.founder}</span>
              <span className="font-semibold text-white">Trendly Studio</span>
            </span>
          </div>
          <div
            className="mk-float surface absolute -right-4 bottom-10 flex items-center gap-2 px-3 py-2 text-sm sm:-right-10"
            style={{ ["--d" as string]: "1.8s" }}
          >
            <Sparkles size={16} className="text-amber-300" />
            <span className="font-semibold text-white">Next.js · AI · SaaS</span>
          </div>
        </div>
      </div>

      {/* Datos destacados */}
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <li
            key={h.label}
            className="surface mk-enter p-5"
            style={{ ["--d" as string]: `${400 + i * 80}ms` }}
          >
            <p className="text-3xl font-bold tracking-tight text-brand">{h.value}</p>
            <p className="mt-1 text-sm text-white/60">{h.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
