import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { primaryNav, secondaryNav } from "../../data/navigation";
import { useScrollY } from "../../hooks/useScrollY";
import { Wordmark } from "../brand/Wordmark";

export const Navbar = () => {
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const solid = y > 24 || open || location.pathname !== "/";

  return (
    <header className={`nav ${solid ? "is-solid" : ""}`}>
      <div className="nav-inner container-wide">
        <Wordmark compact />
        <nav className="nav-links" aria-label="Principal">
          {primaryNav.map((item) => (
            <NavLink key={item.href} to={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-end">
          <NavLink to="/contacto" className="btn btn-brass nav-cta">
            Empieza gratis
          </NavLink>
          <button
            className={`nav-burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen((value) => !value)}
            aria-label="Abrir menú"
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className={`nav-sheet ${open ? "is-open" : ""}`}>
        <div className="container">
          {[...primaryNav, ...secondaryNav].map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={() => setOpen(false)}
            >
              <strong>{item.label}</strong>
              <span>{item.hint}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
};
