import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export const NotFound = () => {
  useDocumentTitle("Página no encontrada — Cachimbouni");
  return (
    <main className="not-found">
      <p className="kicker">Error 404</p>
      <h1 className="display">Esta página no ingresó.</h1>
      <p className="muted">Vuelve al campus o elige otra puerta.</p>
      <Link to="/" className="btn btn-brass">
        Ir al inicio
      </Link>
    </main>
  );
};
