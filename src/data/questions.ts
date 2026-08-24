export type Choice = {
  id: string;
  text: string;
};

export type Question = {
  id: string;
  examId: string;
  area: string;
  prompt: string;
  choices: Choice[];
  answer: string;
  explain: string;
};

export const questions: Question[] = [
  {
    id: "q1",
    examId: "sim-cachimbo-01",
    area: "Aritmética",
    prompt:
      "Tres obreros hacen una obra en 12 días. Si se retira uno, ¿en cuántos días la terminan los otros dos, suponiendo el mismo ritmo?",
    choices: [
      { id: "a", text: "16 días" },
      { id: "b", text: "18 días" },
      { id: "c", text: "20 días" },
      { id: "d", text: "24 días" },
    ],
    answer: "b",
    explain:
      "La obra es 3·12 = 36 obrero-días. Quedan 2 obreros: 36/2 = 18 días.",
  },
  {
    id: "q2",
    examId: "sim-cachimbo-01",
    area: "Álgebra",
    prompt: "Si x + 1/x = 3, el valor de x² + 1/x² es:",
    choices: [
      { id: "a", text: "7" },
      { id: "b", text: "8" },
      { id: "c", text: "9" },
      { id: "d", text: "11" },
    ],
    answer: "a",
    explain: "(x + 1/x)² = x² + 2 + 1/x² = 9 ⇒ x² + 1/x² = 7.",
  },
  {
    id: "q3",
    examId: "sim-cachimbo-01",
    area: "Geometría",
    prompt:
      "En un triángulo rectángulo de catetos 6 y 8, la altura relativa a la hipotenusa mide:",
    choices: [
      { id: "a", text: "3.6" },
      { id: "b", text: "4.8" },
      { id: "c", text: "5" },
      { id: "d", text: "4.2" },
    ],
    answer: "b",
    explain: "Hipotenusa 10. Área = 24 = (10·h)/2 ⇒ h = 4.8.",
  },
  {
    id: "q4",
    examId: "sim-cachimbo-01",
    area: "Aptitud",
    prompt: "Halle el término que sigue: 2, 6, 12, 20, 30, …",
    choices: [
      { id: "a", text: "40" },
      { id: "b", text: "42" },
      { id: "c", text: "44" },
      { id: "d", text: "38" },
    ],
    answer: "b",
    explain: "Diferencias +4, +6, +8, +10, luego +12 → 42. También n(n+1).",
  },
  {
    id: "q5",
    examId: "sim-cachimbo-02",
    area: "Física",
    prompt:
      "Un cuerpo de 2 kg baja 5 m por un plano de 30° con μ = 0. Un estudiante usa g = 10. La energía cinética al pie es:",
    choices: [
      { id: "a", text: "25 J" },
      { id: "b", text: "50 J" },
      { id: "c", text: "100 J" },
      { id: "d", text: "10√3 J" },
    ],
    answer: "b",
    explain:
      "Sin roce se conserva: ΔK = mgh. La altura es 5·sen30° = 2.5 m. K = 2·10·2.5 = 50 J.",
  },
  {
    id: "q6",
    examId: "sim-cachimbo-02",
    area: "Química",
    prompt: "¿Cuántos moles hay en 36 g de agua? (H = 1, O = 16)",
    choices: [
      { id: "a", text: "1 mol" },
      { id: "b", text: "2 moles" },
      { id: "c", text: "0.5 mol" },
      { id: "d", text: "18 moles" },
    ],
    answer: "b",
    explain: "M(H2O) = 18 g/mol. n = 36/18 = 2 moles.",
  },
  {
    id: "q7",
    examId: "sim-cachimbo-02",
    area: "Física",
    prompt:
      "Un móvil parte del reposo con 2 m/s². ¿Qué distancia recorre en 4 s?",
    choices: [
      { id: "a", text: "8 m" },
      { id: "b", text: "16 m" },
      { id: "c", text: "32 m" },
      { id: "d", text: "4 m" },
    ],
    answer: "b",
    explain: "x = (1/2)at² = 0.5·2·16 = 16 m.",
  },
  {
    id: "q8",
    examId: "adm-2024-1",
    area: "Trigonometría",
    prompt: "Si sen θ = 3/5 y θ es agudo, cos θ vale:",
    choices: [
      { id: "a", text: "4/5" },
      { id: "b", text: "3/4" },
      { id: "c", text: "5/4" },
      { id: "d", text: "5/3" },
    ],
    answer: "a",
    explain: "Triángulo 3-4-5. Cos = adyacente/hipotenusa = 4/5.",
  },
];

export const questionsByExam = (examId: string) =>
  questions.filter((question) => question.examId === examId);
