import { usePinnedProgress } from "../../hooks/usePinnedProgress";
import { easeInOutCubic, lerp } from "../../lib/math";

type Props = {
  src: string;
  title: string;
  hint: string;
  children?: React.ReactNode;
};

export const ScrollExpand = ({ src, title, hint, children }: Props) => {
  const { ref, progress } = usePinnedProgress<HTMLElement>();
  const expand = easeInOutCubic(Math.min(1, progress / 0.72));
  const hold = Math.min(1, Math.max(0, (progress - 0.72) / 0.28));
  const width = lerp(42, 100, expand);
  const height = lerp(56, 100, expand);
  const radius = lerp(28, 0, expand);
  const zoom = lerp(1.28, 1, expand);
  const titleLift = lerp(0, -80, expand);
  const titleFade = 1 - expand;
  const childFade = hold;

  return (
    <section ref={ref} className="scroll-expand">
      <div className="scroll-expand-sticky">
        <div
          className="scroll-expand-frame"
          style={{
            width: `${width}%`,
            height: `${height}%`,
            borderRadius: `${radius}px`,
          }}
        >
          <img
            src={src}
            alt="Campus de la Universidad Nacional de Ingeniería"
            style={{ transform: `scale(${zoom})` }}
          />
          <div
            className="scroll-expand-scrim"
            style={{ opacity: 0.18 + hold * 0.42 }}
          />
          <div
            className="scroll-expand-copy"
            style={{
              opacity: titleFade,
              transform: `translateY(${titleLift}px)`,
            }}
          >
            <p className="kicker">Rímac · Lima</p>
            <h2 className="display">{title}</h2>
            <span>{hint}</span>
          </div>
          <div className="scroll-expand-children" style={{ opacity: childFade }}>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
};
