import { createFileRoute } from "@tanstack/react-router";
import studio from "@/assets/studio-work-in-progress.jpg.asset.json";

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
      <img src={studio.url} alt="Work in progress: a graphite drawing of hands surrounding a globe, beside a pencil case and art tools" loading="lazy" width={1920} height={1690}
        className="fade-up w-full border border-border grayscale" />
      <div className="space-y-6">
        <p className="label text-accent">Artist statement</p>
        <h1 className="text-4xl">About</h1>
        <p className="leading-relaxed text-muted-foreground">
          I’m Cleavarance Maxwell, a self-taught artist from Kenya working in graphite, charcoal and colour ballpoint pen. I build each portrait layer by layer, from the first light tones to the final highlights, until the detail holds up close. My subjects are people first, from quiet portraits to characters from anime and film, and I’m drawn to anatomy, texture and emotion. Studying mechatronics engineering shapes how I work: measured, patient, and precise. Commissions are open, feel free to get in touch
.
        </p>
      </div>
    </main>
  );
}
