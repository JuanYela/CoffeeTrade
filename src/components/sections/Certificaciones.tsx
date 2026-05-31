import AnimateIn from "@/components/ui/AnimateIn";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const diplomas = [
  { label: "Barismo" },
  { label: "Cata de Café" },
  { label: "Cadena de Valor" },
  { label: "Próximamente" },
];

const diplomaIcon = (
  <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10" aria-hidden="true">
    <rect x="4" y="8" width="40" height="32" rx="3" stroke="currentColor" strokeWidth="2" fill="none" />
    <line x1="12" y1="18" x2="36" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="12" y1="24" x2="36" y2="24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="12" y1="30" x2="26" y2="30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="36" cy="32" r="7" fill="currentColor" opacity="0.12" stroke="currentColor" strokeWidth="1.5" />
    <polyline points="32,32 35,35 40,29" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const props = [
  {
    titulo: "Respaldo académico",
    texto:
      "Diplomas emitidos por CoffeeTrade con el aval y la infraestructura de JuanCafeLAB.",
  },
  {
    titulo: "Certificación por curso",
    texto:
      "Cada programa tiene su propio diploma. Construí tu perfil profesional curso a curso.",
  },
  {
    titulo: "Valor en la industria",
    texto:
      "Formación orientada a la práctica real, reconocida por empleadores y clientes del sector cafetero.",
  },
];

export default function Certificaciones() {
  return (
    <section id="certificaciones" className="py-16 bg-white md:py-24">
      <div className="max-w-6xl mx-auto px-5">

        <AnimateIn className="mb-12 md:mb-16 max-w-2xl">
          <p className="text-coffee-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Reconocimiento oficial
          </p>
          <h2 className="text-3xl font-bold text-coffee-900 mb-4 md:text-4xl">
            Certificaciones
          </h2>
          <p className="text-coffee-800/55 leading-relaxed">
            Cada curso culmina con la entrega de un diploma que certifica tu formación.
            Un documento que habla de tu compromiso con el café y tu nivel de conocimiento.
          </p>
        </AnimateIn>

        {/* Diploma gallery */}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 mb-14">
          {diplomas.map((d, i) => (
            <AnimateIn key={d.label} delay={(i + 1) as 1 | 2 | 3 | 4}>
              <div className="aspect-[3/4] rounded-xl border-2 border-dashed border-coffee-200 bg-parchment-50 flex flex-col items-center justify-center gap-3 p-4 hover:border-coffee-400 hover:bg-parchment-100 transition-all">
                <div className="text-coffee-300">
                  {diplomaIcon}
                </div>
                <p className="text-coffee-500 text-xs font-semibold text-center leading-tight">
                  {d.label}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* Value props */}
        <AnimateIn>
          <div className="bg-coffee-800 rounded-2xl p-8 grid gap-8 md:grid-cols-3 md:p-10">
            {props.map((item) => (
              <div key={item.titulo}>
                <div className="w-8 h-0.5 bg-coffee-400 mb-4" />
                <h3 className="font-bold text-white mb-2">{item.titulo}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.texto}</p>
              </div>
            ))}
          </div>
        </AnimateIn>

        <AnimateIn delay={1} className="mt-8 flex justify-center">
          <WhatsAppButton
            message="Hola, quisiera saber mas sobre las certificaciones de CoffeeTrade."
            label="Consultar sobre certificaciones"
          />
        </AnimateIn>
      </div>
    </section>
  );
}
