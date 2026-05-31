export const WHATSAPP_NUMBER = "573144720451";

export type Curso = {
  id: string;
  nombre: string;
  slogan: string;
  descripcion: string;
  duracion: string;
  nivel: string;
  temas: string[];
  whatsappMessage: string;
};

export const cursos: Curso[] = [
  {
    id: "barismo",
    nombre: "Barismo",
    slogan: "El arte del espresso perfecto",
    descripcion:
      "Aprende los fundamentos y tecnicas avanzadas de la preparacion de cafe. Extraccion, manejo de equipo profesional, tecnicas de leche y latte art.",
    duracion: "20 horas",
    nivel: "Basico a Intermedio",
    temas: [
      "Fundamentos del espresso",
      "Calibracion y molienda",
      "Tecnicas de leche al vapor",
      "Latte art basico",
      "Mantenimiento de equipo",
    ],
    whatsappMessage:
      "Hola, me interesa el curso de Barismo en CoffeeTrade. Me pueden dar mas informacion sobre fechas y costo?",
  },
  {
    id: "cata",
    nombre: "Cata de Cafe",
    slogan: "Desarrolla tu paladar con metodologia internacional",
    descripcion:
      "Entrenamiento sensorial con protocolo SCA. Aprende a identificar perfiles de sabor, defectos y a clasificar cafes especiales con rigor tecnico.",
    duracion: "16 horas",
    nivel: "Basico a Avanzado",
    temas: [
      "Protocolo de cupping SCA",
      "Analisis sensorial",
      "Identificacion de defectos",
      "Descriptores de sabor",
      "Clasificacion de cafe especial",
    ],
    whatsappMessage:
      "Hola, me interesa el curso de Cata de Cafe en CoffeeTrade. Me pueden dar mas informacion sobre fechas y costo?",
  },
  {
    id: "cadena-de-valor",
    nombre: "Cadena de Valor del Cafe",
    slogan: "De la semilla a la taza",
    descripcion:
      "Comprende el recorrido completo del cafe: cultivo, variedades, beneficio humedo y seco, tostion, comercializacion y exportacion.",
    duracion: "24 horas",
    nivel: "Todos los niveles",
    temas: [
      "Cultivo y variedades de cafe",
      "Beneficio humedo y seco",
      "Proceso de tostion",
      "Control de calidad",
      "Mercado y exportacion",
    ],
    whatsappMessage:
      "Hola, me interesa el curso de Cadena de Valor del Cafe en CoffeeTrade. Me pueden dar mas informacion sobre fechas y costo?",
  },
];
