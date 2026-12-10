import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** Cabecera de sección al estilo de trendly.studio: icono, antetítulo y título */
export default function SectionTitle({
  icon: Icon,
  eyebrow,
  title,
  description,
}: {
  icon: LucideIcon;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-amber-400/25 bg-amber-400/10 text-amber-300 shadow-lg shadow-orange-950/30">
          <Icon size={18} />
        </span>
        <span className="text-xs font-semibold tracking-[0.18em] text-amber-300 uppercase">{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="max-w-2xl text-white/65">{description}</p>}
    </div>
  );
}
