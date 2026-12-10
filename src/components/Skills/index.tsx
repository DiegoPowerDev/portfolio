import {
  Bot,
  BrainCircuit,
  Code2,
  Sparkles,
  Terminal,
  CreditCard,
  KeyRound,
  Layers,
  Megaphone,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import SectionTitle from "../SectionTitle";
import Highlight from "../SectionTitle/Highlight";
import type { Dictionary } from "@/i18n";

type T = Dictionary["skills"];

interface Skill {
  /** Nombre fijo, o clave de t.names si se traduce */
  name: string | { key: keyof T["names"] };
  /** Logo en /public; si no hay, se usa `lucide` */
  icon?: string;
  lucide?: LucideIcon;
}

interface SkillGroup {
  category: keyof T["groups"];
  icon: LucideIcon;
  skills: Skill[];
}

const skillGroups: SkillGroup[] = [
  {
    category: "frontend",
    icon: Layers,
    skills: [
      { name: "React", icon: "/react.svg" },
      { name: "Next.js", icon: "/nextjs.svg" },
      { name: "TypeScript", icon: "/typescript.svg" },
      { name: "JavaScript", icon: "/javascript.svg" },
      { name: "Tailwind", icon: "/tailwind.svg" },
      { name: "Zustand", icon: "/zustand.svg" },
      { name: "HTML", icon: "/html.svg" },
      { name: "CSS", icon: "/css.svg" },
    ],
  },
  {
    category: "backend",
    icon: Server,
    skills: [
      { name: "Node.js", icon: "/nodejs.svg" },
      { name: "NestJs", icon: "/nestjs.svg" },
      { name: "Firebase", icon: "/firebase.svg" },
      { name: "PHP", icon: "/php.svg" },
      { name: "Laravel", icon: "/laravel.svg" },
      { name: "PostgreSQL", icon: "/postgresql.svg" },
      { name: "MySQL", icon: "/mysql.svg" },
      { name: "MongoDB", icon: "/mongodb.svg" },
    ],
  },
  {
    category: "ai",
    icon: BrainCircuit,
    skills: [
      { name: "Gemini API", lucide: Sparkles },
      { name: "Claude", lucide: Bot },
      { name: { key: "claudeCode" }, lucide: Terminal },
      { name: { key: "generativeAi" }, lucide: BrainCircuit },
    ],
  },
  {
    category: "saas",
    icon: KeyRound,
    skills: [
      { name: "OAuth 2.0", lucide: KeyRound },
      { name: { key: "socialApis" }, lucide: Megaphone },
      { name: { key: "paypal" }, lucide: CreditCard },
      { name: "Cloudflare R2", icon: "/cloudflare.svg" },
      { name: "Cloudinary", icon: "/cloudinary.svg" },
    ],
  },
  {
    category: "cms",
    icon: Megaphone,
    skills: [
      { name: "WordPress", icon: "/wordpress.svg" },
      { name: "Google Ads", icon: "/googleads.svg" },
      { name: "Google Analytics", icon: "/googleanalytics.svg" },
    ],
  },
  {
    category: "tools",
    icon: Wrench,
    skills: [
      { name: "GitHub", icon: "/github.svg" },
      { name: "Vercel", icon: "/vercel.svg" },
      { name: "Docker", icon: "/docker.svg" },
      { name: "Playwright", icon: "/playwright.svg" },
      { name: "Postman", icon: "/postman.svg" },
    ],
  },
];

export default function Skills({ t }: { t: T }) {
  const label = (n: Skill["name"]) => (typeof n === "string" ? n : t.names[n.key]);
  return (
    <section id="skills" className="flex w-full max-w-6xl flex-col gap-10">
      <SectionTitle
        icon={Code2}
        eyebrow={t.eyebrow}
        title={<Highlight text={t.title} />}
      />

      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.category} className="surface flex flex-col gap-4 p-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wider text-white/80 uppercase">
              <group.icon size={16} className="text-amber-300" />
              {t.groups[group.category]}
            </h3>

            <ul className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li
                  key={label(skill.name)}
                  className="skill-icon group flex cursor-default items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 transition-colors hover:border-amber-400/40 hover:bg-amber-400/10"
                >
                  {skill.icon ? (
                    <Image
                      src={skill.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="object-contain opacity-80 transition-opacity group-hover:opacity-100"
                    />
                  ) : skill.lucide ? (
                    <skill.lucide size={16} className="text-amber-300" />
                  ) : null}
                  <span className="text-sm text-white/80 transition-colors group-hover:text-white">
                    {label(skill.name)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
