import { describe, expect, it } from "vitest";
import { artworks, sizeLabel } from "@/lib/artworks";

const graphite = artworks.filter((a) => a.medium === "Graphite");
const ballpoint = artworks.filter((a) => a.medium === "Ballpoint");

describe("graphite artworks", () => {
  it("has the nine drawings the artist supplied", () => {
    expect(graphite).toHaveLength(9);
    expect(graphite.map((a) => a.title.toLowerCase())).toEqual([
      "unspoken sorrow",
      "beauty in black",
      "born to hoop — portrait of lamello ball",
      "iron reflections — portrait of iron man",
      "coiled crown",
      "hungry gaze — portrait of penny wise",
      "moon of six eyes — fan art, demon slayer",
      "unfiltered — portrait of megan fox",
      "weight of the mask — fan art, spider verse",
    ]);
  });

  it("marks Moon of Six Eyes and Unfiltered as sold, everything else available", () => {
    expect(graphite.filter((a) => a.status === "SOLD").map((a) => a.id)).toEqual(["g7", "g8"]);
    expect(graphite.filter((a) => a.status === "AVAILABLE")).toHaveLength(7);
  });

  it("carries the shared drawing details on every piece", () => {
    for (const a of graphite) {
      expect(a.year).toBe(2024);
      expect(sizeLabel(a)).toBe("21 x 29.7 cm");
      expect(a.materials).toContain("Pencils: 2H, 2B, 6B, 8B, 10B");
      expect(a.materials).toContain("Paper: JK COPIER 80 GSM");
      expect(Number(a.materials.find((m) => m.startsWith("Hours"))!.split(": ")[1])).toBeGreaterThanOrEqual(20);
      expect(Number(a.materials.find((m) => m.startsWith("Hours"))!.split(": ")[1])).toBeLessThanOrEqual(30);
      expect(a.image).toBeTruthy();
      expect(a.placeholder).toBeUndefined();
    }
    expect(new Set(graphite.map((a) => a.materials.find((m) => m.startsWith("Hours"))))).toHaveLength(9);
  });
});

describe("ballpoint artworks", () => {
  it("has the five drawings the artist supplied", () => {
    expect(ballpoint).toHaveLength(5);
    expect(ballpoint.map((a) => a.title.toLowerCase())).toEqual([
      "laughing at chaos — fan art, jinx",
      "queen of hearts — fan art, hisoka",
      "fan art",
      "straw hat rising — fan art, monkey d. luffy",
      "pink fang — fan art, nezuko",
    ]);
  });

  it("carries the shared drawing details on every piece", () => {
    for (const a of ballpoint) {
      expect(a.year).toBe(2025);
      expect(a.status).toBe("AVAILABLE");
      expect(sizeLabel(a)).toBe("13.2 x 21.2 cm");
      expect(a.materials).toContain("Pen: Bic multicolored ballpoint");
      expect(a.materials).toContain("Paper: Sketch pad");
      expect(Number(a.materials.find((m) => m.startsWith("Hours"))!.split(": ")[1])).toBeGreaterThanOrEqual(5);
      expect(Number(a.materials.find((m) => m.startsWith("Hours"))!.split(": ")[1])).toBeLessThanOrEqual(10);
      expect(a.image).toBeTruthy();
      expect(a.placeholder).toBeUndefined();
    }
    expect(new Set(ballpoint.map((a) => a.materials.find((m) => m.startsWith("Hours"))))).toHaveLength(5);
  });
});
