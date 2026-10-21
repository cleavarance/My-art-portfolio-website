import { createFileRoute } from "@tanstack/react-router";
import { ProcessComparison } from "@/components/ProcessComparison";
import { MechanicalDivider } from "@/components/MechanicalDivider";
import sketch from "@/assets/process-sketch.jpg";
import shading from "@/assets/process-shading.jpg";
import final from "@/assets/process-final.jpg";

export const Route = createFileRoute("/process")({
  head: () => ({ meta: [
    { title: "Process — Cleavarance Maxwell" },
    { name: "description", content: "From initial sketch to finished graphite drawing: work-in-progress studies by Cleavarance Maxwell." },
    { property: "og:title", content: "Process — Cleavarance Maxwell" },
    { property: "og:description", content: "Explore work-in-progress studies and a sketch-to-final portrait comparison." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Process,
});

const stages = [
  { image: sketch, title: "01 · Construction", alt: "Faint pencil outline of a portrait" },
  { image: shading, title: "02 · Building tone", alt: "Partially shaded graphite portrait" },
  { image: final, title: "03 · Final detail", alt: "Completed detailed graphite portrait" },
];

function Process() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="mb-8 text-4xl">Process</h1>
      <section aria-labelledby="progress-heading">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4">
          <h2 id="progress-heading" className="text-2xl">Work in progress</h2>
          <p className="label text-muted-foreground">Placeholder photographs</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {stages.map((stage) => (
            <figure key={stage.title}>
              <img src={stage.image} alt={`${stage.alt} — placeholder artwork`} width={512} height={1024} loading="lazy" className="block w-full border border-border" />
              <figcaption className="label mt-3 text-accent">{stage.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section aria-labelledby="comparison-heading" className="relative mt-16 border-t border-border pt-8">
        <MechanicalDivider />
        <h2 id="comparison-heading" className="mb-8 text-3xl">Sketch to final</h2>
        <ProcessComparison />
      </section>
    </main>
  );
}