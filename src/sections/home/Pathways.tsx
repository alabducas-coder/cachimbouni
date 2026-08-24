import { Link } from "react-router-dom";
import { Reveal } from "../../components/effects/Reveal";
import { SplitHeading } from "../../components/effects/SplitHeading";

const paths = [
  {
    href: "/recursos",
    title: "Recursos",
    copy: "Bancos, fichas y plantillas ordenadas por el dolor real del examen.",
    image: "/images/books-still.jpg",
    index: "01",
  },
  {
    href: "/libros",
    title: "Libros",
    copy: "Una biblioteca de ingreso. No 400 PDFs sueltos: nueve volúmenes con criterio.",
    image: "/images/library.jpg",
    index: "02",
  },
  {
    href: "/teoria",
    title: "Teoría",
    copy: "Apuntes que se leen en veinte minutos y se usan el resto del año.",
    image: "/images/lecture.jpg",
    index: "03",
  },
  {
    href: "/examenes",
    title: "Exámenes",
    copy: "Admisión, CEPRE y simulacros de casa. El archivo es la mejor profesora.",
    image: "/images/blueprint.jpg",
    index: "04",
  },
  {
    href: "/cursos",
    title: "Cursos",
    copy: "Matemática, física, química y aptitud. Cada uno con su propia casa.",
    image: "/images/laboratory.jpg",
    index: "05",
  },
  {
    href: "/comunidad",
    title: "Comunidad",
    copy: "Salas, talleres y relatos de quienes ya cruzaron la puerta.",
    image: "/images/students.jpg",
    index: "06",
  },
];

export const Pathways = () => {
  return (
    <section className="pathways section">
      <div className="container-wide">
        <div className="section-head">
          <div>
            <p className="kicker">Seis puertas</p>
            <h2 className="display">Cada sección es una página. Cada página es un taller.</h2>
          </div>
          <p className="muted">
            El scroll de esta casa es largo a propósito. El ingreso también lo
            es. Elige una puerta y quédate el tiempo que haga falta.
          </p>
        </div>
        <div className="path-grid">
          {paths.map((path, index) => (
            <Reveal key={path.href} delay={((index % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
              <Link to={path.href} className="path-card">
                <div className="path-media">
                  <img src={path.image} alt="" />
                </div>
                <div className="path-body">
                  <span>{path.index}</span>
                  <h3>{path.title}</h3>
                  <p>{path.copy}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
