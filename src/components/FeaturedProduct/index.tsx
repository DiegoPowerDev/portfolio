"use client";

import { useState } from "react";
import { Check, ExternalLink, Expand, Rocket, Sparkles } from "lucide-react";
import Image from "next/image";
import FadeIn from "../animations/fade-in";
import SectionTitle from "../SectionTitle";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import Highlight from "../SectionTitle/Highlight";
import type { Dictionary } from "@/i18n";

// Video promocional generado con HyperFrames (proyecto ~/Desktop/Proyectos/portfolio-video)
const PROMO_VIDEO = "/trendly-promo.mp4";
const PROMO_POSTER = "/trendly-promo-poster.jpg";

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Firebase",
  "PayPal",
  "Cloudflare R2",
  "Gemini",
  "OAuth 2.0",
];

const prices = ["$0", "$19", "$49"];

export default function FeaturedProduct({ t }: { t: Dictionary["featured"] }) {
  const features = t.features;
  const plans = t.plans.map((name, i) => ({ name, price: prices[i] }));
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="featured" className="flex w-full max-w-6xl flex-col gap-10">
      <SectionTitle
        icon={Rocket}
        eyebrow={t.eyebrow}
        title={<Highlight text={t.title} />}
        description={t.description}
      />

      <FadeIn>
        <div className="mk-glow-border w-full rounded-3xl shadow-2xl shadow-orange-950/40">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -right-32 h-96 w-96 bg-[radial-gradient(closest-side,rgba(251,146,60,0.25),transparent)]"
          />
          <div className="relative grid grid-cols-1 lg:grid-cols-2">
            {/* Video promocional */}
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label={t.watchVideo}
              className="group relative m-px flex cursor-zoom-in items-center overflow-hidden rounded-t-[23px] bg-[#0a0807] lg:min-h-[420px] lg:rounded-tr-none lg:rounded-l-[23px]"
            >
              <video
                src={PROMO_VIDEO}
                poster={PROMO_POSTER}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden
                className="aspect-video w-full object-contain"
              />
              <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-black/50 p-1.5 text-white/80 transition group-hover:bg-amber-400 group-hover:text-black">
                <Expand size={14} />
              </span>
            </button>

            {/* Contenido */}
            <div className="flex flex-col justify-center gap-5 p-6 md:p-8">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Image
                    src="/trendly-icon.webp"
                    alt={t.logoAlt}
                    height={48}
                    width={48}
                    className="h-12 w-12 rounded-xl object-contain"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      Trendly<span className="text-brand">Studio</span>
                    </h3>
                    <p className="text-sm text-white/55">{t.subtitle}</p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
                  <Sparkles size={12} />
                  {t.badge}
                </span>
              </div>

              <p className="text-[15px] leading-relaxed text-white/70">
                {t.summary}
              </p>

              <ul className="grid grid-cols-1 gap-2 text-sm text-white/80 sm:grid-cols-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="flex gap-2">
                {plans.map((p) => (
                  <div key={p.name} className="surface-inset flex-1 px-3 py-2 text-center">
                    <p className="text-xs text-white/50">{p.name}</p>
                    <p className="font-bold text-white">
                      {p.price}
                      <span className="text-xs font-normal text-white/40">{t.perMonth}</span>
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="https://trendly.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-fit items-center gap-2 rounded-xl bg-brand px-6 font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:brightness-110"
              >
                <ExternalLink size={16} />
                {t.visit}
              </a>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Visor */}
      <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogContent className="w-[95vw] max-w-5xl overflow-hidden border border-white/10 bg-[#0d0a08] p-4">
          <DialogTitle className="sr-only">{t.videoTitle}</DialogTitle>
          <video
            src={PROMO_VIDEO}
            poster={PROMO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            controls
            className="aspect-video max-h-[85vh] w-full rounded-xl bg-black"
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}
