import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { artworks, sizeLabel, type Artwork } from "@/lib/artworks";
import { ArtImage, ArtworkPanel, Status } from "@/components/Artwork";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Cleavarance Maxwell" },
      { name: "description", content: "Graphite and colour ballpoint hyperrealism drawings." },
      { property: "og:title", content: "Gallery — Cleavarance Maxwell" },
      { property: "og:description", content: "Graphite and colour ballpoint hyperrealism drawings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Gallery,
});

const tabs = ["Graphite", "Ballpoint"] as const;

function Gallery() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Graphite");
  const [open, setOpen] = useState<Artwork | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const list = artworks.filter((a) => a.medium === tab);

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-8 text-4xl">Gallery</h1>
      <div role="tablist" className="mb-10 flex gap-8 border-b border-border">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} data-status={tab === t ? "active" : undefined}
            onClick={() => setTab(t)}
            className="dimlink label -mb-px pb-3 text-muted-foreground hover:text-foreground aria-selected:text-foreground">
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a, i) => (
          <button key={a.id} onClick={() => setOpen(a)} className="fade-up group text-left" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="overflow-hidden border border-border transition-colors group-hover:border-line">
              <ArtImage art={a} />
            </div>
            <div className="label mt-3 flex justify-between gap-2">
              <span>{a.title}</span>
              <Status s={a.status} />
            </div>
            <p className="label mt-1 text-accent">{sizeLabel(a)} · {a.year}</p>
          </button>
        ))}
      </div>
      {open && <ArtworkPanel art={open} onClose={close} />}
    </main>
  );
}
