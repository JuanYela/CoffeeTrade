import AnimateIn from "@/components/ui/AnimateIn";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const instagramIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

export default function Contacto() {
  return (
    <section id="contacto" className="py-16 bg-white border-t border-coffee-100 md:py-24">
      <div className="max-w-6xl mx-auto px-5">

        <AnimateIn className="mb-10 md:mb-14">
          <p className="text-coffee-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Hablemos
          </p>
          <h2 className="text-3xl font-bold text-coffee-900 md:text-4xl">Contacto</h2>
        </AnimateIn>

        <div className="grid gap-10 md:grid-cols-2 md:gap-16 md:items-start">

          <AnimateIn delay={1}>
            <p className="text-coffee-800/55 leading-relaxed text-sm mb-8 md:text-base">
              ¿Te interesa inscribirte en un curso o querés saber más antes de decidir?
              Escribinos directamente por WhatsApp — respondemos todos los días.
            </p>

            <div className="flex flex-col gap-3 text-coffee-800/50 text-sm mb-8">
              <div className="flex items-center gap-3">
                <span aria-hidden="true">📍</span>
                <span>Dentro de JuanCafeLAB — Pasto, Nariño, Colombia</span>
              </div>
              <div className="flex items-center gap-3">
                <span aria-hidden="true">📸</span>
                <a
                  href="https://www.instagram.com/coffeetraden/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-coffee-600 transition-colors"
                >
                  @coffeetraden en Instagram
                </a>
              </div>
            </div>

            <a
              href="https://www.instagram.com/coffeetraden/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-coffee-800/50 hover:text-coffee-600 transition-colors text-sm font-medium"
            >
              {instagramIcon}
              Seguinos en Instagram
            </a>
          </AnimateIn>

          <AnimateIn delay={2}>
            <div className="flex flex-col gap-5 border border-coffee-100 rounded-2xl p-6 hover:border-coffee-300 hover:shadow-md transition-all duration-300 md:p-8">
              <p className="text-xl font-semibold text-coffee-900 leading-snug md:text-2xl">
                ¿Listo para aprender el lenguaje del café?
              </p>
              <p className="text-coffee-800/50 text-sm leading-relaxed">
                Contanos qué curso te interesa y te damos todos los detalles — fechas, costo y modalidad.
              </p>
              <WhatsAppButton
                message="Hola, vi la academia CoffeeTrade y me gustaria saber mas sobre los cursos disponibles."
                label="Escribirnos por WhatsApp"
              />
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
