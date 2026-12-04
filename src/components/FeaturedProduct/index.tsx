"use client";

import { useState, useEffect, CSSProperties } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Rocket,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Expand,
} from "lucide-react";
import Image from "next/image";
import FadeIn from "../animations/fade-in";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

const images = [
  "/trendly.webp",
  "/trendly2.webp",
  "/trendly3.webp",
  "/trendly4.webp",
];

export default function FeaturedProduct() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Auto-play (solo cuando el lightbox está cerrado)
  useEffect(() => {
    if (isPaused || isLightboxOpen) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, isLightboxOpen]);

  const next = () => setCurrent((prev) => (prev + 1) % images.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div id="featured" className="max-w-5xl w-full flex flex-col gap-6 px-4">
      {/* Section Title */}
      <div className="flex items-center gap-2 text-yellow-400 ">
        <Rocket size={22} />
        <h2
          className="text-4xl font-medium"
          style={{ textShadow: "0px 12px 20px #facc15" }}
        >
          FEATURED PRODUCT
        </h2>
      </div>

      <p className="text-neutral-400 max-w-2xl">
        My own SaaS product currently live and available for sale.
      </p>

      {/* Main Product Card */}
      <FadeIn>
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={cn(
            "group relative overflow-hidden rounded-2xl border border-yellow-400/30",
            "bg-zinc-950/40",
            "hover:shadow-[0_0_40px_12px_rgba(253,199,0,0.4)]",
            "hover:border-yellow-400/60 transition-all duration-300",
          )}
        >
          {/* SaaS Product Badge */}
          <div className="absolute top-4 right-4 z-20">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/40 px-3 py-1 text-xs font-semibold text-yellow-400 backdrop-blur-sm">
              <Sparkles size={12} />
              SaaS Product
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* ========== CAROUSEL ========== */}
            <div
              className="relative aspect-video lg:aspect-auto lg:min-h-[340px] bg-neutral-900 overflow-hidden cursor-zoom-in"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="absolute inset-0"
                  onClick={() => setIsLightboxOpen(true)}
                >
                  <Image
                    src={images[current]}
                    alt={`Trendly Studio screenshot ${current + 1}`}
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={current === 0}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Expand hint icon */}
              <div className="absolute top-3 left-3 z-10 p-1.5 rounded-full bg-black/50 text-white/80 pointer-events-none">
                <Expand size={14} />
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1318]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0F1318]/30 pointer-events-none" />

              {/* Controls */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  className="p-1.5 rounded-full bg-black/50 text-white hover:bg-yellow-400 hover:text-black transition-colors backdrop-blur-sm"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>

                <div className="flex gap-1.5">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrent(index);
                      }}
                      className={cn(
                        "w-2 h-2 rounded-full transition-all duration-300",
                        current === index
                          ? "bg-yellow-400 w-5"
                          : "bg-white/40 hover:bg-white/70",
                      )}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  className="p-1.5 rounded-full bg-black/50 text-white hover:bg-yellow-400 hover:text-black transition-colors backdrop-blur-sm"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* ========== CONTENT ========== */}
            <div className="flex flex-col justify-center p-6 md:p-8 gap-5 relative">
              <Image
                src="/trendly-background.webp"
                alt="trendly logo"
                width={700}
                height={700}
                className="absolute opacity-30 w-full h-auto object-contain"
              />
              <div>
                <h3 className="text-3xl flex items-center font-semibold text-white mb-1">
                  <Image
                    src="/trendly-icon.webp"
                    alt="trendly logo"
                    height={40}
                    width={40}
                    className="object-contain h-10 w-auto"
                  />
                  Trendly Studio
                </h3>
                <p className="text-yellow-400/90 text-sm font-medium">
                  Multi-network social publishing platform
                </p>
              </div>
              <p className="text-neutral-300 leading-relaxed text-[15px]">
                A SaaS platform built for teams and agencies to create,
                schedule, and publish content across Facebook, Instagram,
                LinkedIn, YouTube, and TikTok from a single place. It includes a
                content calendar, bulk publishing, team roles, and AI-powered
                caption and image generation.
              </p>
              {/* Key Features */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-neutral-400">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                  Multi-network publishing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                  Calendar & scheduling
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                  AI captions & images
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                  Team roles & permissions
                </li>
              </ul>
              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5">
                {[
                  "Next.js",
                  "TypeScript",
                  "Firebase",
                  "Stripe",
                  "AI",
                  "Cloudflare R2",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-0.5 rounded-full border border-yellow-400/25 text-yellow-400/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              {/* CTA */}
              <div className="pt-2">
                <a
                  href="https://trendly.studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-6 rounded-lg font-semibold bg-yellow-400 text-black hover:bg-yellow-300 transition-colors"
                >
                  <ExternalLink size={16} />
                  Visit Trendly Studio
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </FadeIn>

      {/* ========== LIGHTBOX (Dialog) ========== */}
      <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogContent className="max-w-5xl w-[95vw] p-4 bg-black/95 border-neutral-400 border-2 overflow-hidden">
          <DialogTitle className="sr-only">
            Trendly Studio screenshot {current + 1}
          </DialogTitle>

          <div className="relative w-full aspect-video max-h-[85vh]">
            <Image
              src={images[current]}
              alt={`Trendly Studio screenshot ${current + 1}`}
              fill
              className="object-contain"
              sizes="95vw"
              priority
            />

            {/* Navigation arrows inside lightbox */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-yellow-400 hover:text-black transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-yellow-400 hover:text-black transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={22} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={cn(
                    "w-2.5 h-2.5 rounded-full transition-all duration-300",
                    current === index
                      ? "bg-yellow-400 w-6"
                      : "bg-white/40 hover:bg-white/70",
                  )}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
