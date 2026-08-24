export type PlanPhase = {
  id: string;
  name: string;
  weeks: string;
  intent: string;
  hours: string;
  focus: string[];
  checkpoint: string;
};

export const planPhases: PlanPhase[] = [
  {
    id: "diagnostico",
    name: "Diagnóstico",
    weeks: "Semanas 1–2",
    intent: "Medir sin vanidad. Saber qué duele de verdad.",
    hours: "20 h / sem",
    focus: [
      "Simulacro diagnóstico de 80 preguntas",
      "Mapa de huecos por eje",
      "Elección del horizonte: 6, 9 o 12 meses",
      "Armado del cuaderno de errores",
    ],
    checkpoint: "Una tabla honesta de 4 niveles por tema: no sé / reconozco / resuelvo / enseño.",
  },
  {
    id: "cimientos",
    name: "Cimientos",
    weeks: "Semanas 3–12",
    intent: "Construir el idioma. Sin este piso, el resto es teatro.",
    hours: "24 h / sem",
    focus: [
      "Aritmética y álgebra todos los días",
      "Geometría tres tardes",
      "Física: vectores y cinemática",
      "Química: estructura y nomenclatura",
    ],
    checkpoint: "Resolver 8 de 10 problemas base sin mirar la solución.",
  },
  {
    id: "oficio",
    name: "Oficio",
    weeks: "Semanas 13–24",
    intent: "Convertir teoría en reflejo. Aparece el cronómetro.",
    hours: "28 h / sem",
    focus: [
      "Trigonometría y funciones",
      "Newton, energía, impulso",
      "Estequiometría y gases",
      "Un simulacro cada 14 días",
    ],
    checkpoint: "El cuaderno de errores tiene menos de 30 ítems abiertos.",
  },
  {
    id: "filo",
    name: "Filo",
    weeks: "Semanas 25–34",
    intent: "Examen viejo, examen viejo, examen viejo.",
    hours: "30 h / sem",
    focus: [
      "Admisiones de los últimos 8 años",
      "Temas de alto rendimiento: geometría, DCL, mol",
      "Aptitud con reloj",
      "Simulacro semanal",
    ],
    checkpoint: "Puntaje estable en el percentil que pide tu facultad.",
  },
  {
    id: "silencio",
    name: "Silencio",
    weeks: "Últimas 2 semanas",
    intent: "Bajar el volumen. Afilar, no aprender un temario nuevo.",
    hours: "18 h / sem",
    focus: [
      "Solo errores propios",
      "Fichas de fórmulas vivas",
      "Sueño de 7 horas",
      "Simulacro corto, nunca el domingo previo",
    ],
    checkpoint: "Llegar al campus con el pulso de quien ya rindió diez veces.",
  },
];

export const weekTemplate = [
  { day: "Lunes", blocks: ["Álgebra 2h", "Física 2h", "Errores 45m"] },
  { day: "Martes", blocks: ["Aritmética 2h", "Química 1.5h", "Aptitud 45m"] },
  { day: "Miércoles", blocks: ["Geometría 2h", "Física 2h", "Lectura 40m"] },
  { day: "Jueves", blocks: ["Trigonometría 2h", "Química 1.5h", "Errores 45m"] },
  { day: "Viernes", blocks: ["Mix admisión 3h", "Repaso fichas 1h"] },
  { day: "Sábado", blocks: ["Simulacro o banco 3h", "Corrección 2h"] },
  { day: "Domingo", blocks: ["Caminar", "Releer errores", "Dormir"] },
];
