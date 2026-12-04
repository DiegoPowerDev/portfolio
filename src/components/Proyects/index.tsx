"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Folder, Code2, Expand, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import FadeIn from "../animations/fade-in";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { IconBrandGithubFilled } from "@tabler/icons-react";

interface Project {
  name: string;
  image: string;
  problem: string;
  role: string;
  stack: string[];
  result: string;
  liveUrl: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    name: "Bidmont Villa",
    image: "/bidmont.webp",
    problem:
      "The hotel website had poor performance, outdated design, and limited online visibility, affecting both organic traffic and paid campaign results.",
    role: "Frontend & WordPress Developer",
    stack: [
      "WordPress",
      "Gutenberg",
      "WooCommerce",
      "SEO",
      "OpenPay",
      "Google Ads",
      "Google Analytics",
    ],
    result:
      "Completely redesigned and optimized the website, significantly improving performance and SEO. Implemented WooCommerce with OpenPay payment integration, migrated the site from Elementor to Gutenberg, and managed Google Ads + Google Analytics to increase organic traffic and conversion opportunities.",
    liveUrl: "https://bidmontvilla.com",
  },
  {
    name: "TrainBeyond",
    image: "/trainbeyond.webp",
    problem:
      "The existing website had outdated structure, poor performance, and weak SEO.",
    role: "Web Developer (Remote Contractor – US)",
    stack: ["WordPress", "JavaScript", "SEO", "Performance Optimization"],
    result:
      "Redesigned and optimized key pages, improved Core Web Vitals and SEO, and delivered interactive experiences for a US-based Oil & Gas company while working remotely in an Agile team.",
    liveUrl: "https://trainbeyond.com",
  },
  {
    name: "Bantel Perú",
    image: "/bantelperu.webp",
    problem:
      "The main company website was built on WordPress + Elementor and suffered from very poor performance due to excessive plugins, slow loading times, and lack of optimization. It also had content and structural issues that affected user experience and SEO.",
    role: "Frontend & WordPress Developer",
    stack: ["WordPress", "Elementor", "SEO", "Performance", "Google Analytics"],
    result:
      "Completely redesigned key sections of the site, significantly improved performance by reducing unnecessary plugins, and optimized loading speed. Created new sections, updated content according to business needs, implemented proper security practices, regular backups, and ensured correct integration with Google Analytics.",
    liveUrl: "https://bantelperu.com",
  },
  {
    name: "Image Library Platform",
    image: "/image-library.webp",
    problem:
      "Marketing teams struggled with disorganized asset management and lacked a clear way to plan content.",
    role: "Full Stack Developer",
    stack: ["Next.js", "TypeScript", "Firebase", "Cloudinary"],
    result:
      "Built a complete platform with real-time collaboration and an integrated content calendar, improving organization and workflow efficiency for marketing teams.",
    liveUrl: "https://imagelibrarydev.vercel.app",
    githubUrl: "https://github.com/DiegoPowerDev/image-library",
  },
  {
    name: "FastPDFMaster",
    image: "/fast-pdf.webp",
    problem:
      "Existing PDF tools were slow and unreliable for everyday editing tasks.",
    role: "Full Stack Developer",
    stack: [
      "Next.js",
      "Adobe Acrobat API",
      "Cloudflare R2",
      "Tailwind",
      "TypeScript",
    ],
    result:
      "Developed a fast, server-rendered PDF tool with strong Core Web Vitals performance and a clean user experience.",
    liveUrl: "https://fastpdfmaster.vercel.app",
    githubUrl: "https://github.com/DiegoPowerDev/PDF-Master-Editor",
  },
];

export default function Projects() {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    name: string;
  } | null>(null);

  return (
    <div className="max-w-5xl w-full flex flex-col gap-4 px-4">
      <div className="flex items-center gap-2 text-lime-400">
        <Folder size={20} />
        <h2
          className="text-4xl font-medium"
          style={{ textShadow: "0px 12px 20px #a3e635" }}
        >
          PROJECTS
        </h2>
      </div>
      <p className="">Featured projects I&apos;ve built and contributed to.</p>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project, i) => (
          <motion.li
            key={i}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "group relative flex flex-col rounded-xl border border-neutral-800 bg-[#0F1318]",
              "overflow-hidden h-full transition-colors duration-200 hover:shadow-[0_0_24px_8px_rgba(163,230,53,0.25)]",
              "hover:border-lime-400/40",
            )}
          >
            <FadeIn className="flex-1" key={project.name} delay={i * 0.1}>
              {/* Image with click to expand */}
              <div
                className="relative aspect-video max-h-64 bg-neutral-900 flex justify-center cursor-zoom-in overflow-hidden"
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
                  <h3 className="flex items-center gap-2 font-medium text-white text-xl">
                    <span>
                      <Code2 size={20} />
                    </span>
                    {project.name}
                  </h3>
                </div>

                <dl className="text-neutral-300 leading-relaxed space-y-0.5">
                  <div>
                    <dt className="inline text-lime-500">Problem: </dt>
                    <dd className="inline">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="inline text-lime-500">Role: </dt>
                    <dd className="inline">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="inline text-lime-500">Result: </dt>
                    <dd className="inline">{project.result}</dd>
                  </div>
                </dl>

                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="text-sm px-2 py-0.5 rounded-full border border-lime-400/30 text-lime-400 cursor-pointer hover:bg-lime-400 hover:text-black duration-300"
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
                    className="flex-1 h-8 inline-flex items-center justify-center gap-1 w-full font-bold bg-lime-400 text-black hover:bg-lime-400 hover:opacity-80 transition-opacity rounded"
                  >
                    <ExternalLink size={13} />
                    Live Demo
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
                        className="w-full border-neutral-700 rounded p-4 text-white hover:bg-neutral-900 gap-1"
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
        ))}
      </ul>

      {/* ========== LIGHTBOX ========== */}
      <Dialog
        open={!!selectedImage}
        onOpenChange={(open) => !open && setSelectedImage(null)}
      >
        <DialogContent className="max-w-5xl w-[95vw] p-0 bg-black/95 border-2 border-neutral-400 overflow-hidden">
          <DialogTitle className="sr-only">
            {selectedImage?.name} preview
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
    </div>
  );
}
