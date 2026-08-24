import { circles, stories } from "../data/community";
import { PageShell } from "../components/layout/PageShell";
import { Link } from "react-router-dom";

export const Comunidad = () => {
  return (
    <PageShell
      kicker="Salas abiertas"
      title="Nadie ingresa solo."
      lead="Círculos de estudio, talleres de pizarra y relatos de quienes ya caminan por el campus. La soledad es un mal método."
      image="/images/students.jpg"
    >
      <section className="section">
        <div className="container stories-grid">
          {stories.map((story) => (
            <blockquote key={story.name} className="story-card">
              <p className="serif">“{story.quote}”</p>
              <p className="muted">{story.detail}</p>
              <footer>
                <strong>{story.name}</strong>
                <span>
                  {story.entered} · {story.faculty}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">Esta semana</p>
              <h2 className="display">Círculos y talleres.</h2>
            </div>
            <Link to="/contacto" className="btn btn-ghost">
              Pedir una plaza
            </Link>
          </div>
          <div className="grid-cards">
            {circles.map((circle) => (
              <article key={circle.title} className="card span-3">
                <div className="card-body">
                  <p className="tag">{circle.seats}</p>
                  <h3>{circle.title}</h3>
                  <p>
                    {circle.when}
                    <br />
                    {circle.where}
                  </p>
                  <p className="muted">{circle.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
