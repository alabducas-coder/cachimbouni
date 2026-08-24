import { Link } from "react-router-dom";
import { resources, resourceKinds } from "../data/resources";
import { PageShell } from "../components/layout/PageShell";
import { Reveal } from "../components/effects/Reveal";
import { useMemo, useState } from "react";

export const Recursos = () => {
  const [kind, setKind] = useState<string>("Todos");
  const list = useMemo(
    () =>
      kind === "Todos"
        ? resources
        : resources.filter((item) => item.kind === kind),
    [kind],
  );

  return (
    <PageShell
      kicker="Materiales"
      title="Recursos para estudiar de verdad."
      lead="Bancos de problemas, fichas, guiones y plantillas. Nada de carpetas infinitas: cada pieza tiene un uso y una página a la que volver."
      image="/images/books-still.jpg"
    >
      <section className="section">
        <div className="container">
          <div className="filter-row">
            {["Todos", ...resourceKinds].map((item) => (
              <button
                key={item}
                className={`chip ${kind === item ? "is-on" : ""}`}
                onClick={() => setKind(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="grid-cards resource-grid">
            {list.map((resource, index) => (
              <Reveal
                key={resource.slug}
                className="span-4"
                delay={((index % 5) + 1) as 1 | 2 | 3 | 4 | 5}
              >
                <Link to={resource.href} className="card resource-card">
                  <div className="card-media">
                    <img src={resource.image} alt="" />
                  </div>
                  <div className="card-body">
                    <p className="tag">
                      {resource.kind} · {resource.subject}
                    </p>
                    <h3>{resource.title}</h3>
                    <p className="muted">{resource.summary}</p>
                    <ul className="mini-pills">
                      {resource.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
};
