import AnimateIn from "@/components/ui/AnimateIn";

const valores = [
  {
    titulo: "Rigor académico",
    descripcion:
      "Formación basada en metodologías internacionales reconocidas en la industria del café especializado.",
  },
  {
    titulo: "Cultura cafetera",
    descripcion:
      "Promovemos el conocimiento y la valoración del café colombiano en toda su dimensión — desde el origen hasta la taza.",
  },
  {
    titulo: "Práctica real",
    descripcion:
      "Cada clase se desarrolla con equipo profesional y café de origen seleccionado en el laboratorio de JuanCafeLAB.",
  },
];

const arrowIcon = (
  <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function SobreNosotros() {
  return (
    <section id="nosotros" className="py-16 bg-parchment-100 md:py-24">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16 md:items-start">

          <AnimateIn>
            <p className="text-coffee-500 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Quiénes somos
            </p>
            <h2 className="text-3xl font-bold text-coffee-900 mb-6 md:text-4xl">
              Sobre CoffeeTrade
            </h2>
            <p className="text-coffee-800/65 leading-relaxed mb-4">
              CoffeeTrade es una academia de café especializado con sede física en{" "}
              <a
                href="https://juancafelab.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-coffee-600 underline underline-offset-2 hover:text-coffee-500 transition-colors"
              >
                JuanCafeLAB
              </a>
              , en Pasto, Nariño. Nacemos de la convicción de que el café es un lenguaje que vale la pena aprender con profundidad.
            </p>
            <p className="text-coffee-800/65 leading-relaxed mb-8">
              Ofrecemos cursos presenciales diseñados para quienes quieren ir más allá de tomar café — para quienes quieren entenderlo, prepararlo y valorarlo con excelencia. Cada programa culmina con un diploma certificado.
            </p>
            <div className="border-l-2 border-coffee-300 pl-5">
              <p className="text-coffee-700 font-medium italic leading-relaxed">
                "Nuestra misión es democratizar el conocimiento del café especial en el sur de Colombia, desde la semilla hasta la taza."
              </p>
            </div>
          </AnimateIn>

          <div className="flex flex-col gap-5">
            {valores.map((v, i) => (
              <AnimateIn key={v.titulo} delay={(i + 1) as 1 | 2 | 3}>
                <div className="bg-white rounded-2xl p-6 border border-coffee-100 hover:border-coffee-200 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-coffee-500 shrink-0" />
                    <h3 className="font-bold text-coffee-900">{v.titulo}</h3>
                  </div>
                  <p className="text-coffee-800/55 text-sm leading-relaxed">{v.descripcion}</p>
                </div>
              </AnimateIn>
            ))}

            <AnimateIn delay={4}>
              <div className="bg-coffee-800 rounded-2xl p-6 text-white">
                <p className="text-parchment-200/50 text-xs font-semibold tracking-[0.2em] uppercase mb-1">
                  Nuestro espacio físico
                </p>
                <p className="font-bold text-lg mb-1">JuanCafeLAB</p>
                <p className="text-white/55 text-sm mb-4 leading-relaxed">
                  Nuestras clases se dictan en el laboratorio de café especial de JuanCafeLAB, Pasto, Nariño.
                </p>
                <a
                  href="https://juancafelab.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-parchment-300 text-sm font-semibold hover:text-white transition-colors"
                >
                  Visitar JuanCafeLAB
                  {arrowIcon}
                </a>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}
