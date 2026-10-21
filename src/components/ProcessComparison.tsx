import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import sketch from "@/assets/process-sketch.jpg";
import final from "@/assets/process-final.jpg";

export function ProcessComparison() {
  const [position, setPosition] = useState(50);
  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="process-comparison relative overflow-hidden border border-line">
        <img src={final} alt="Finished graphite portrait — placeholder artwork" width={512} height={1024} loading="lazy" className="block h-full w-full object-cover" />
        <img src={sketch} alt="Initial pencil sketch of the same portrait — placeholder artwork" width={512} height={1024} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} />
        <span className="pointer-events-none absolute inset-y-0 border-l border-accent" style={{ left: `${position}%` }} aria-hidden="true" />
        <span className="label absolute left-3 top-3 bg-background px-2 py-1 text-accent">Sketch</span>
        <span className="label absolute right-3 top-3 bg-background px-2 py-1 text-accent">Final</span>
        <Slider aria-label="Sketch-to-final comparison" min={0} max={100} step={1} value={[position]} onValueChange={(values) => { const next = values[0]; if (next !== undefined) setPosition(next); }} className="comparison-control absolute inset-0 h-full" />
      </div>
      <p className="label mt-3 text-muted-foreground">Portrait study · Placeholder images</p>
    </div>
  );
}