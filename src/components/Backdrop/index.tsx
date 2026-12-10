/**
 * Fondo de programador con la paleta de trendly.studio: cuadrícula tenue
 * que se desvanece, brillos naranja/ámbar y un bloque de código casi
 * transparente. Todo CSS (sin imágenes ni desenfoques), fijo detrás del contenido.
 */

const K = "text-orange-300"; // palabras clave
const S = "text-amber-200"; // textos
const P = "text-white/80"; // propiedades
const C = "text-white/35"; // comentarios

const code: [string, string][][] = [
  [[C, "// diego-torres.dev"]],
  [[K, "const "], [P, "developer"], [C, " = {"]],
  [[P, "  name: "], [S, '"Diego Torres"'], [C, ","]],
  [[P, "  role: "], [S, '"Full Stack Developer"'], [C, ","]],
  [[P, "  stack: "], [C, "["], [S, '"Next.js", "React", "TypeScript"'], [C, "],"]],
  [[P, "  backend: "], [C, "["], [S, '"Node.js", "Firebase", "Laravel"'], [C, "],"]],
  [[P, "  shipping: "], [S, '"Trendly Studio"'], [C, ","]],
  [[P, "  remote: "], [K, "true"], [C, ","]],
  [[C, "};"]],
  [[C, ""]],
  [[K, "export default function "], [P, "build"], [C, "(idea) {"]],
  [[K, "  return "], [P, "ship"], [C, "(idea, { fast: "], [K, "true"], [C, " });"]],
  [[C, "}"]],
];

export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#0a0807]">
      {/* Cuadrícula que se desvanece hacia los bordes */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 100%)",
        }}
      />

      {/* Brillos de marca */}
      <div className="absolute -top-60 -right-40 h-[720px] w-[900px] bg-[radial-gradient(closest-side,rgba(251,146,60,0.2),transparent)]" />
      <div className="absolute -bottom-72 -left-40 h-[640px] w-[820px] bg-[radial-gradient(closest-side,rgba(234,179,8,0.1),transparent)]" />

      {/* Bloque de código tenue (solo pantallas grandes) */}
      <pre className="absolute top-[58%] right-[4%] hidden -translate-y-1/2 font-mono text-[15px] leading-7 opacity-[0.13] xl:block">
        {code.map((line, i) => (
          <div key={i} className="flex">
            <span className="mr-5 w-5 text-right text-white/40 select-none">{i + 1}</span>
            <span>
              {line.map(([cls, text], j) => (
                <span key={j} className={cls}>
                  {text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </pre>

      {/* Viñeta para que el contenido siga legible */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55))]" />
    </div>
  );
}
