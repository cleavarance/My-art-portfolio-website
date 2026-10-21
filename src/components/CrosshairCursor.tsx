import { useEffect, useRef } from "react";
import { crosshairEligible } from "@/lib/visit-intro";

export function CrosshairCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const coordinatesRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const coordinates = coordinatesRef.current;
    if (!cursor || !coordinates) return;
    const media = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    let frame = 0;
    const hide = () => {
      cursor.dataset["visible"] = "false";
      document.documentElement.classList.remove("has-crosshair");
      window.cancelAnimationFrame(frame);
    };
    const move = (event: PointerEvent) => {
      if (!crosshairEligible(media.matches, navigator.maxTouchPoints) || event.pointerType !== "mouse") {
        hide();
        return;
      }
      window.cancelAnimationFrame(frame);
      const { clientX: x, clientY: y } = event;
      frame = window.requestAnimationFrame(() => {
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursor.dataset["side"] = x > window.innerWidth - 155 ? "left" : "right";
        cursor.dataset["vertical"] = y > window.innerHeight - 45 ? "above" : "below";
        coordinates.textContent = `X ${Math.round(x)} / Y ${Math.round(y)}`;
        cursor.dataset["visible"] = "true";
        document.documentElement.classList.add("has-crosshair");
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    media.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      media.removeEventListener("change", hide);
    };
  }, []);

  return <div ref={cursorRef} className="crosshair-cursor" aria-hidden="true" data-visible="false">
    <span className="crosshair-mark" />
    <span ref={coordinatesRef} className="crosshair-coordinates" />
  </div>;
}