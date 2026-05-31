import type { Metadata } from "next";
import Cursos from "@/components/sections/Cursos";
import Contacto from "@/components/sections/Contacto";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Cursos — CoffeeTrade | Academia de Café en Pasto",
  description:
    "Cursos de barismo, cata de café y cadena de valor con certificación en Pasto, Nariño. Formación presencial en JuanCafeLAB.",
};

export default function CursosPage() {
  return (
    <main className="pt-24 md:pt-28">
      <div className="bg-parchment-100 py-12 px-5 text-center border-b border-coffee-100">
        <p className="text-coffee-500 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
          Academia CoffeeTrade
        </p>
        <h1 className="text-4xl font-bold text-coffee-900 md:text-5xl">Cursos</h1>
        <p className="text-coffee-800/55 mt-3 max-w-lg mx-auto leading-relaxed">
          Formación presencial con certificación. Todos los cursos se dictan en JuanCafeLAB, Pasto.
        </p>
      </div>
      <Cursos />
      <Contacto />
      <Footer />
    </main>
  );
}
