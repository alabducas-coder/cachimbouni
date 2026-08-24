export type Story = {
  name: string;
  entered: string;
  faculty: string;
  quote: string;
  detail: string;
};

export const stories: Story[] = [
  {
    name: "Camila Ríos",
    entered: "UNI 2024-II",
    faculty: "Ingeniería Civil",
    quote: "Dejé de coleccionar PDFs y empecé a coleccionar errores.",
    detail:
      "Tres ciclos. El cambio fue un cuaderno feo con 214 problemas mal resueltos y la regla de no avanzar de tema con más de cinco errores abiertos.",
  },
  {
    name: "Diego Quispe",
    entered: "UNI 2025-I",
    faculty: "Ingeniería Eléctrica",
    quote: "La física se me ordenó el día que dibujé antes de escribir números.",
    detail:
      "Venía de un colegio sin laboratorio. Las fichas de cuerpo libre de Cachimbouni fueron su primer taller.",
  },
  {
    name: "Andrea Salazar",
    entered: "UNI 2023-I",
    faculty: "Arquitectura",
    quote: "Aptitud no era talento. Era ritmo.",
    detail:
      "Entrenó pasajes de 8 minutos durante cuatro meses. Ingresó con el puntaje más alto de su salón en verbal.",
  },
  {
    name: "Luis Palomino",
    entered: "CEPRE 2024",
    faculty: "Ingeniería de Sistemas",
    quote: "Estudiar 12 horas no sirve si 8 son de culpa.",
    detail:
      "Bajó a 5 horas limpias, durmió, y su simulacro subió 18 puntos en seis semanas.",
  },
];

export const circles = [
  {
    title: "Sala de matemática",
    when: "Martes y jueves · 20:00",
    where: "Virtual",
    seats: "32 plazas",
    note: "Resolución en voz alta. Un problema, tres caminos.",
  },
  {
    title: "Taller de DCL",
    when: "Sábados · 10:00",
    where: "Lima / híbrido",
    seats: "18 plazas",
    note: "Pizarra, tiza y poleas de verdad.",
  },
  {
    title: "Lectura de ingenieros",
    when: "Miércoles · 19:30",
    where: "Virtual",
    seats: "24 plazas",
    note: "Un pasaje, debate de 25 minutos, cierre con claves.",
  },
  {
    title: "Simulacro de domingo",
    when: "Domingo · 08:00",
    where: "Casa / campus",
    seats: "Ilimitado",
    note: "Mismo reloj, misma tensión, corrección colectiva.",
  },
];
