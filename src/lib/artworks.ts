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
  { id: "g7", title: "Moon of Six Eyes — Fan Art, Demon Slayer", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "SOLD", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 30"], image: "/Graphite/graphite-moon-of-six-eyes.jpg.jpg" },
  { id: "g2", title: "Beauty in Black", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 26"], image: "/Graphite/graphite-beauty-in-black.jpg.jpg" },
  { id: "g8", title: "Unfiltered — Portrait of Megan Fox", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "SOLD", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 23"], image: "/Graphite/graphite-unfiltered.jpg.jpg" },
  { id: "g6", title: "Hungry Gaze — Portrait of Penny Wise", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 27"], image: "/Graphite/graphite-hungry-gaze.jpg.jpg" },
  { id: "g5", title: "Coiled Crown", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 21"], image: "/Graphite/graphite-coiled-crown.jpg.jpg" },
  { id: "g4", title: "Iron Reflections — Portrait of Iron Man", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 28"], image: "/Graphite/graphite-iron-reflections.jpg.jpg" },
  { id: "g3", title: "Born to Hoop — Portrait of LaMello Ball", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 22"], image: "/Graphite/graphite-born-to-hoop.jpg.jpg" },
  { id: "g9", title: "Weight of the Mask — Fan Art, Spider Verse", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 25"], image: "/Graphite/graphite-weight-of-the-mask.jpg.jpg" },
  { id: "g1", title: "Unspoken Sorrow", medium: "Graphite", width: 21, height: 29.7, year: 2024, status: "AVAILABLE", materials: ["Pencils: 2H, 2B, 6B, 8B, 10B", "Paper: JK COPIER 80 GSM", "Hours: 24"], image: "/Graphite/graphite-unspoken-sorrow.jpg.jpg" },
  { id: "b5", title: "Pink Fang — Fan Art, Nezuko", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 7"], image: "/ballpoint/ballpoint-nezuko.jpg.jpg" },
  { id: "b4", title: "Straw Hat Rising — Fan Art, Monkey D. Luffy", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 9"], image: "/ballpoint/ballpoint-luffy.jpg.jpg" },
  { id: "b3", title: "Fan Art", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 5"], image: "/ballpoint/ballpoint-fan-art.jpg.jpg" },
  { id: "b2", title: "Queen of Hearts — Fan Art, Hisoka", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 10"], image: "/ballpoint/ballpoint-hisoka.jpg.jpg" },
  { id: "b1", title: "Laughing at Chaos — Fan Art, Jinx", medium: "Ballpoint", width: 13.2, height: 21.2, year: 2025, status: "AVAILABLE", materials: ["Pen: Bic multicolored ballpoint", "Paper: Sketch pad", "Hours: 8"], image: "/ballpoint/ballpoint-jinx.jpg.jpg" },
];

export const sizeLabel = (a: Artwork) => `${a.width} x ${a.height} cm`;

export const contact = {
  email: "cleavarancemaxwellsimiyu@gmail.com",
  instagram: "c.l.e.v.o",
  whatsapp: "+254713354552",
};
