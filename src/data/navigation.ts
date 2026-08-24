export type NavItem = {
  label: string;
  href: string;
  hint: string;
};

export const primaryNav: NavItem[] = [
  { label: "Recursos", href: "/recursos", hint: "Materiales ordenados por curso" },
  { label: "Libros", href: "/libros", hint: "Biblioteca de ingreso" },
  { label: "Teoría", href: "/teoria", hint: "Apuntes gratuitos" },
  { label: "Exámenes", href: "/examenes", hint: "Admisión y CEPRE" },
  { label: "Cursos", href: "/cursos", hint: "Ruta por asignatura" },
  { label: "Plan", href: "/plan", hint: "Cronograma de estudio" },
  { label: "Comunidad", href: "/comunidad", hint: "Cachimbos y postulantes" },
];

export const secondaryNav: NavItem[] = [
  { label: "Nosotros", href: "/nosotros", hint: "La misión de Cachimbouni" },
  { label: "Contacto", href: "/contacto", hint: "Escribe al equipo" },
];

export const footerColumns = [
  {
    title: "Estudiar",
    links: primaryNav,
  },
  {
    title: "La casa",
    links: [
      ...secondaryNav,
      { label: "Inicio", href: "/", hint: "Volver al manifiesto" },
    ],
  },
];
