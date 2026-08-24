import { Link } from "react-router-dom";
import { subjects } from "../data/subjects";
import { PageShell } from "../components/layout/PageShell";
import { Reveal } from "../components/effects/Reveal";

export const Cursos = () => {
  return (
    <PageShell
      kicker="Ruta por asignatura"
      title="Cuatro cursos. Una sola puerta."
      lead="Matemática, física, química y aptitud académica. Cada curso tiene su peso en el examen, su lista de temas y su página propia."
      image="/images/laboratory.jpg"
    >
      <section className="section">
        <div className="container course-grid">
          {subjects.map((subject, index) => (
            <Reveal key={subject.slug} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
              <Link to={`/cursos/${subject.slug}`} className="course-card">
                <img src={subject.image} alt="" />
                <div>
                  <p className="tag">{subject.weight} del examen</p>
                  <h2>{subject.name}</h2>
                  <p className="serif">{subject.short}</p>
                  <p className="muted">{subject.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
};
