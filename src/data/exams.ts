export type Exam = {
  id: string;
  title: string;
  season: string;
  year: number;
  kind: "Admisión" | "CEPRE" | "Simulacro";
  questions: number;
  duration: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  areas: string[];
  notes: string;
};

export const exams: Exam[] = [
  {
    id: "adm-2025-1",
    title: "Admisión UNI 2025-I",
    season: "Primer proceso",
    year: 2025,
    kind: "Admisión",
    questions: 100,
    duration: "3 h",
    difficulty: 5,
    areas: ["Matemática", "Física", "Química", "Aptitud"],
    notes: "Bloque de geometría exigente y un problema de gases con trampa de unidades.",
  },
  {
    id: "adm-2024-2",
    title: "Admisión UNI 2024-II",
    season: "Segundo proceso",
    year: 2024,
    kind: "Admisión",
    questions: 100,
    duration: "3 h",
    difficulty: 4,
    areas: ["Matemática", "Física", "Química"],
    notes: "Álgebra limpia, física de energía, química de soluciones.",
  },
  {
    id: "adm-2024-1",
    title: "Admisión UNI 2024-I",
    season: "Primer proceso",
    year: 2024,
    kind: "Admisión",
    questions: 100,
    duration: "3 h",
    difficulty: 5,
    areas: ["Matemática", "Física", "Química", "Aptitud"],
    notes: "Trigonometría con identidades poco habituales.",
  },
  {
    id: "cepre-2025-ciclo-1",
    title: "CEPRE-UNI ciclo I 2025",
    season: "Acumulativo",
    year: 2025,
    kind: "CEPRE",
    questions: 80,
    duration: "2 h 30",
    difficulty: 3,
    areas: ["Matemática", "Física", "Química"],
    notes: "Ideal como primer simulacro cronometrado del año.",
  },
  {
    id: "cepre-2024-ordinario",
    title: "CEPRE-UNI ordinario 2024",
    season: "Ordinario",
    year: 2024,
    kind: "CEPRE",
    questions: 80,
    duration: "2 h 30",
    difficulty: 4,
    areas: ["Matemática", "Física", "Química", "Aptitud"],
    notes: "Buen termómetro de ritmo. Varias preguntas de lectura técnica.",
  },
  {
    id: "sim-cachimbo-01",
    title: "Simulacro Cachimbouni 01",
    season: "Casa",
    year: 2025,
    kind: "Simulacro",
    questions: 60,
    duration: "2 h",
    difficulty: 3,
    areas: ["Matemática", "Aptitud"],
    notes: "Entrenamiento de velocidad. Se entrega con rúbrica de errores.",
  },
  {
    id: "sim-cachimbo-02",
    title: "Simulacro Cachimbouni 02",
    season: "Casa",
    year: 2025,
    kind: "Simulacro",
    questions: 80,
    duration: "2 h 40",
    difficulty: 4,
    areas: ["Física", "Química", "Matemática"],
    notes: "Énfasis en DCL y estequiometría.",
  },
  {
    id: "adm-2023-1",
    title: "Admisión UNI 2023-I",
    season: "Primer proceso",
    year: 2023,
    kind: "Admisión",
    questions: 100,
    duration: "3 h",
    difficulty: 4,
    areas: ["Matemática", "Física", "Química"],
    notes: "Clásico. Sirve para construir el cuaderno de errores fundacional.",
  },
];

export const examTips = [
  {
    title: "No empieces por la primera",
    body: "Abre el cuadernillo y caza las 15 preguntas que ya sabes. El puntaje temprano baja el pulso.",
  },
  {
    title: "Marca y sigue",
    body: "Si a los 90 segundos no hay camino, círculo en el margen y página siguiente. El orgullo no suma puntos.",
  },
  {
    title: "Unidades al margen",
    body: "Escribe las unidades antes del número. La mitad de los errores de física son de conversión, no de concepto.",
  },
  {
    title: "El último cuarto",
    body: "Reserva 20 minutos para volver a las marcadas y para revisar signos, g y 10, y el recuadro de respuesta.",
  },
];
