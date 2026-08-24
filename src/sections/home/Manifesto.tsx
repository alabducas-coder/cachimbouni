import { manifestoLines } from "../../data/stats";
import { usePinnedProgress } from "../../hooks/usePinnedProgress";
import { clamp } from "../../lib/math";

export const Manifesto = () => {
  const { ref, progress } = usePinnedProgress<HTMLElement>();

  return (
    <section ref={ref} className="manifesto">
      <div className="manifesto-sticky">
        <p className="kicker">Manifiesto</p>
        <div className="manifesto-lines">
          {manifestoLines.map((line, index) => {
            const start = index / manifestoLines.length;
            const local = clamp((progress - start) / 0.18);
            return (
              <p
                key={line}
                className="serif"
                style={{
                  opacity: 0.12 + local * 0.88,
                  transform: `translateY(${(1 - local) * 28}px)`,
                }}
              >
                {line}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
};
