"use client";

import { useState } from "react";
import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/data/cursos";

const navLinks = [
  { label: "Inicio", href: "/#inicio" },
  { label: "Cursos", href: "/#cursos" },
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Certificaciones", href: "/#certificaciones" },
  { label: "Galería", href: "/#galeria" },
  { label: "Contacto", href: "/#contacto" },
];

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, vi la academia CoffeeTrade y me gustaria saber mas sobre los cursos disponibles.")}`;

const LogoIcon = () => (
  <svg viewBox="0 0 32 32" fill="none" className="w-5 h-5" aria-hidden="true">
    <ellipse cx="16" cy="19" rx="11" ry="8" stroke="#f8eace" strokeWidth="2" fill="none" />
    <path d="M24 17 Q30 17 30 22 Q30 26 24 26" stroke="#f8eace" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M5 19 L27 19" stroke="#f8eace" strokeWidth="0.75" strokeDasharray="1.5 2" opacity="0.4" />
    <path d="M13 12 Q13 8 15 7" stroke="#f8eace" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M19 11 Q19 7 21 6" stroke="#f8eace" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-coffee-100">
      <nav className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between gap-6 md:h-24 md:px-8">

        {/* Logo — reemplazar div+span con Image cuando este el PNG */}
        <Link href="/" aria-label="CoffeeTrade — inicio" className="shrink-0 flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-coffee-800 flex items-center justify-center">
            <LogoIcon />
          </div>
          <span className="font-bold text-coffee-900 text-base tracking-tight hidden sm:inline">
            CoffeeTrade
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-8 flex-1 justify-center">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-bold tracking-wider uppercase text-coffee-900/60 hover:text-coffee-600 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-2 bg-coffee-800 hover:bg-coffee-700 text-white text-sm font-bold tracking-wide px-5 py-2.5 rounded-full transition-colors shrink-0"
        >
          Inscribirme
        </a>

        {/* Mobile toggle */}
        <button
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          <span className={`block w-5 h-0.5 bg-coffee-900 transition-transform duration-200 ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block w-5 h-0.5 bg-coffee-900 transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-coffee-900 transition-transform duration-200 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-coffee-100 bg-white px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-1 mb-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 text-sm font-bold tracking-wider uppercase text-coffee-900/60 hover:text-coffee-600 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-coffee-800 text-white text-sm font-bold tracking-wide px-5 py-3 rounded-full"
            onClick={() => setOpen(false)}
          >
            Inscribirme ahora
          </a>
        </div>
      )}
    </header>
  );
}
