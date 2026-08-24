import { useEffect } from "react";
import { damp } from "../lib/math";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

/**
 * Softens native wheel bursts without replacing the browser scrollbar.
 * The cinematic sections still bind to window.scrollY so layout stays honest.
 */
export const useLenisLike = (enabled = true) => {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (!enabled || reduced) return;

    let current = window.scrollY;
    let target = window.scrollY;
    let frame = 0;
    let last = performance.now();
    let running = true;
    let locked = false;

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.048, (now - last) / 1000);
      last = now;
      current = damp(current, target, 9.5, dt);
      if (!locked && Math.abs(current - target) > 0.2) {
        locked = true;
        window.scrollTo(0, current);
        locked = false;
      }
      frame = requestAnimationFrame(tick);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.defaultPrevented || event.ctrlKey) return;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(max, target + event.deltaY));
    };

    const onScroll = () => {
      if (locked) return;
      target = window.scrollY;
      current = window.scrollY;
    };

    frame = requestAnimationFrame(tick);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
    };
  }, [enabled, reduced]);
};
