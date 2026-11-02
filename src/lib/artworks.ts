import unspokenSorrow from "@/assets/graphite-unspoken-sorrow.jpg.asset.json";
import beautyInBlack from "@/assets/graphite-beauty-in-black.jpg.asset.json";
import bornToHoop from "@/assets/graphite-born-to-hoop.jpg.asset.json";
import ironReflections from "@/assets/graphite-iron-reflections.jpg.asset.json";
import coiledCrown from "@/assets/graphite-coiled-crown.jpg.asset.json";
import hungryGaze from "@/assets/graphite-hungry-gaze.jpg.asset.json";
import moonOfSixEyes from "@/assets/graphite-moon-of-six-eyes.jpg.asset.json";
import unfiltered from "@/assets/graphite-unfiltered.jpg.asset.json";
import weightOfTheMask from "@/assets/graphite-weight-of-the-mask.jpg.asset.json";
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

// Edit titles, sizes, years, status and materials here.
export const artworks: Artwork[] = [
  { id: "g1", title: "Unspoken Sorrow", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 24"], image: unspokenSorrow.url },
  { id: "g2", title: "Beauty in Black", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 26"], image: beautyInBlack.url },
  { id: "g3", title: "Born to Hoop — Portrait of LaMello Ball", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 22"], image: bornToHoop.url },
  { id: "g4", title: "Iron Reflections — Portrait of Iron Man", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 28"], image: ironReflections.url },
  { id: "g5", title: "Coiled Crown", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 21"], image: coiledCrown.url },
  { id: "g6", title: "Hungry Gaze — Portrait of Penny Wise", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 27"], image: hungryGaze.url },
  { id: "g7", title: "Moon of Six Eyes — Fan Art, Demon Slayer", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 30"], image: moonOfSixEyes.url },
  { id: "g8", title: "Unfiltered — Portrait of Megan Fox", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 23"], image: unfiltered.url },
  { id: "g9", title: "Weight of the Mask — Fan Art, Spider Verse", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "SOLD", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 25"], image: weightOfTheMask.url },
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
