import { Link } from "react-router-dom";
import { examTips, exams } from "../data/exams";
import { PageShell } from "../components/layout/PageShell";
import { Reveal } from "../components/effects/Reveal";

export const Examenes = () => {
  return (
    <PageShell
      kicker="Archivo vivo"
      title="Exámenes que ya se rindieron."
      lead="Admisión, CEPRE y simulacros de casa. El mejor profesor de la UNI es el cuadernillo del año pasado, leído con un lápiz cruel."
      image="/images/blueprint.jpg"
    >
      <section className="section">
        <div className="container">
          <div className="exam-table">
            {exams.map((exam, index) => (
              <Reveal key={exam.id} delay={((index % 4) + 1) as 1 | 2 | 3 | 4}>
                <Link to={`/examenes/${exam.id}`} className="exam-row">
                  <div>
                    <p className="tag">
                      {exam.kind} · {exam.year}
                    </p>
                    <h3>{exam.title}</h3>
                    <p className="muted">{exam.notes}</p>
                  </div>
                  <ul className="exam-meta">
                    <li>{exam.questions} preguntas</li>
                    <li>{exam.duration}</li>
                    <li>{"●".repeat(exam.difficulty)}{"○".repeat(5 - exam.difficulty)}</li>
                  </ul>
                  <div className="mini-pills">
                    {exam.areas.map((area) => (
                      <span key={area}>{area}</span>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section exam-tips">
        <div className="container">
          <p className="kicker">Oficio de aula</p>
          <h2 className="display">Cómo sentarse a rendir.</h2>
          <div className="grid-cards" style={{ marginTop: 32 }}>
            {examTips.map((tip) => (
              <article key={tip.title} className="card span-3">
                <div className="card-body">
                  <h3>{tip.title}</h3>
                  <p className="muted">{tip.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
