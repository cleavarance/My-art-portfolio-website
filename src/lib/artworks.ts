import unspokenSorrow from "@/assets/graphite-unspoken-sorrow.jpg.asset.json";
import beautyInBlack from "@/assets/graphite-beauty-in-black.jpg.asset.json";
import bornToHoop from "@/assets/graphite-born-to-hoop.jpg.asset.json";
import ironReflections from "@/assets/graphite-iron-reflections.jpg.asset.json";
import coiledCrown from "@/assets/graphite-coiled-crown.jpg.asset.json";
import hungryGaze from "@/assets/graphite-hungry-gaze.jpg.asset.json";
import moonOfSixEyes from "@/assets/graphite-moon-of-six-eyes.jpg.asset.json";
import unfiltered from "@/assets/graphite-unfiltered.jpg.asset.json";
import weightOfTheMask from "@/assets/graphite-weight-of-the-mask.jpg.asset.json";
import ballpointJinx from "@/assets/ballpoint-jinx.jpg.asset.json";
import ballpointHisoka from "@/assets/ballpoint-hisoka.jpg.asset.json";
import ballpointFanArt from "@/assets/ballpoint-fan-art.jpg.asset.json";
import ballpointLuffy from "@/assets/ballpoint-luffy.jpg.asset.json";
import ballpointNezuko from "@/assets/ballpoint-nezuko.jpg.asset.json";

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
  { id: "g7", title: "Moon of Six Eyes — Fan Art, Demon Slayer", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "SOLD", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 30"], image: moonOfSixEyes.url },
  { id: "g8", title: "Unfiltered — Portrait of Megan Fox", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "SOLD", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 23"], image: unfiltered.url },
  { id: "g9", title: "Weight of the Mask — Fan Art, Spider Verse", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 25"], image: weightOfTheMask.url },
  { id: "b1", title: "Laughing at Chaos — Fan Art, Jinx", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 8"], image: ballpointJinx.url },
  { id: "b2", title: "Queen of Hearts — Fan Art, Hisoka", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 10"], image: ballpointHisoka.url },
  { id: "b3", title: "Fan Art", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 5"], image: ballpointFanArt.url },
  { id: "b4", title: "Straw Hat Rising — Fan Art, Monkey D. Luffy", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 9"], image: ballpointLuffy.url },
  { id: "b5", title: "Pink Fang — Fan Art, Nezuko", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 7"], image: ballpointNezuko.url },
];

export const sizeLabel = (a: Artwork) => `${a.width} x ${a.height} cm`;

export const contact = {
  email: "cleavarancemaxwellsimiyu@gmail.com",
  instagram: "c.l.e.v.o",
  whatsapp: "+254713354552",
};
