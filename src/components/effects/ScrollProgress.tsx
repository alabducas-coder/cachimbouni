import { useEffect, useState } from "react";
import { useScrollY } from "../../hooks/useScrollY";

export const ScrollProgress = () => {
  const y = useScrollY();
  const [max, setMax] = useState(1);

  useEffect(() => {
    const measure = () => {
      setMax(Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
    };
    measure();
    window.addEventListener("resize", measure);
    const observer = new ResizeObserver(measure);
    observer.observe(document.documentElement);
    return () => {
      window.removeEventListener("resize", measure);
      observer.disconnect();
    };
  }, []);

  const width = Math.min(100, (y / max) * 100);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ width: `${width}%` }} />
    </div>
  );
};
