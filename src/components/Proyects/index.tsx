"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Folder, Expand } from "lucide-react";
import SectionTitle from "../SectionTitle";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import FadeIn from "../animations/fade-in";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { IconBrandGithubFilled } from "@tabler/icons-react";
import Highlight from "../SectionTitle/Highlight";
import type { Dictionary } from "@/i18n";

type ProjectKey = keyof Dictionary["projects"]["items"];

interface Project {
  key: ProjectKey;
  name: string;
  image: string;
  stack: string[];
  liveUrl: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    key: "bidmont",
    name: "Bidmont Villa",
    image: "/bidmont.webp",
    stack: [
      "WordPress",
      "Gutenberg",
      "WooCommerce",
      "SEO",
      "OpenPay",
      "Google Ads",
      "Google Analytics",
    ],
    liveUrl: "https://bidmontvilla.com",
  },
  {
    key: "trainbeyond",
    name: "TrainBeyond",
    image: "/trainbeyond.webp",
    stack: ["WordPress", "JavaScript", "SEO", "Performance Optimization"],
    liveUrl: "https://trainbeyond.com",
  },
  {
    key: "bantel",
    name: "Bantel Perú",
    image: "/bantelperu.webp",
    stack: ["WordPress", "Elementor", "SEO", "Performance", "Google Analytics"],
    liveUrl: "https://bantelperu.com",
  },
  {
    key: "imageLibrary",
    name: "Image Library Platform",
    image: "/image-library.webp",
    stack: ["Next.js", "TypeScript", "Firebase", "Cloudinary"],
    liveUrl: "https://imagelibrarydev.vercel.app",
    githubUrl: "https://github.com/DiegoPowerDev/image-library",
  },
  {
    key: "fastPdf",
    name: "FastPDFMaster",
    image: "/fast-pdf.webp",
    stack: [
      "Next.js",
      "Adobe Acrobat API",
      "Cloudflare R2",
      "Tailwind",
      "TypeScript",
    ],
    liveUrl: "https://fastpdfmaster.vercel.app",
    githubUrl: "https://github.com/DiegoPowerDev/PDF-Master-Editor",
  },
];

export default function Projects({ t }: { t: Dictionary["projects"] }) {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    name: string;
  } | null>(null);

  return (
    <section id="projects" className="flex w-full max-w-6xl flex-col gap-10">
      <SectionTitle
        icon={Folder}
        eyebrow={t.eyebrow}
        title={<Highlight text={t.title} />}
        description={t.description}
      />

      <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((base, i) => {
          const project = { ...base, ...t.items[base.key] };
          return (
          <motion.li
            key={i}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "surface group relative flex h-full flex-col overflow-hidden",
              "transition-[border-color,box-shadow] duration-300 hover:border-amber-400/40 hover:shadow-[0_20px_50px_-20px_rgba(251,146,60,0.45)]",
            )}
          >
            <FadeIn className="flex-1" key={project.name} delay={i * 0.1}>
              {/* Image with click to expand */}
              <div
                className="relative flex aspect-video max-h-64 w-full cursor-zoom-in justify-center overflow-hidden bg-black/30"
                onClick={() =>
                  setSelectedImage({ src: project.image, name: project.name })
                }
              >
                <Image
                  src={project.image}
                  width={500}
                  height={500}
                  alt={project.name}
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />

                {/* Expand icon hint */}
                <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white/70 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand size={14} />
                </div>
              </div>

              <div className="flex w-full flex-col gap-2 p-4 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                </div>

                <dl className="space-y-1.5 text-[15px] leading-relaxed text-white/70">
                  <div>
                    <dt className="inline font-semibold text-amber-300">{t.problem}</dt>
                    <dd className="inline">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-amber-300">{t.role}</dt>
                    <dd className="inline">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-amber-300">{t.result}</dt>
                    <dd className="inline">{project.result}</dd>
                  </div>
                </dl>

                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-white/70"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-2 pt-3 mt-auto">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-full flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110"
                  >
                    <ExternalLink size={13} />
                    {t.liveDemo}
                  </a>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-9 w-full gap-1.5 rounded-xl border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                      >
                        <IconBrandGithubFilled size={13} />
                        GitHub
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </FadeIn>
          </motion.li>
          );
        })}
      </ul>

      {/* ========== LIGHTBOX ========== */}
      <Dialog
        open={!!selectedImage}
        onOpenChange={(open) => !open && setSelectedImage(null)}
      >
        <DialogContent className="w-[95vw] max-w-5xl overflow-hidden border border-white/10 bg-[#0d0a08] p-0">
          <DialogTitle className="sr-only">
            {selectedImage?.name} {t.preview}
          </DialogTitle>

          <div className="relative w-full aspect-video max-h-[85vh]">
            {selectedImage && (
              <Image
                src={selectedImage.src}
                alt={selectedImage.name}
                fill
                className="object-contain"
                sizes="95vw"
                priority
              />
            )}

            {/* Close button */}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
