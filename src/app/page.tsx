import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Cursos from "@/components/sections/Cursos";
import SobreNosotros from "@/components/sections/SobreNosotros";
import Certificaciones from "@/components/sections/Certificaciones";
import Galeria from "@/components/sections/Galeria";
import Contacto from "@/components/sections/Contacto";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "CoffeeTrade — Academia de Café Especializado en Pasto, Colombia",
  description:
    "Cursos presenciales de barismo, cata y cadena de valor del café con certificación oficial en Pasto, Nariño.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Cursos />
      <SobreNosotros />
      <Certificaciones />
      <Galeria />
      <Contacto />
      <Footer />
    </main>
  );
}
