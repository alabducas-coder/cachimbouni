export type TheoryTopic = {
  slug: string;
  title: string;
  subject: string;
  minutes: number;
  level: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
  formulas: string[];
};

export const theoryTopics: TheoryTopic[] = [
  {
    slug: "razones-y-proporciones",
    title: "Razones y proporciones",
    subject: "Matemática",
    minutes: 18,
    level: "Base",
    excerpt:
      "Una razón no es una división disfrazada: es una comparación. La proporción es la igualdad de dos razones y el puente hacia casi toda la aritmética de admisión.",
    sections: [
      {
        heading: "La idea",
        body: "Si a y b son magnitudes del mismo tipo, la razón a:b indica cuántas veces cabe b en a. No se opera la razón hasta no saber si el problema pide una comparación, una parte o un total.",
      },
      {
        heading: "Propiedad fundamental",
        body: "En a/b = c/d se cumple a·d = b·c. Esa igualdad es el motor de la regla de tres, de las mezclas y de los problemas de escalas. Antes de cruzar, pregunta si las magnitudes son directamente o inversamente proporcionales.",
      },
      {
        heading: "Errores de examen",
        body: "El más común: tratar una razón de edades como si el tiempo no avanzara. El segundo: confundir 'se divide en 2:3:5' con 'se aumenta en 2:3:5'. Dibuja el total de partes antes de asignar valores.",
      },
    ],
    formulas: ["a/b = c/d  ⇒  ad = bc", "a:b:c = ka : kb : kc", "Si a ∝ 1/b entonces a1·b1 = a2·b2"],
  },
  {
    slug: "productos-notables",
    title: "Productos notables que sí se usan",
    subject: "Matemática",
    minutes: 16,
    level: "Base",
    excerpt:
      "No son adornos de cuaderno. En admisión, un producto notable bien visto ahorra media página de distribución.",
    sections: [
      {
        heading: "Los tres que no se negocian",
        body: "(a+b)², (a-b)² y (a+b)(a-b) aparecen disfrazados de expresiones con raíces, de áreas y de identidades trigonométricas. Si no los ves en 4 segundos, el problema se vuelve algebra sucia.",
      },
      {
        heading: "Cubos y más",
        body: "(a+b)³ y a³±b³ sirven para factorizar cuando el grado sube. La UNI no premia la expansión: premia reconocer la forma.",
      },
      {
        heading: "Método",
        body: "Antes de expandir, nombra. Si ves 4x² + 12x + 9, di en voz alta 'cuadrado de binomio'. El habla interna es parte de la técnica.",
      },
    ],
    formulas: [
      "(a ± b)² = a² ± 2ab + b²",
      "a² − b² = (a − b)(a + b)",
      "a³ ± b³ = (a ± b)(a² ∓ ab + b²)",
    ],
  },
  {
    slug: "cuerpo-libre",
    title: "El diagrama de cuerpo libre",
    subject: "Física",
    minutes: 20,
    level: "Intermedio",
    excerpt:
      "Si el dibujo está mal, Newton no puede salvarte. El DCL es el acto más importante de la mecánica de admisión.",
    sections: [
      {
        heading: "Aislar",
        body: "Elige un cuerpo. Borra el resto del universo y reemplázalo por fuerzas. Peso, normal, roce, tensión, empuje. Nada más entra si no toca o si no es campo.",
      },
      {
        heading: "Ejes",
        body: "No siempre x es horizontal. En un plano inclinado, un eje paralelo al plano convierte el peso en mg senθ y mg cosθ y te ahorra un sistema sucio.",
      },
      {
        heading: "Signos",
        body: "Define positivo hacia la aceleración probable. Si te equivocas de sentido, el álgebra te devolverá un signo negativo: eso no es un error, es información.",
      },
    ],
    formulas: ["ΣF = ma", "fr ≤ μN", "P = mg, dirección al centro de la Tierra"],
  },
  {
    slug: "el-mol",
    title: "El mol sin misterio",
    subject: "Química",
    minutes: 14,
    level: "Base",
    excerpt:
      "El mol es una docena grande. 6,022×10²³ entidades. Toda la estequiometría es contar con esa cuchara.",
    sections: [
      {
        heading: "Qué se cuenta",
        body: "Átomos, moléculas, iones, electrones. El mol no es una masa: la masa molar es el puente entre la balanza y el conteo.",
      },
      {
        heading: "El mapa",
        body: "gramos ⇄ moles ⇄ partículas ⇄ volumen (si es gas en CN). Nunca saltes un puente. Si el problema da litros de solución, pasa por molaridad, no por densidad inventada.",
      },
      {
        heading: "En el examen",
        body: "Subrayar la sustancia de interés. El reactivo limitante no es el de menor masa: es el que se acaba primero en moles según la proporción de la ecuación.",
      },
    ],
    formulas: ["n = m / M", "N = n · NA", "n = V / 22.4 L  (gas, CN)"],
  },
  {
    slug: "lectura-bajo-reloj",
    title: "Lectura bajo reloj",
    subject: "Aptitud",
    minutes: 12,
    level: "Admisión",
    excerpt:
      "En razonamiento verbal no se debate con el autor. Se localiza la tesis, el tono y lo que el texto no dice.",
    sections: [
      {
        heading: "Primera pasada",
        body: "Lee el texto completo sin subrayar todo. Marca solo giros: sin embargo, por tanto, en cambio. Ahí vive la tesis.",
      },
      {
        heading: "Las trampas",
        body: "La opción extrema, la que mezcla un dato cierto con una conclusión ajena, y la que dice lo que tú piensas pero el texto no afirma.",
      },
      {
        heading: "Tiempo",
        body: "Si un pasaje te come más de 6 minutos, marca y sigue. El examen premia el portafolio de aciertos, no el orgullo de un solo texto.",
      },
    ],
    formulas: [
      "tesis ≠ ejemplo",
      "lo implícito se sostiene con el texto, no con el mundo",
      "descarta primero, elige después",
    ],
  },
  {
    slug: "funciones-elemento",
    title: "Funciones: el objeto central",
    subject: "Matemática",
    minutes: 22,
    level: "Intermedio",
    excerpt:
      "Una función es una máquina honesta: a cada entrada le corresponde una sola salida. Dominio, rango y gráfica son tres caras del mismo contrato.",
    sections: [
      {
        heading: "Dominio",
        body: "Quita lo que rompe el contrato: denominador cero, raíz par de negativo, logaritmo de no positivo. El resto es territorio permitido.",
      },
      {
        heading: "Lectura gráfica",
        body: "Cortes con los ejes, intervalos de crecimiento, máximos y simetrías. En admisión, una gráfica bien leída vale más que una derivada que aún no toca el temario.",
      },
      {
        heading: "Composición",
        body: "(f ∘ g)(x) = f(g(x)). Evalúa de adentro hacia afuera. Si te piden inversa, comprueba f(f⁻¹(x)) = x, no solo despejes apresurados.",
      },
    ],
    formulas: ["f: A → B, x ↦ f(x)", "Dom(f/g) = Dom f ∩ Dom g − {g=0}", "(f ∘ g)(x) = f(g(x))"],
  },
  {
    slug: "energia-mecanica",
    title: "Energía mecánica, con y sin roce",
    subject: "Física",
    minutes: 18,
    level: "Intermedio",
    excerpt:
      "El teorema de la energía cinética no es un atajo perezoso: es la integral de Newton. Saber cuándo se conserva es medio examen.",
    sections: [
      {
        heading: "El teorema",
        body: "W_neto = ΔK. Toda fuerza que desplaza aporta. Si solo actúan conservativas, puedes guardar el trabajo en una U y escribir K + U constante.",
      },
      {
        heading: "El roce",
        body: "El roce cinético no es conservativo. Su trabajo es −fr·d y se va en calor. No lo metas en U: déjalo como término suelto a la derecha.",
      },
      {
        heading: "Elección",
        body: "Si el problema da alturas y velocidades, energía. Si da tiempos y aceleraciones, Newton. Si da un golpe, impulso. El oficio es elegir el cajón.",
      },
    ],
    formulas: ["W = F·d·cosθ", "K = ½mv²", "U_g = mgh", "K + U + W_nc = K₀ + U₀"],
  },
  {
    slug: "reactivo-limitante",
    title: "Reactivo limitante sin adivinar",
    subject: "Química",
    minutes: 15,
    level: "Admisión",
    excerpt:
      "No es el de menor gramos. Es el que se acaba primero cuando la ecuación impone la proporción.",
    sections: [
      {
        heading: "Paso a paso",
        body: "Balancea. Pasa todo a moles. Divide cada mol por su coeficiente. El menor cociente es el limitante. El resto es exceso.",
      },
      {
        heading: "Rendimiento",
        body: "El teórico se calcula solo con el limitante. El porcentaje es real/teórico. Si te dan volumen de gas, no olvides las condiciones.",
      },
      {
        heading: "Trampa de examen",
        body: "A veces dan un reactivo en moléculas y otro en gramos. Unifica en moles antes de comparar. La UNI premia el puente, no la intuición.",
      },
    ],
    formulas: [
      "n / coeficiente → el menor limita",
      "n_teórico (producto) = n_lim · (coef_prod / coef_lim)",
      "%R = (real / teórico) · 100",
    ],
  },
];

export const getTheory = (slug: string) => theoryTopics.find((topic) => topic.slug === slug);
