import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CoffeeTrade — Academia de Café Especializado en Pasto, Colombia",
  description:
    "Cursos presenciales de barismo, cata y cadena de valor del café con certificación oficial en Pasto, Nariño. Formación especializada en JuanCafeLAB.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={geist.className}>
      <body className="antialiased">
        <Navbar />
        {children}

        {/* Boton flotante de WhatsApp */}
        <div className="fixed bottom-6 right-6 z-50">
          <WhatsAppButton
            message="Hola, vi la academia CoffeeTrade y me gustaria saber mas sobre los cursos disponibles."
            label=""
            className="!px-4 !py-4 rounded-full shadow-lg"
          />
        </div>
      </body>
    </html>
  );
}
