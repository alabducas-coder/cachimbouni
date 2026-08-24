import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { exams } from "../data/exams";
import { questionsByExam } from "../data/questions";
import { PageShell } from "../components/layout/PageShell";

export const Simulacro = () => {
  const { id } = useParams();
  const exam = exams.find((item) => item.id === id);
  const items = useMemo(() => (id ? questionsByExam(id) : []), [id]);
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  if (!exam) return <Navigate to="/examenes" replace />;

  const score = items.filter((item) => picks[item.id] === item.answer).length;

  return (
    <PageShell
      kicker={`${exam.kind} · práctica`}
      title={exam.title}
      lead={
        items.length
          ? "Una muestra del archivo. Elige, corrige, lee la causa. Así se llena el cuaderno de errores."
          : "Este cuadernillo está en digitalización. Mientras tanto, entra a un simulacro de casa."
      }
      image="/images/blueprint.jpg"
      documentTitle={`${exam.title} — Cachimbouni`}
    >
      <section className="section">
        <div className="container quiz">
          {items.length === 0 ? (
            <div className="card">
              <div className="card-body">
                <p className="muted">{exam.notes}</p>
                <Link to="/examenes/sim-cachimbo-01" className="btn btn-brass">
                  Abrir Simulacro 01
                </Link>
              </div>
            </div>
          ) : (
            <>
              {items.map((question, index) => {
                const pick = picks[question.id];
                const revealed = done && pick;
                return (
                  <article key={question.id} className="card quiz-card">
                    <div className="card-body">
                      <p className="tag">
                        {String(index + 1).padStart(2, "0")} · {question.area}
                      </p>
                      <h3>{question.prompt}</h3>
                      <div className="quiz-choices">
                        {question.choices.map((choice) => {
                          const selected = pick === choice.id;
                          const correct = done && choice.id === question.answer;
                          const wrong = done && selected && choice.id !== question.answer;
                          return (
                            <button
                              key={choice.id}
                              className={`quiz-choice ${selected ? "is-on" : ""} ${correct ? "is-ok" : ""} ${wrong ? "is-bad" : ""}`}
                              onClick={() =>
                                setPicks((current) => ({
                                  ...current,
                                  [question.id]: choice.id,
                                }))
                              }
                              disabled={done}
                            >
                              <b>{choice.id.toUpperCase()}</b>
                              {choice.text}
                            </button>
                          );
                        })}
                      </div>
                      {revealed ? (
                        <p className="muted" style={{ marginTop: 14 }}>
                          {question.explain}
                        </p>
                      ) : null}
                    </div>
                  </article>
                );
              })}
              <div className="quiz-bar">
                {done ? (
                  <p className="serif">
                    {score} de {items.length}. El número no importa tanto como la
                    frase que vas a copiar en el cuaderno de errores.
                  </p>
                ) : (
                  <p className="muted">
                    {Object.keys(picks).length} / {items.length} marcadas
                  </p>
                )}
                <button
                  className="btn btn-brass"
                  onClick={() => setDone(true)}
                  disabled={done || Object.keys(picks).length < items.length}
                >
                  {done ? "Corregido" : "Corregir ahora"}
                </button>
                <Link to="/examenes" className="btn btn-ghost">
                  Volver al archivo
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
};
