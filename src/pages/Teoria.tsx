import { Link } from "react-router-dom";
import { theoryTopics } from "../data/theory";
import { PageShell } from "../components/layout/PageShell";
import { Reveal } from "../components/effects/Reveal";

export const Teoria = () => {
  return (
    <PageShell
      kicker="Apuntes libres"
      title="Teoría que cabe en una sentada."
      lead="Textos cortos, fórmulas vivas y los errores que el examen premia si los cometes. Cero paywall. Cero humo."
      image="/images/lecture.jpg"
    >
      <section className="section">
        <div className="container theory-stack">
          {theoryTopics.map((topic, index) => (
            <Reveal key={topic.slug} delay={((index % 3) + 1) as 1 | 2 | 3}>
              <Link to={`/teoria/${topic.slug}`} className="theory-row">
                <div>
                  <p className="tag">
                    {topic.subject} · {topic.minutes} min · {topic.level}
                  </p>
                  <h2>{topic.title}</h2>
                  <p className="muted">{topic.excerpt}</p>
                </div>
                <span className="theory-go">Leer</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </PageShell>
  );
};
