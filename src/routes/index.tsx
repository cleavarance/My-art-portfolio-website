import { createFileRoute, Link } from "@tanstack/react-router";
import { artworks } from "@/lib/artworks";
import { Dimensioned, TitleBlock } from "@/components/Artwork";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cleavarance Maxwell — Hyperrealism Graphite Artist" },
      { name: "description", content: "Hyperrealistic graphite and colour ballpoint drawings by Cleavarance Maxwell." },
      { property: "og:title", content: "Cleavarance Maxwell — Hyperrealism Graphite Artist" },
      { property: "og:description", content: "Hyperrealistic graphite and colour ballpoint drawings by Cleavarance Maxwell." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const art = artworks[0];
  if (!art) return null;
  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-6 py-10 lg:grid-cols-[1fr_20rem] lg:items-end">
      <div className="fade-up mx-auto w-full max-w-lg">
        <Dimensioned art={art} eager />
      </div>
      <div className="space-y-8">
        <h1 className="text-4xl leading-tight sm:text-5xl">Drawn to the last detail.</h1>
        <p className="text-sm text-muted-foreground">Hyperrealism in graphite and colour ballpoint, measured and built layer by layer.</p>
        <Link to="/gallery" className="label inline-block border border-line px-5 py-3 hover:border-foreground">
          View gallery →
        </Link>
        <TitleBlock art={art} />
      </div>
    </main>
  );
}
