# Cachimbouni

Casa de estudio libre para ingresar a la **Universidad Nacional de Ingeniería del Perú**.

Materiales, libros, teoría, exámenes y un plan de trabajo. Sin paywall. Con el azul oficial de la UNI (`#003891`, Pantone 661 C) y el sello de la universidad en cada umbral.

## Qué es

Cachimbouni nace de una idea simple: el examen de admisión pide rigor, no tarjeta. Esta web es un campus largo —la portada se recorre como un film— y cada sección tiene su propia página.

- `/` — manifiesto cinematográfico con scroll expandido, riel horizontal y el campus que se abre
- `/recursos` — bancos, fichas, plantillas
- `/libros` y `/libros/:slug` — biblioteca de ingreso
- `/teoria` y `/teoria/:slug` — apuntes gratuitos
- `/examenes` — admisión, CEPRE y simulacros
- `/cursos` y `/cursos/:slug` — matemática, física, química, aptitud
- `/plan` — cinco fases y una semana tipo
- `/comunidad` — voces y círculos
- `/nosotros` — la casa y las once facultades
- `/contacto` — escríbenos

## Oficio técnico

- React 18 + TypeScript + Vite
- React Router para páginas independientes
- Motor propio de progreso en secciones ancladas (`usePinnedProgress`)
- Scroll Expand al estilo de un frame que invade la pantalla
- Riel horizontal clavado al viewport
- Manifiesto que se enciende línea por línea
- Precarga con el escudo UNI, cursor magnético, grano de película

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

## Identidad

El escudo circular, el anillo **UNIVERSIDAD NACIONAL DE INGENIERÍA · LIMA · PERÚ** y la cifra **1876** honran a la UNI. Cachimbouni no es la universidad: es el camino hacia ella.
