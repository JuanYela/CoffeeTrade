const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Cursos", href: "#cursos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Certificaciones", href: "#certificaciones" },
  { label: "Galería", href: "#galeria" },
  { label: "Contacto", href: "#contacto" },
];

const instagramIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

const LogoMark = () => (
  <div className="flex items-center gap-2.5">
    <div className="w-8 h-8 rounded-full bg-coffee-500 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
        <ellipse cx="12" cy="15" rx="8" ry="6" stroke="#f8eace" strokeWidth="1.8" fill="none" />
        <path d="M18 13 Q22 13 22 17 Q22 20 18 20" stroke="#f8eace" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M9 9 Q9 6 11 5" stroke="#f8eace" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M14 8 Q14 5 16 4" stroke="#f8eace" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      </svg>
    </div>
    <span className="font-bold text-white text-base tracking-tight">CoffeeTrade</span>
  </div>
);

export default function Footer() {
  return (
    <footer className="bg-coffee-900 text-white">
      <div className="max-w-6xl mx-auto px-5 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <a href="#inicio" aria-label="CoffeeTrade — inicio">
              <LogoMark />
            </a>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">
              Academia de café especializado en Pasto, Nariño. Formación presencial con certificación oficial.
            </p>
            {/* JuanCafeLAB */}
            <div className="border-t border-white/10 pt-4 mt-1">
              <p className="text-white/25 text-xs mb-2">Nuestro espacio físico:</p>
              <a
                href="https://juancafelab.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/45 hover:text-white text-sm transition-colors"
              >
                <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center text-[8px] font-bold tracking-tighter">
                  JC
                </div>
                JuanCafeLAB
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white/25 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Navegación
            </p>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/25 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
              Contacto
            </p>
            <div className="flex flex-col gap-2 text-sm text-white/55 mb-5">
              <span>📍 Pasto, Nariño, Colombia</span>
              <span>Dentro de JuanCafeLAB</span>
            </div>
            <a
              href="https://www.instagram.com/coffeetraden/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @coffeetraden"
              className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm"
            >
              {instagramIcon}
              @coffeetraden
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col gap-1 md:flex-row md:justify-between">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} CoffeeTrade. Todos los derechos reservados.
          </p>
          <p className="text-white/15 text-xs">Pasto, Colombia</p>
        </div>
      </div>
    </footer>
  );
}
