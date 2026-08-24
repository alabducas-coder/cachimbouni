export type Book = {
  slug: string;
  title: string;
  author: string;
  area: "Matemática" | "Física" | "Química" | "Aptitud" | "Método";
  year: string;
  pages: number;
  level: "Base" | "Intermedio" | "Admisión" | "Olímpico";
  cover: string;
  blurb: string;
  why: string;
  chapters: string[];
  related: string[];
};

export const books: Book[] = [
  {
    slug: "aritmetica-para-uni",
    title: "Aritmética para la UNI",
    author: "Taller Cachimbouni",
    area: "Matemática",
    year: "2024",
    pages: 418,
    level: "Admisión",
    cover: "/images/books-still.jpg",
    blurb:
      "Razones, tanto por ciento, mezclas, relojes y móviles con el estilo de pregunta que realmente aparece en Rímac.",
    why: "Cada capítulo cierra con un bloque de 20 problemas tipo admisión y una hoja de errores frecuentes.",
    chapters: [
      "Lógica de cantidades",
      "Divisibilidad y números primos",
      "MCD, MCM y aplicaciones",
      "Razones y proporciones",
      "Tanto por ciento comercial",
      "Regla de tres y cadenas",
      "Mezclas y aleaciones",
      "Móviles en la recta y el plano",
    ],
    related: ["algebra-del-ingreso", "razonamiento-corto"],
  },
  {
    slug: "algebra-del-ingreso",
    title: "Álgebra del ingreso",
    author: "Cátedra Cachimbouni",
    area: "Matemática",
    year: "2023",
    pages: 502,
    level: "Admisión",
    cover: "/images/blueprint.jpg",
    blurb:
      "De productos notables a funciones. El puente entre el colegio y el lenguaje formal que exige la UNI.",
    why: "Incluye demostraciones cortas, no solo recetas, para que el postulante no se quiebre cuando cambia el disfraz del problema.",
    chapters: [
      "Lenguaje algebraico",
      "Productos notables y cocientes",
      "Factorización profunda",
      "Fracciones y racionalización",
      "Ecuaciones de 1° y 2°",
      "Sistemas y determinantes",
      "Inecuaciones y valor absoluto",
      "Funciones y gráficas",
    ],
    related: ["aritmetica-para-uni", "geometria-con-regla"],
  },
  {
    slug: "geometria-con-regla",
    title: "Geometría con regla y criterio",
    author: "Mesa de Dibujo UNI",
    area: "Matemática",
    year: "2022",
    pages: 376,
    level: "Intermedio",
    cover: "/images/lecture.jpg",
    blurb:
      "Figuras que se piensan antes de calcularse. Ángulos, semejanza, circunferencia y sólidos con demostración visual.",
    why: "La geometría de admisión se gana en el croquis. Este libro enseña a dibujar como se piensa.",
    chapters: [
      "Segmentos y ángulos",
      "Triángulos notables",
      "Congruencia y semejanza",
      "Circunferencia y tangencia",
      "Polígonos y áreas",
      "Geometría del espacio",
      "Lugares geométricos",
      "Problemas de admisión comentados",
    ],
    related: ["trigonometria-en-el-circulo", "algebra-del-ingreso"],
  },
  {
    slug: "trigonometria-en-el-circulo",
    title: "Trigonometría en el círculo",
    author: "Laboratorio de Ángulos",
    area: "Matemática",
    year: "2024",
    pages: 298,
    level: "Admisión",
    cover: "/images/campus-expand.jpg",
    blurb:
      "Identidades, ecuaciones y resolución de triángulos sin el terror al signo y al cuadrante.",
    why: "Tablas de reducción, círculo trigonométrico animado en la mente y 80 problemas de examen.",
    chapters: [
      "Sistemas de medición",
      "Razones en el triángulo",
      "Círculo trigonométrico",
      "Identidades fundamentales",
      "Fórmulas de adición",
      "Ecuaciones trigonométricas",
      "Resolución de triángulos",
      "Aplicaciones físicas",
    ],
    related: ["geometria-con-regla", "mecanica-del-postulante"],
  },
  {
    slug: "mecanica-del-postulante",
    title: "Mecánica del postulante",
    author: "Grupo Vector",
    area: "Física",
    year: "2023",
    pages: 444,
    level: "Admisión",
    cover: "/images/laboratory.jpg",
    blurb:
      "Cinemática, Newton, energía e impulso con el dibujo de cuerpo libre como acto sagrado.",
    why: "Cada problema se resuelve dos veces: una por leyes y otra por energía, para elegir el camino corto.",
    chapters: [
      "Vectores en el plano",
      "Cinemática de la partícula",
      "Movimiento parabólico y circular",
      "Leyes de Newton",
      "Rozamiento y planos",
      "Trabajo y energía",
      "Impulso y choques",
      "Estática del rígido",
    ],
    related: ["ondas-y-campos", "quimica-en-moles"],
  },
  {
    slug: "ondas-y-campos",
    title: "Ondas, calor y campos",
    author: "Taller de Física UNI",
    area: "Física",
    year: "2024",
    pages: 356,
    level: "Intermedio",
    cover: "/images/workshop.jpg",
    blurb:
      "La segunda mitad del temario: fluidos, termodinámica, oscilaciones, ondas y electrostática mínima vital.",
    why: "Pensado para quien ya sobrevivió mecánica y necesita densidad, no relleno.",
    chapters: [
      "Hidrostática",
      "Calorimetría",
      "Gases y 1ª ley",
      "MCU y resortes",
      "Ondas mecánicas",
      "Sonido y cuerdas",
      "Carga y campo",
      "Circuitos de corriente continua",
    ],
    related: ["mecanica-del-postulante", "quimica-en-moles"],
  },
  {
    slug: "quimica-en-moles",
    title: "Química en moles",
    author: "Mesa Estequiométrica",
    area: "Química",
    year: "2023",
    pages: 332,
    level: "Admisión",
    cover: "/images/laboratory.jpg",
    blurb:
      "Del átomo a las soluciones. Nomenclatura, reacciones, gases y equilibrio con problemas de examen.",
    why: "Tablas, flujos de conversión y un método de 4 pasos para no perderse en el mol.",
    chapters: [
      "Materia y medición",
      "Estructura atómica",
      "Tabla periódica viva",
      "Enlace y Lewis",
      "Nomenclatura",
      "Estequiometría",
      "Gases",
      "Soluciones y pH",
    ],
    related: ["ondas-y-campos", "aritmetica-para-uni"],
  },
  {
    slug: "razonamiento-corto",
    title: "Razonamiento corto",
    author: "Sala de Aptitud",
    area: "Aptitud",
    year: "2025",
    pages: 284,
    level: "Admisión",
    cover: "/images/students.jpg",
    blurb:
      "Razonamiento matemático y verbal con cronómetro. El libro para ganar minutos, no solo puntos.",
    why: "Técnicas de descarte, atajos lícitos y pasajes de lectura con el tono de CEPRE-UNI.",
    chapters: [
      "Operadores",
      "Sucesiones",
      "Planteo rápido",
      "Edades y móviles",
      "Analogías verbales",
      "Oraciones incompletas",
      "Comprensión de lectura",
      "Simulacros de 40 minutos",
    ],
    related: ["metodo-cachimbo", "aritmetica-para-uni"],
  },
  {
    slug: "metodo-cachimbo",
    title: "Método cachimbo",
    author: "Cachimbouni",
    area: "Método",
    year: "2025",
    pages: 168,
    level: "Base",
    cover: "/images/lima-dusk.jpg",
    blurb:
      "Cómo organizar 6, 9 o 12 meses de preparación sin quemarse. Ritmo, error, sueño y simulacro.",
    why: "El material no sirve si el calendario es un incendio. Este es el manual de supervivencia académica.",
    chapters: [
      "Diagnóstico honesto",
      "Semana tipo",
      "El cuaderno de errores",
      "Simulacros que enseñan",
      "Descanso como técnica",
      "Semana previa al examen",
      "El día de la prueba",
      "Si no ingresas esta vez",
    ],
    related: ["razonamiento-corto", "algebra-del-ingreso"],
  },
];

export const getBook = (slug: string) => books.find((book) => book.slug === slug);

export const bookAreas = ["Matemática", "Física", "Química", "Aptitud", "Método"] as const;
