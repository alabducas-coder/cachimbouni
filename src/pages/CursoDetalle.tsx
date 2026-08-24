import { Link, Navigate, useParams } from "react-router-dom";
import { getSubject } from "../data/subjects";
import { books } from "../data/books";
import { theoryTopics } from "../data/theory";
import { PageShell } from "../components/layout/PageShell";

export const CursoDetalle = () => {
  const { slug } = useParams();
  const subject = slug ? getSubject(slug) : undefined;
  if (!subject) return <Navigate to="/cursos" replace />;

  const relatedBooks = books.filter((book) =>
    book.area.toLowerCase().includes(subject.name.toLowerCase().slice(0, 4)),
  );
  const relatedTheory = theoryTopics.filter((topic) =>
    topic.subject.toLowerCase().includes(subject.name.toLowerCase().slice(0, 4)),
  );

  return (
    <PageShell
      kicker={`${subject.hours} · ${subject.weight} del examen`}
      title={subject.name}
      lead={subject.summary}
      image={subject.image}
      documentTitle={`${subject.name} — Cursos Cachimbouni`}
    >
      <section className="section">
        <div className="container split">
          <div>
            <p className="kicker">Pilares</p>
            <div className="mini-pills" style={{ margin: "16px 0 32px" }}>
              {subject.pillars.map((pillar) => (
                <span key={pillar}>{pillar}</span>
              ))}
            </div>
            <p className="kicker">Temario vivo</p>
            <ol className="chapter-list">
              {subject.topics.map((topic, index) => (
                <li key={topic}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {topic}
                </li>
              ))}
            </ol>
          </div>
          <aside>
            <article className="card" style={{ marginBottom: 18 }}>
              <div className="card-body">
                <p className="tag">Libros de esta casa</p>
                <ul className="plain-links">
                  {relatedBooks.map((book) => (
                    <li key={book.slug}>
                      <Link to={`/libros/${book.slug}`}>{book.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            <article className="card">
              <div className="card-body">
                <p className="tag">Teoría recomendada</p>
                <ul className="plain-links">
                  {relatedTheory.map((topic) => (
                    <li key={topic.slug}>
                      <Link to={`/teoria/${topic.slug}`}>{topic.title}</Link>
                    </li>
                  ))}
                </ul>
                <Link to="/plan" className="btn btn-brass" style={{ marginTop: 18 }}>
                  Meterlo en el plan
                </Link>
              </div>
            </article>
          </aside>
        </div>
      </section>
    </PageShell>
  );
};
