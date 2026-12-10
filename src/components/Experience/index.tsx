import { BriefcaseBusiness, MapPin } from "lucide-react";
import Image from "next/image";
import SectionTitle from "../SectionTitle";
import FadeIn from "../animations/fade-in";
import { cn } from "@/lib/utils";
import Highlight from "../SectionTitle/Highlight";
import type { Dictionary } from "@/i18n";

type ExperienceKey = keyof Dictionary["experience"]["items"];

interface Experience {
  key: ExperienceKey;
  name: string;
  image: string;
  current?: boolean;
  /** Logo sobre fondo oscuro (no necesita la placa blanca) */
  darkLogo?: boolean;
}

/** Datos fijos; los textos (rol, fechas, tareas) vienen del diccionario */
const experiences: Experience[] = [
  { key: "trendly", name: "Trendly Studio", image: "/trendly-icon.webp", current: true, darkLogo: true },
  { key: "trainbeyond", name: "TrainBeyond", image: "/Trainbeyond.svg" },
  { key: "dhmont", name: "Consorcio DHMont", image: "/Consorciodhmont.webp", current: true },
  { key: "nhl", name: "Neon House Led", image: "/nhl.webp" },
];

export default function Experience({ t }: { t: Dictionary["experience"] }) {
  return (
    <section id="experience" className="flex w-full max-w-6xl flex-col gap-10">
      <SectionTitle
        icon={BriefcaseBusiness}
        eyebrow={t.eyebrow}
        title={<Highlight text={t.title} />}
      />

      <div className="relative">
        <div className="absolute top-2 bottom-2 left-[15px] w-[2px] rounded-full bg-gradient-to-b from-orange-400 via-amber-400/60 to-transparent" />

        {experiences.map((base, i) => {
          const exp = { ...base, ...t.items[base.key] };
          return (
          <FadeIn key={exp.name} delay={i * 0.05} className="!items-stretch">
            <div className="relative flex gap-5 pb-8 last:pb-0">
              <div className="relative z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-amber-400/40 bg-[#14110f]">
                <div
                  className={cn(
                    "h-2.5 w-2.5 rounded-full bg-brand",
                    exp.current && "shadow-[0_0_12px_rgba(251,146,60,0.9)]",
                  )}
                />
              </div>

              <div className="surface flex-1 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl",
                        exp.darkLogo ? "bg-white/5" : "bg-white p-1.5",
                      )}
                    >
                      <Image
                        alt={exp.name}
                        src={exp.image}
                        height={56}
                        width={56}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                      <p className="font-medium text-amber-300">{exp.name}</p>
                    </div>
                  </div>
                  <div className="text-right text-sm">
                    <p
                      className={cn(
                        "inline-flex rounded-full px-2.5 py-0.5 font-medium",
                        exp.current
                          ? "border border-emerald-400/25 bg-emerald-500/10 text-emerald-200"
                          : "text-white/60",
                      )}
                    >
                      {exp.duration}
                    </p>
                    <p className="mt-1 flex items-center justify-end gap-1 text-white/45">
                      <MapPin size={13} />
                      {exp.location}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2">
                  {exp.tasks.map((task, j) => (
                    <li key={j} className="flex gap-2.5 leading-relaxed text-white/70">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/80" />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
