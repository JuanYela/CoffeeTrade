import AnimateIn from "@/components/ui/AnimateIn";

const placeholders = [
  { label: "Clases de barismo", aspect: "aspect-video" },
  { label: "Sesión de cata", aspect: "aspect-square" },
  { label: "Laboratorio JuanCafeLAB", aspect: "aspect-square" },
  { label: "Tostión de café", aspect: "aspect-video" },
  { label: "Entrega de diplomas", aspect: "aspect-square" },
  { label: "Estudiantes en clase", aspect: "aspect-video" },
];

const imageIcon = (
  <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
    <rect x="4" y="10" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="16" cy="21" r="4" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <path d="M4 34 L16 22 L24 30 L32 22 L44 34" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
  </svg>
);

export default function Galeria() {
  return (
    <section id="galeria" className="py-16 bg-parchment-50 md:py-24">
      <div className="max-w-6xl mx-auto px-5">

        <AnimateIn className="mb-12 md:mb-16">
          <p className="text-coffee-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Galería
          </p>
          <h2 className="text-3xl font-bold text-coffee-900 md:text-4xl">
            El espacio y las clases
          </h2>
        </AnimateIn>

        <div className="grid gap-4 grid-cols-2 md:grid-cols-3">
          {placeholders.map((p, i) => (
            <AnimateIn key={p.label} delay={((i % 3) + 1) as 1 | 2 | 3} fade>
              <div
                className={`${p.aspect} rounded-xl bg-coffee-100 border border-coffee-200 flex flex-col items-center justify-center gap-2 overflow-hidden`}
              >
                <div className="text-coffee-300">
                  {imageIcon}
                </div>
                <p className="text-coffee-400/70 text-xs text-center px-4 leading-tight">
                  {p.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn delay={1}>
          <p className="text-center text-coffee-400/50 text-sm mt-8 italic">
            Próximamente: fotos reales del espacio y las clases.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
