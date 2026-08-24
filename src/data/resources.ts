export type Resource = {
  slug: string;
  title: string;
  kind: "Guía" | "Ficha" | "Video-guion" | "Banco" | "Plantilla";
  subject: string;
  href: string;
  image: string;
  summary: string;
  items: string[];
};

export const resources: Resource[] = [
  {
    slug: "banco-aritmetica",
    title: "Banco de aritmética",
    kind: "Banco",
    subject: "Matemática",
    href: "/teoria/razones-y-proporciones",
    image: "/images/books-still.jpg",
    summary: "240 problemas clasificados por patrón, no por capítulo de libro.",
    items: ["Razones", "Porcentajes", "Móviles", "Mezclas"],
  },
  {
    slug: "fichas-dcl",
    title: "Fichas de cuerpo libre",
    kind: "Ficha",
    subject: "Física",
    href: "/teoria/cuerpo-libre",
    image: "/images/laboratory.jpg",
    summary: "18 situaciones dibujadas: plano, polea, ascensor, líquido, rampa con roce.",
    items: ["Planos", "Poleas", "Rozamiento", "Estática"],
  },
  {
    slug: "mapa-del-mol",
    title: "Mapa del mol",
    kind: "Guía",
    subject: "Química",
    href: "/teoria/el-mol",
    image: "/images/workshop.jpg",
    summary: "Una sola hoja que conecta gramos, partículas, gases y soluciones.",
    items: ["NA", "Masa molar", "CN", "Limitante"],
  },
  {
    slug: "pasajes-tecnicos",
    title: "Pasajes técnicos",
    kind: "Banco",
    subject: "Aptitud",
    href: "/teoria/lectura-bajo-reloj",
    image: "/images/lecture.jpg",
    summary: "Lecturas de ingeniería, historia de la ciencia y argumentación.",
    items: ["Tesis", "Tono", "Implícitos", "Descartes"],
  },
  {
    slug: "plantilla-errores",
    title: "Cuaderno de errores",
    kind: "Plantilla",
    subject: "Método",
    href: "/plan",
    image: "/images/blueprint.jpg",
    summary: "La herramienta que más ingresantes declaran haber usado de verdad.",
    items: ["Enunciado", "Error", "Causa", "Reintento"],
  },
  {
    slug: "semana-tipo",
    title: "Semana tipo UNI",
    kind: "Guía",
    subject: "Método",
    href: "/plan",
    image: "/images/students.jpg",
    summary: "Distribución de horas para 6, 9 y 12 meses de preparación.",
    items: ["Bloques", "Descanso", "Simulacro", "Repaso"],
  },
  {
    slug: "identidades-flash",
    title: "Identidades flash",
    kind: "Ficha",
    subject: "Matemática",
    href: "/cursos/matematica",
    image: "/images/blueprint.jpg",
    summary: "Las 32 identidades que valen la pena memorizar. El resto se deduce.",
    items: ["Pitágoras", "Adición", "Doble ángulo", "Reducción"],
  },
  {
    slug: "guion-energia",
    title: "Guion de energía",
    kind: "Video-guion",
    subject: "Física",
    href: "/cursos/fisica",
    image: "/images/lima-dusk.jpg",
    summary: "Texto para estudiar en voz alta: trabajo, potencia, conservación y no conservación.",
    items: ["W = Fd", "Teorema", "Conservación", "Rozamiento"],
  },
];

export const resourceKinds = ["Guía", "Ficha", "Video-guion", "Banco", "Plantilla"] as const;
