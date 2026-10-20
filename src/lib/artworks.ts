import g1 from "@/assets/graphite-1.jpg";
import g2 from "@/assets/graphite-2.jpg";
import b1 from "@/assets/ballpoint-1.jpg";

export type Artwork = {
  id: string;
  title: string;
  medium: "Graphite" | "Ballpoint";
  width: number; // cm
  height: number; // cm
  year: number;
  status: "AVAILABLE" | "SOLD";
  materials: string[];
  image: string | null; // null = grayscale placeholder
  placeholder?: boolean;
};

// PLACEHOLDER DATA — edit titles, sizes, years, status and materials here.
export const artworks: Artwork[] = [
  { id: "g1", title: "Rooted [PLACEHOLDER]", medium: "Graphite", width: 29.7, height: 42, year: 2025, status: "AVAILABLE", materials: ["Pencils: 2H, HB, 2B, 4B, 8B", "Paper: Bristol smooth 250gsm", "Hours: 60"], image: g1 },
  { id: "g2", title: "Devotion [PLACEHOLDER]", medium: "Graphite", width: 29.7, height: 42, year: 2025, status: "SOLD", materials: ["Pencils: H, HB, 2B, 6B", "Paper: Bristol smooth 250gsm", "Hours: 45"], image: g2 },
  { id: "g3", title: "Untitled III [PLACEHOLDER]", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: [TBD]", "Paper: [TBD]", "Hours: [TBD]"], image: null, placeholder: true },
  { id: "g4", title: "Untitled IV [PLACEHOLDER]", medium: "Graphite", width: 42, height: 59.4, year: 2024, status: "SOLD", materials: ["Pencils: [TBD]", "Paper: [TBD]", "Hours: [TBD]"], image: null, placeholder: true },
  { id: "g5", title: "Untitled V [PLACEHOLDER]", medium: "Graphite", width: 29.7, height: 42, year: 2023, status: "AVAILABLE", materials: ["Pencils: [TBD]", "Paper: [TBD]", "Hours: [TBD]"], image: null, placeholder: true },
  { id: "g6", title: "Untitled VI [PLACEHOLDER]", medium: "Graphite", width: 21, height: 29.7, year: 2023, status: "SOLD", materials: ["Pencils: [TBD]", "Paper: [TBD]", "Hours: [TBD]"], image: null, placeholder: true },
  { id: "b1", title: "Iris [PLACEHOLDER]", medium: "Ballpoint", width: 21, height: 29.7, year: 2025, status: "AVAILABLE", materials: ["Pens: blue, red, black ballpoint", "Paper: Bristol smooth 250gsm", "Hours: 30"], image: b1 },
  { id: "b2", title: "Untitled B2 [PLACEHOLDER]", medium: "Ballpoint", width: 21, height: 29.7, year: 2024, status: "SOLD", materials: ["Pens: [TBD]", "Paper: [TBD]", "Hours: [TBD]"], image: null, placeholder: true },
  { id: "b3", title: "Untitled B3 [PLACEHOLDER]", medium: "Ballpoint", width: 29.7, height: 42, year: 2024, status: "AVAILABLE", materials: ["Pens: [TBD]", "Paper: [TBD]", "Hours: [TBD]"], image: null, placeholder: true },
];

export const sizeLabel = (a: Artwork) => `${a.width} x ${a.height} cm`;

export const contact = {
  email: "cleavarancemaxwellsimiyu@gmail.com",
  instagram: "c.l.e.v.o",
  whatsapp: "+254713354552",
};
