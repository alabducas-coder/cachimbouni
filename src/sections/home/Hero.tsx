import { Link } from "react-router-dom";
import { UniSeal } from "../../components/brand/UniSeal";
import { Magnetic } from "../../components/effects/Magnetic";
import { ParticleField } from "../../components/effects/ParticleField";

export const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-media" aria-hidden="true">
        <img src="/images/hero-campus.jpg" alt="" />
        <div className="hero-veil" />
        <ParticleField />
      </div>
      <div className="hero-ornament" aria-hidden="true">
        <UniSeal glowing className="hero-seal" />
      </div>
      <div className="container-wide hero-copy">
        <p className="kicker">Casa de estudio libre · UNI Perú</p>
        <h1 className="display">
          Cachimbo
          <em>uni</em>
        </h1>
        <p className="hero-lead serif">
          La ruta gratuita hacia la Universidad Nacional de Ingeniería.
          Libros, teoría, exámenes y un método que no se esconde detrás de un
          paywall.
        </p>
        <div className="hero-actions">
          <Magnetic>
            <Link to="/recursos" className="btn btn-brass">
              Entrar a los materiales
            </Link>
          </Magnetic>
          <Magnetic>
            <Link to="/plan" className="btn btn-ghost">
              Ver el plan de estudio
            </Link>
          </Magnetic>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Desliza para cruzar el campus</span>
        <i />
      </div>
    </section>
  );
};
