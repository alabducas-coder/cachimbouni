import { Link } from "react-router-dom";
import { footerColumns } from "../../data/navigation";
import { faculties } from "../../data/stats";
import { UniSeal } from "../brand/UniSeal";

export const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container-wide footer-grid">
        <div className="footer-brand">
          <UniSeal className="footer-seal" />
          <h2 className="display">
            Del colegio
            <br />
            a la UNI.
          </h2>
          <p className="muted">
            Cachimbouni es una casa de estudio libre. Materiales, libros, teoría
            y exámenes para quien quiere cruzar la puerta de la Universidad
            Nacional de Ingeniería del Perú.
          </p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.title}>
            <p className="tag">{column.title}</p>
            <ul>
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="tag">Facultades</p>
          <ul className="faculty-list">
            {faculties.map((faculty) => (
              <li key={faculty.code}>
                <b>{faculty.code}</b> {faculty.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-wide footer-bottom">
        <small>© {new Date().getFullYear()} Cachimbouni. Hecho en Lima.</small>
        <small>Azul UNI #003891 · Pantone 661 C</small>
      </div>
    </footer>
  );
};
