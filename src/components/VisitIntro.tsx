import { useEffect, useState } from "react";
import { claimVisitIntro } from "@/lib/visit-intro";

export function VisitIntro() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const firstVisit = claimVisitIntro(window.sessionStorage);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!firstVisit || motion.matches) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1500);
    const dismiss = () => setVisible(false);
    motion.addEventListener("change", dismiss);
    window.addEventListener("keydown", dismiss);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", dismiss);
      window.removeEventListener("keydown", dismiss);
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="visit-intro" aria-hidden="true">
      <div className="intro-drawing">
        <span className="intro-line intro-line-top" />
        <span className="intro-line intro-line-right" />
        <span className="intro-line intro-line-bottom" />
        <span className="intro-line intro-line-left" />
        <span className="intro-axis intro-axis-horizontal" />
        <span className="intro-axis intro-axis-vertical" />
        <span className="intro-center" />
      </div>
    </div>
  );
}