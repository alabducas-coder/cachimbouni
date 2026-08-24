import { Link } from "react-router-dom";
import { bookAreas, books } from "../data/books";
import { PageShell } from "../components/layout/PageShell";
import { Reveal } from "../components/effects/Reveal";
import { useMemo, useState } from "react";

export const Libros = () => {
  const [area, setArea] = useState<string>("Todos");
  const list = useMemo(
    () => (area === "Todos" ? books : books.filter((book) => book.area === area)),
    [area],
  );

  return (
    <PageShell
      kicker="Biblioteca"
      title="Libros de ingreso, con lomo y criterio."
      lead="Nueve volúmenes pensados para el examen de la UNI. Cada ficha cuenta por qué existe el libro, no solo cuántas páginas tiene."
      image="/images/library.jpg"
    >
      <section className="section">
        <div className="container">
          <div className="filter-row">
            {["Todos", ...bookAreas].map((item) => (
              <button
                key={item}
                className={`chip ${area === item ? "is-on" : ""}`}
                onClick={() => setArea(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="book-list">
            {list.map((book, index) => (
              <Reveal key={book.slug} delay={((index % 3) + 1) as 1 | 2 | 3}>
                <Link to={`/libros/${book.slug}`} className="book-row">
                  <div className="book-row-media">
                    <img src={book.cover} alt="" />
                  </div>
                  <div>
                    <p className="tag">
                      {book.area} · {book.level}
                    </p>
                    <h2>{book.title}</h2>
                    <p className="muted">{book.blurb}</p>
                    <small>
                      {book.author} · {book.year} · {book.pages} páginas
                    </small>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
