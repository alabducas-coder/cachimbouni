import { useEffect, useState } from "react";
import { UniSeal } from "../brand/UniSeal";

type Props = {
  onDone: () => void;
};

export const Preloader = ({ onDone }: Props) => {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 1700;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        window.setTimeout(onDone, 700);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <div className={`preloader ${leaving ? "is-leaving" : ""}`}>
      <div className="preloader-inner">
        <UniSeal glowing className="preloader-seal" />
        <p className="kicker">Cachimbouni · UNI Perú</p>
        <h2>Preparando la ruta</h2>
        <div className="preloader-bar">
          <span style={{ width: `${progress}%` }} />
        </div>
        <small>{progress.toString().padStart(3, "0")}</small>
      </div>
    </div>
  );
};
