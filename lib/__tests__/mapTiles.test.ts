import { describe, it, expect } from "vitest";
import { MAP_TILES } from "../mapTiles";

describe("MAP_TILES", () => {
  it("uses the exact tile address OpenStreetMap asks for, which needs no key", () => {
    expect(MAP_TILES.url).toBe(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    );
  });

  it("credits OpenStreetMap with a link to its licence", () => {
    expect(MAP_TILES.attribution).toContain("OpenStreetMap");
    expect(MAP_TILES.attribution).toContain(
      "https://www.openstreetmap.org/copyright",
    );
  });
});
