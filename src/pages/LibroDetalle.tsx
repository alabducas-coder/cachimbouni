import { Link, Navigate, useParams } from "react-router-dom";
import { getBook } from "../data/books";
import { PageShell } from "../components/layout/PageShell";

export const LibroDetalle = () => {
  const { slug } = useParams();
  const book = slug ? getBook(slug) : undefined;
  if (!book) return <Navigate to="/libros" replace />;

  return (
    <PageShell
      kicker={`${book.area} · ${book.level}`}
      title={book.title}
      lead={book.blurb}
      image={book.cover}
      documentTitle={`${book.title} — Cachimbouni`}
    >
      <section className="section">
        <div className="container split book-detail">
          <div>
            <p className="kicker">Por qué está aquí</p>
            <p className="serif lead-block">{book.why}</p>
            <dl className="meta-list">
              <div>
                <dt>Autoría</dt>
                <dd>{book.author}</dd>
              </div>
              <div>
                <dt>Año</dt>
                <dd>{book.year}</dd>
              </div>
              <div>
                <dt>Páginas</dt>
                <dd>{book.pages}</dd>
              </div>
              <div>
                <dt>Nivel</dt>
                <dd>{book.level}</dd>
              </div>
            </dl>
            <div className="hero-actions">
              <Link to="/teoria" className="btn btn-brass">
                Ir a la teoría
              </Link>
              <Link to="/libros" className="btn btn-ghost">
                Volver a la biblioteca
              </Link>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <p className="tag">Capítulos</p>
              <ol className="chapter-list">
                {book.chapters.map((chapter, index) => (
                  <li key={chapter}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {chapter}
                  </li>
                ))}
              </ol>
              <p className="tag" style={{ marginTop: 24 }}>
                Relacionados
              </p>
              <div className="mini-pills">
                {book.related.map((item) => (
                  <Link key={item} to={`/libros/${item}`}>
                    {item.replace(/-/g, " ")}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
};
