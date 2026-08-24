import { Link } from "react-router-dom";
import { books } from "../../data/books";
import { Reveal } from "../../components/effects/Reveal";

export const BookShelf = () => {
  return (
    <section className="bookshelf section">
      <div className="container-wide">
        <div className="section-head">
          <div>
            <p className="kicker">Biblioteca de ingreso</p>
            <h2 className="display">Libros que se quedan abiertos.</h2>
          </div>
          <Link to="/libros" className="btn btn-ghost">
            Ver la biblioteca
          </Link>
        </div>
        <div className="shelf">
          {books.slice(0, 6).map((book, index) => (
            <Reveal key={book.slug} delay={((index % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
              <Link to={`/libros/${book.slug}`} className="book-spine">
                <img src={book.cover} alt="" />
                <div>
                  <p className="tag">{book.area}</p>
                  <h3>{book.title}</h3>
                  <small>
                    {book.author} · {book.pages} págs
                  </small>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
