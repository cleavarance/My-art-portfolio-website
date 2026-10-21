import { createFileRoute } from "@tanstack/react-router";
import artist from "@/assets/artist.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Cleavarance Maxwell" },
      { name: "description", content: "Self-taught hyperrealism artist and mechatronics engineering student." },
      { property: "og:title", content: "About — Cleavarance Maxwell" },
      { property: "og:description", content: "Self-taught hyperrealism artist and mechatronics engineering student." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-6 py-10 md:grid-cols-2 md:items-center">
      <img src={artist} alt="Cleavarance Maxwell drawing at his desk [PLACEHOLDER PHOTO]" loading="lazy" width={896} height={1152}
        className="fade-up w-full border border-border grayscale" />
      <div className="space-y-6">
        <p className="label text-accent">Artist statement</p>
        <h1 className="text-4xl">About</h1>
        <p className="leading-relaxed text-muted-foreground">
          I’m Cleavarance Maxwell, a self-taught hyperrealism artist working in graphite and colour ballpoint pen. I draw creative human figures, building each piece layer by layer until the details hold up. I’m drawn to human anatomy, nature, and spirituality. Studying mechatronics engineering shapes how I work: measured, patient, and obsessed with precision.
        </p>
      </div>
    </main>
  );
}
