import { Link, Navigate, useParams } from "react-router-dom";
import { getTheory } from "../data/theory";
import { PageShell } from "../components/layout/PageShell";

export const TemaTeoria = () => {
  const { slug } = useParams();
  const topic = slug ? getTheory(slug) : undefined;
  if (!topic) return <Navigate to="/teoria" replace />;

  return (
    <PageShell
      kicker={`${topic.subject} · ${topic.minutes} minutos`}
      title={topic.title}
      lead={topic.excerpt}
      image="/images/blueprint.jpg"
      documentTitle={`${topic.title} — Teoría Cachimbouni`}
    >
      <section className="section">
        <div className="container theory-layout">
          <article className="theory-prose">
            {topic.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </section>
            ))}
            <Link to="/teoria" className="btn btn-ghost">
              Más teoría
            </Link>
          </article>
          <aside className="card formula-card">
            <div className="card-body">
              <p className="tag">Fórmulas vivas</p>
              <ul>
                {topic.formulas.map((formula) => (
                  <li key={formula}>
                    <code>{formula}</code>
                  </li>
                ))}
              </ul>
              <Link to="/examenes" className="btn btn-brass" style={{ marginTop: 20 }}>
                Probarlo en un examen
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
};
