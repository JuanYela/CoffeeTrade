"use client";

import AnimateIn from "@/components/ui/AnimateIn";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const LogoPlaceholder = () => (
  <div className="w-20 h-20 rounded-full bg-coffee-800 flex items-center justify-center shadow-md">
    <svg viewBox="0 0 60 60" fill="none" className="w-11 h-11" aria-hidden="true">
      <ellipse cx="30" cy="36" rx="20" ry="13" stroke="#f8eace" strokeWidth="2.5" fill="none" />
      <path d="M46 32 Q56 32 56 40 Q56 47 46 47" stroke="#f8eace" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M10 36 L50 36" stroke="#f8eace" strokeWidth="1" strokeDasharray="2 3" opacity="0.35" />
      <path d="M23 22 Q23 15 27 13" stroke="#f8eace" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M33 20 Q33 13 37 11" stroke="#f8eace" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  </div>
);

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[90vh] flex flex-col items-center justify-center bg-parchment-100 pt-24 pb-20 overflow-hidden md:pt-28"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 coffee-pattern opacity-[0.07] pointer-events-none" aria-hidden="true" />

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #fdf6e8)" }}
        aria-hidden="true"
      />

      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto flex flex-col items-center gap-5">

        <AnimateIn fade className="mb-1">
          <LogoPlaceholder />
        </AnimateIn>

        <AnimateIn delay={1}>
          <p className="text-coffee-500 text-xs font-semibold tracking-[0.25em] uppercase">
            Academia de Café Especializado · Pasto, Colombia
          </p>
        </AnimateIn>

        <AnimateIn delay={2}>
          <h1 className="text-5xl font-bold tracking-tight leading-none text-coffee-900 md:text-6xl lg:text-7xl">
            CoffeeTrade
          </h1>
        </AnimateIn>

        <AnimateIn delay={3}>
          <p className="text-xl font-light text-coffee-600 md:text-2xl tracking-wide italic">
            "Aprende el lenguaje del café."
          </p>
        </AnimateIn>

        <AnimateIn delay={4}>
          <p className="text-base text-coffee-800/60 leading-relaxed max-w-lg md:text-lg">
            Formación presencial en barismo, cata y cadena de valor del café.
            Cada curso incluye{" "}
            <span className="font-semibold text-coffee-700">certificación con diploma</span>.
          </p>
        </AnimateIn>

        <AnimateIn delay={5} className="flex flex-col gap-3 sm:flex-row sm:items-center mt-2">
          <a
            href="#cursos"
            className="inline-flex items-center justify-center bg-coffee-800 hover:bg-coffee-700 text-parchment-100 font-semibold px-8 py-3.5 rounded-full transition-colors shadow-sm"
          >
            Ver cursos
          </a>
          <WhatsAppButton
            message="Hola, vi la academia CoffeeTrade y me gustaria saber mas sobre los cursos disponibles."
            label="Consultar ahora"
          />
        </AnimateIn>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5" aria-hidden="true">
        <span className="text-coffee-400/40 text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-coffee-400/30 to-transparent" />
      </div>
    </section>
  );
}
