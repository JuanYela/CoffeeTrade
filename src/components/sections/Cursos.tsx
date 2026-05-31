import AnimateIn from "@/components/ui/AnimateIn";
import { cursos, WHATSAPP_NUMBER } from "@/data/cursos";

const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

const whatsappIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const icons: Record<string, React.ReactNode> = {
  barismo: (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
      <rect x="16" y="30" width="32" height="22" rx="3" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M28 30 Q28 20 32 16 Q36 20 36 30" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="32" cy="41" rx="10" ry="5" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.4" />
      <path d="M48 36 Q57 36 57 43 Q57 50 48 50" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      <line x1="16" y1="52" x2="48" y2="52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  cata: (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
      <path d="M12 28 Q12 50 32 50 Q52 50 52 28 Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
      <line x1="12" y1="28" x2="52" y2="28" stroke="currentColor" strokeWidth="2" />
      <line x1="22" y1="56" x2="42" y2="56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="32" y1="50" x2="32" y2="56" stroke="currentColor" strokeWidth="2" />
      <path d="M24 20 Q26 15 24 11" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
      <path d="M32 18 Q34 13 32 9" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
      <path d="M40 20 Q42 15 40 11" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
    </svg>
  ),
  "cadena-de-valor": (
    <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12" aria-hidden="true">
      <circle cx="10" cy="48" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="54" cy="16" r="6" stroke="currentColor" strokeWidth="2" fill="none" />
      <line x1="15.2" y1="43.8" x2="26.8" y2="36.2" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.5" />
      <line x1="37.2" y1="27.8" x2="48.8" y2="20.2" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2.5" />
      <path d="M24 37 L27 36 L26 39" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 21 L49 20 L48 23" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export default function Cursos() {
  return (
    <section id="cursos" className="py-16 bg-white md:py-24">
      <div className="max-w-6xl mx-auto px-5">

        <AnimateIn className="mb-12 md:mb-16">
          <p className="text-coffee-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Formación presencial
          </p>
          <h2 className="text-3xl font-bold text-coffee-900 md:text-4xl">
            Nuestros Cursos
          </h2>
          <p className="text-coffee-800/50 mt-3 max-w-xl leading-relaxed md:text-lg">
            Todos los cursos incluyen certificación con diploma y se dictan en el laboratorio de JuanCafeLAB.
          </p>
        </AnimateIn>

        <div className="grid gap-6 md:grid-cols-3">
          {cursos.map((curso, i) => (
            <AnimateIn key={curso.id} delay={(i + 1) as 1 | 2 | 3} className="h-full">
              <div className="flex flex-col h-full border border-coffee-100 rounded-2xl p-6 hover:border-coffee-300 hover:shadow-md transition-all duration-300 bg-white md:p-8">

                <div className="text-coffee-500 mb-5">
                  {icons[curso.id]}
                </div>

                <p className="text-coffee-400 text-xs font-semibold tracking-[0.15em] uppercase mb-2">
                  {curso.duracion} · {curso.nivel}
                </p>

                <h3 className="text-xl font-bold text-coffee-900 mb-1 md:text-2xl">
                  {curso.nombre}
                </h3>

                <p className="text-coffee-600/80 text-sm italic mb-4">
                  {curso.slogan}
                </p>

                <p className="text-coffee-800/55 text-sm leading-relaxed mb-5 flex-1">
                  {curso.descripcion}
                </p>

                <ul className="flex flex-col gap-2 mb-6">
                  {curso.temas.map((tema) => (
                    <li key={tema} className="flex items-center gap-2 text-xs text-coffee-700/65">
                      <span className="w-1.5 h-1.5 rounded-full bg-coffee-400 shrink-0" />
                      {tema}
                    </li>
                  ))}
                </ul>

                <a
                  href={`${WHATSAPP_BASE}?text=${encodeURIComponent(curso.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-5 py-3 rounded-full transition-colors text-sm"
                >
                  {whatsappIcon}
                  Inscribirme
                </a>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
