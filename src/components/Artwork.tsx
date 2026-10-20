import { useEffect, useRef, useState } from "react";
import { type Artwork, sizeLabel } from "@/lib/artworks";

export function ArtImage({ art, eager, className = "" }: { art: Artwork; eager?: boolean | undefined; className?: string }) {
  if (!art.image) {
    return (
      <div
        className={`flex items-center justify-center bg-paper ${className}`}
        style={{ aspectRatio: `${art.width} / ${art.height}` }}
        role="img"
        aria-label={`Placeholder for ${art.title}`}
      >
        <span className="label text-background">Placeholder image</span>
      </div>
    );
  }
  return (
    <img
      src={art.image}
      alt={`${art.title} — ${art.medium} drawing, ${sizeLabel(art)}`}
      loading={eager ? "eager" : "lazy"}
      className={`block h-auto w-full ${className}`}
      style={{ aspectRatio: `${art.width} / ${art.height}`, objectFit: "cover" }}
    />
  );
}

export function Status({ s }: { s: Artwork["status"] }) {
  return <span className={s === "AVAILABLE" ? "text-accent" : "text-dim"}>{s}</span>;
}

/** Image with dimension lines (≥640px only). */
export function Dimensioned({ art, eager }: { art: Artwork; eager?: boolean | undefined }) {
  return (
    <div className="relative sm:mr-12 sm:mt-8">
      <ArtImage art={art} eager={eager} />
      <div className="hidden sm:block" aria-hidden>
        <div className="dim-h">
          <span className="label absolute -top-5 left-1/2 -translate-x-1/2 bg-background px-2 text-accent">{art.width} cm</span>
        </div>
        <div className="dim-v">
          <span className="label absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-accent [writing-mode:vertical-rl]">{art.height} cm</span>
        </div>
      </div>
    </div>
  );
}

export function TitleBlock({ art }: { art: Artwork }) {
  const rows: [string, React.ReactNode][] = [
    ["Title", art.title],
    ["Medium", art.medium],
    ["Size", sizeLabel(art)],
    ["Year", art.year],
    ["Status", <Status s={art.status} />],
  ];
  return (
    <dl className="label grid w-full max-w-xs grid-cols-[auto_1fr] border border-line bg-background text-[0.65rem]">
      {rows.map(([k, v]) => (
        <div key={k} className="contents">
          <dt className="border-b border-r border-border px-2 py-1.5 text-muted-foreground">{k}</dt>
          <dd className="border-b border-border px-2 py-1.5">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ArtworkPanel({ art, onClose }: { art: Artwork; onClose: () => void }) {
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const zoomRef = useRef(zoom);
  zoomRef.current = zoom;
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (zoomRef.current) setZoom(false);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const dx = ((e.clientX - drag.current.x) / r.width) * 100;
    const dy = ((e.clientY - drag.current.y) / r.height) * 100;
    drag.current = { x: e.clientX, y: e.clientY };
    setPos((p) => ({ x: Math.min(100, Math.max(0, p.x - dx)), y: Math.min(100, Math.max(0, p.y - dy)) }));
  };

  return (
    <div role="dialog" aria-modal="true" aria-label={art.title} className="fade-up fixed inset-0 z-50 overflow-y-auto bg-background">
      <div className="sticky top-0 z-10 flex justify-between gap-4 p-4">
        {art.image ? (
          <button className="label border border-line px-3 py-2 hover:border-foreground" onClick={() => setZoom((z) => !z)}>
            {zoom ? "Exit zoom" : "Zoom +"}
          </button>
        ) : <span />}
        <button className="label border border-line px-3 py-2 hover:border-foreground" onClick={onClose} aria-label="Close artwork">
          Close ✕
        </button>
      </div>

      {zoom && art.image ? (
        <div className="relative mx-4 mb-4 h-[calc(100vh-6rem)] border border-line">
          <div
            className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
            style={{ backgroundImage: `url(${art.image})`, backgroundSize: "400%", backgroundPosition: `${pos.x}% ${pos.y}%`, backgroundRepeat: "no-repeat" }}
            onPointerDown={(e) => { drag.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
            onPointerMove={onMove}
            onPointerUp={() => (drag.current = null)}
            role="img"
            aria-label={`Detail view of ${art.title}, drag to pan`}
          />
          <div className="label absolute bottom-3 left-3 border border-accent bg-background px-3 py-1.5 text-accent">
            Detail A · 4:1
          </div>
        </div>
      ) : (
        <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 lg:grid-cols-[1fr_20rem] lg:items-end">
          <div className="mx-auto w-full max-w-xl">
            <Dimensioned art={art} eager />
          </div>
          <div className="space-y-6 lg:self-end">
            <div>
              <p className="label mb-3 text-muted-foreground">Materials</p>
              <ul className="space-y-1 text-sm">
                {art.materials.map((m) => <li key={m}>— {m}</li>)}
              </ul>
            </div>
            <TitleBlock art={art} />
          </div>
        </div>
      )}
    </div>
  );
}
