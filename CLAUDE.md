# CoffeeTrade — Academia de Café Especializado

Academia de café especializado ubicada dentro de JuanCafeLAB en Pasto, Nariño.
Página hermana de juancafelab.vercel.app — comparten el mismo stack y el mismo espacio físico.

## Stack

- Next.js 16.2.4 (App Router)
- React 19
- TypeScript 5
- Tailwind CSS v4

## Branding

Diferenciado de JuanCafeLAB (dorado/ámbar) — CoffeeTrade es más académico/profesional:

| Token         | Color     | Uso principal                  |
| ------------- | --------- | ------------------------------ |
| `coffee-800`  | `#371d10` | Botones primarios, logo        |
| `coffee-500`  | `#8c4a28` | Acentos, labels, íconos        |
| `parchment-100` | `#fdf6e8` | Fondo Hero y secciones alternas |
| `sage-*`      | verdes oliva | Acento complementario        |

Tipografía: Geist (igual que JuanCafeLAB, cargado desde Google Fonts).

**Logo**: placeholder SVG inline por ahora.
Reemplazar con `<Image src="/images/logoCoffeeTrade.png" ... />` cuando esté el PNG.
Lugares a actualizar: `Navbar.tsx`, `Hero.tsx` (LogoPlaceholder), `Footer.tsx` (LogoMark).

## Contacto

- WhatsApp: `573144720451` (definido en `src/data/cursos.ts` como `WHATSAPP_NUMBER`)
- Instagram: https://www.instagram.com/coffeetraden/

## Vinculación con JuanCafeLAB

Los cursos se dictan en el local de JuanCafeLAB.
Mencionado en: `SobreNosotros.tsx`, `Footer.tsx`, `Contacto.tsx`, `cursos/page.tsx`.
URL: https://juancafelab.vercel.app

## Estructura de archivos

```
src/
├── app/
│   ├── layout.tsx          # Layout global: Navbar + botón WA flotante
│   ├── page.tsx            # Home: todas las secciones en orden
│   ├── globals.css         # Paleta CoffeeTrade + animaciones reveal/reveal-fade
│   └── cursos/page.tsx     # Página dedicada /cursos con header propio
├── components/
│   ├── ui/
│   │   ├── AnimateIn.tsx   # Wrapper scroll-animation (reveal / reveal-fade + delays)
│   │   ├── Navbar.tsx      # Navbar fija, logo placeholder, menú hamburguesa
│   │   └── WhatsAppButton.tsx  # Botón WA reutilizable; exporta WHATSAPP_NUMBER
│   └── sections/
│       ├── Hero.tsx           # Hero con logo placeholder, slogan, CTAs
│       ├── Cursos.tsx         # Grid 3 cursos, botón WA personalizado por curso
│       ├── SobreNosotros.tsx  # 2 cols: texto + valores + card JuanCafeLAB
│       ├── Certificaciones.tsx # Diplomas placeholder + 3 value props
│       ├── Galeria.tsx        # Grid 6 placeholders de fotos
│       ├── Contacto.tsx       # WA + Instagram + ubicación
│       └── Footer.tsx         # Logo, nav, contacto, link JuanCafeLAB
├── data/
│   └── cursos.ts           # cursos[] + WHATSAPP_NUMBER + type Curso
└── hooks/
    └── useInView.ts        # IntersectionObserver — una vez visible, desconecta
```

## Animaciones

Igual que JuanCafeLAB:
- `.reveal` — fade + slide-up (0.65s)
- `.reveal-fade` — solo fade (0.7s)
- `.delay-1` a `.delay-6` — stagger 80ms por nivel
- `<AnimateIn delay={n} fade>` — wrapper que aplica `inView ? "animate" : ""`

## Cursos disponibles

| ID                | Nombre                  | Duración | Nivel               |
| ----------------- | ----------------------- | -------- | ------------------- |
| `barismo`         | Barismo                 | 20 horas | Básico a Intermedio |
| `cata`            | Cata de Café            | 16 horas | Básico a Avanzado   |
| `cadena-de-valor` | Cadena de Valor del Café | 24 horas | Todos los niveles   |

## Pendiente

- [ ] Logo PNG real → colocar en `/public/images/logoCoffeeTrade.png` y reemplazar placeholders
- [ ] Fotos reales del espacio → reemplazar placeholders en `Galeria.tsx` y `Certificaciones.tsx`
- [ ] Dominio y deploy (Vercel)
- [ ] Fotos de diplomas reales para la sección Certificaciones
