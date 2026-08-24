import { usePinnedProgress } from "../../hooks/usePinnedProgress";
import { lerp } from "../../lib/math";
import type { Subject } from "../../data/subjects";
import { Link } from "react-router-dom";

type Props = {
  items: Subject[];
};

export const HorizontalRail = ({ items }: Props) => {
  const { ref, progress } = usePinnedProgress<HTMLElement>();
  const shift = lerp(0, 68, progress);

  return (
    <section ref={ref} className="h-rail">
      <div className="h-rail-sticky">
        <div className="container-wide h-rail-head">
          <p className="kicker">Las cuatro columnas</p>
          <h2 className="display">El examen no pide todo. Pide estas puertas.</h2>
        </div>
        <div
          className="h-rail-track"
          style={{ transform: `translate3d(-${shift}%, 0, 0)` }}
        >
          {items.map((item, index) => (
            <article key={item.slug} className="h-card">
              <div className="h-card-media">
                <img src={item.image} alt="" />
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="h-card-body">
                <p className="tag">{item.weight} del examen</p>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <ul>
                  {item.pillars.map((pillar) => (
                    <li key={pillar}>{pillar}</li>
                  ))}
                </ul>
                <Link to={`/cursos/${item.slug}`} className="btn btn-ghost">
                  Entrar al curso
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
