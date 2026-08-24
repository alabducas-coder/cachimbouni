export type Subject = {
  slug: string;
  name: string;
  short: string;
  accent: string;
  image: string;
  weight: string;
  hours: string;
  summary: string;
  pillars: string[];
  topics: string[];
};

export const subjects: Subject[] = [
  {
    slug: "matematica",
    name: "Matemática",
    short: "El idioma de la UNI",
    accent: "#567cc6",
    image: "/images/blueprint.jpg",
    weight: "40–50%",
    hours: "18 h / sem",
    summary:
      "Aritmética, álgebra, geometría y trigonometría con el rigor que pide el examen de admisión. No memorizar fórmulas: entender por qué existen.",
    pillars: ["Aritmética", "Álgebra", "Geometría", "Trigonometría"],
    topics: [
      "Razones, proporciones y tanto por ciento",
      "Conjuntos y lógica proposicional",
      "Ecuaciones e inecuaciones",
      "Productos notables y factorización",
      "Funciones, dominio y rango",
      "Progresiones y sumatorias",
      "Geometría plana y del espacio",
      "Circunferencia y lugares geométricos",
      "Identidades y ecuaciones trigonométricas",
      "Resolución de triángulos",
    ],
  },
  {
    slug: "fisica",
    name: "Física",
    short: "La materia en movimiento",
    accent: "#86a2da",
    image: "/images/laboratory.jpg",
    weight: "20–25%",
    hours: "10 h / sem",
    summary:
      "De la cinemática a la electrostática. El postulante UNI no describe fenómenos: los modela, los grafica y los calcula sin miedo al signo.",
    pillars: ["Mecánica", "Ondas", "Termo", "Electromagnetismo"],
    topics: [
      "Vectores y estática",
      "MRU, MRUV y movimiento parabólico",
      "Leyes de Newton y rozamiento",
      "Trabajo, potencia y energía",
      "Impulso, cantidad de movimiento",
      "Dinámica circular y gravitación",
      "Hidrostática y fluidos",
      "Calorimetría y gases",
      "Oscilaciones y ondas",
      "Electroestática y circuitos",
    ],
  },
  {
    slug: "quimica",
    name: "Química",
    short: "El laboratorio mental",
    accent: "#c9a227",
    image: "/images/workshop.jpg",
    weight: "15–20%",
    hours: "8 h / sem",
    summary:
      "Tabla periódica, estequiometría, gases, soluciones y equilibrio. Química de admisión no es receta: es conteo de átomos con criterio.",
    pillars: ["Estructura", "Estequiometría", "Soluciones", "Equilibrio"],
    topics: [
      "Materia, energía y cambios",
      "Estructura atómica y periodicidad",
      "Enlace químico y geometría molecular",
      "Nomenclatura inorgánica",
      "Reacciones y balanceo",
      "Mol, composición porcentual",
      "Gases ideales y leyes empíricas",
      "Soluciones y concentración",
      "Cinética y equilibrio",
      "Ácido-base y redox",
    ],
  },
  {
    slug: "aptitud",
    name: "Aptitud académica",
    short: "Velocidad con criterio",
    accent: "#e8c96a",
    image: "/images/lecture.jpg",
    weight: "10–15%",
    hours: "6 h / sem",
    summary:
      "Razonamiento matemático y verbal. Aquí no gana quien sabe más: gana quien elige el camino más corto sin traicionar la lógica.",
    pillars: ["RM", "RV", "Grafos", "Lectura"],
    topics: [
      "Operadores y criptogramas",
      "Sucesiones y analogías numéricas",
      "Planteo de ecuaciones",
      "Edades, móviles y trabajo",
      "Análisis combinatorio básico",
      "Sinónimos, antónimos y analogías",
      "Oraciones incompletas",
      "Comprensión de lectura",
      "Conectores y plan de redacción",
      "Eliminación de oraciones",
    ],
  },
];

export const getSubject = (slug: string) => subjects.find((item) => item.slug === slug);
