import { planPhases, weekTemplate } from "../data/plan";
import { PageShell } from "../components/layout/PageShell";
import { Reveal } from "../components/effects/Reveal";
import { Link } from "react-router-dom";

export const Plan = () => {
  return (
    <PageShell
      kicker="Calendario honesto"
      title="Un plan que cabe en una vida."
      lead="Cinco fases, una semana tipo y la regla de oro: el descanso también es técnica. Elige 6, 9 o 12 meses y no improvises el martes."
      image="/images/students.jpg"
    >
      <section className="section">
        <div className="container plan-timeline">
          {planPhases.map((phase, index) => (
            <Reveal key={phase.id} delay={((index % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
              <article className="phase-card">
                <header>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="tag">
                      {phase.weeks} · {phase.hours}
                    </p>
                    <h2>{phase.name}</h2>
                  </div>
                </header>
                <p className="serif">{phase.intent}</p>
                <ul>
                  {phase.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="muted">
                  <b>Hito. </b>
                  {phase.checkpoint}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">Semana tipo</p>
              <h2 className="display">Siete días, sin teatro.</h2>
            </div>
            <Link to="/recursos" className="btn btn-ghost">
              Llenarla de materiales
            </Link>
          </div>
          <div className="week-grid">
            {weekTemplate.map((day) => (
              <article key={day.day} className="card">
                <div className="card-body">
                  <h3>{day.day}</h3>
                  <ul>
                    {day.blocks.map((block) => (
                      <li key={block}>{block}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
