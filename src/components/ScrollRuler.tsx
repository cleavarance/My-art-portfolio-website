import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

const sections = ["Home", "Gallery", "Process", "About", "Contact"];

export function ScrollRuler() {
  const rail = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      rail.current?.style.setProperty("--scroll-progress", `${progress * 100}%`);
      frame = 0;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return (
    <div ref={rail} className="scroll-ruler" aria-hidden="true">
      {sections.map((section, index) => (
        <span key={section} className={`ruler-section ruler-section-${index}`}>
          {section}
        </span>
      ))}
      <span className="ruler-marker" />
    </div>
  );
}