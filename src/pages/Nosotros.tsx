import { PageShell } from "../components/layout/PageShell";
import { UniSeal } from "../components/brand/UniSeal";
import { faculties } from "../data/stats";

export const Nosotros = () => {
  return (
    <PageShell
      kicker="La casa"
      title="Cachimbouni no es una academia."
      lead="Es un archivo público y un método compartido. Nació de postulantes que se cansaron de pagar por PDFs que ya existían y de estudiar sin un mapa."
      image="/images/hero-campus.jpg"
    >
      <section className="section">
        <div className="container split">
          <div>
            <p className="kicker">Por qué existimos</p>
            <p className="serif lead-block">
              La Universidad Nacional de Ingeniería pide rigor. El mercado de la
              preparación suele pedir tarjeta. Nosotros nos quedamos con el
              rigor y dejamos la tarjeta fuera.
            </p>
            <p className="muted" style={{ marginTop: 18 }}>
              El azul de esta casa es el azul oficial de la UNI: Pantone 661 C,
              hexadecimal #003891. El escudo que ves es el sello de la
              universidad, tratado con el respeto de quien quiere entrar, no de
              quien quiere venderla.
            </p>
          </div>
          <div className="about-seal">
            <UniSeal glowing className="about-seal-svg" />
            <p className="tag">Universidad Nacional de Ingeniería · Lima · Perú</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="kicker">El mapa</p>
          <h2 className="display">Once facultades. Un examen.</h2>
          <div className="faculty-board">
            {faculties.map((faculty) => (
              <article key={faculty.code}>
                <strong>{faculty.code}</strong>
                <span>{faculty.name}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
