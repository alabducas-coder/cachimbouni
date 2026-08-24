import { Link } from "react-router-dom";
import { UniSeal } from "../../components/brand/UniSeal";

export const FinalCall = () => {
  return (
    <section className="final-call">
      <img src="/images/lima-dusk.jpg" alt="" />
      <div className="final-veil" />
      <div className="final-inner">
        <UniSeal className="final-seal" glowing />
        <p className="kicker">La puerta está abierta</p>
        <h2 className="display">
          Empieza hoy.
          <br />
          Gratis, en serio.
        </h2>
        <p className="serif">
          No hay lista de espera. No hay primer módulo de pago. Hay un plan, una
          biblioteca y una comunidad que ya está estudiando.
        </p>
        <div className="hero-actions">
          <Link to="/plan" className="btn btn-brass">
            Armar mi semana
          </Link>
          <Link to="/contacto" className="btn btn-ghost">
            Escribir al equipo
          </Link>
        </div>
      </div>
    </section>
  );
};
