import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GarlandStemRow } from "../src/components/garland-stem-row";
import { GarlandBloomRow } from "../src/components/garland-bloom-row";
import { GarlandColdRow } from "../src/components/garland-cold-row";
import { GarlandPieceRow } from "../src/components/garland-piece-row";
import { GarlandPaletteRow } from "../src/components/garland-palette-row";
import { GarlandSeasonRow } from "../src/components/garland-season-row";
import { GarlandPriceRow } from "../src/components/garland-price-row";
import { GarlandCareRow } from "../src/components/garland-care-row";
import { GarlandRunRow } from "../src/components/garland-run-row";
import { GarlandTableRow } from "../src/components/garland-table-row";
import { GarlandTimeRow } from "../src/components/garland-time-row";
import { GarlandSwapRow } from "../src/components/garland-swap-row";

const st = () => screen.getByRole("status").textContent;

describe("Garland family", () => {
  it("GarlandStemRow shows its status", () => {
    render(<GarlandStemRow ordered={160} pieces={[{ id: "a", name: "Bridal bouquet", stems: 24, count: 1 }, { id: "b", name: "Bridesmaid posy", stems: 12, count: 4 }, { id: "c", name: "Centrepiece", stems: 8, count: 10 }]} />);
    expect(st()).toBe("Need 152 stems, 160 ordered, 8 spare");
  });
  it("GarlandBloomRow shows its status", () => {
    render(<GarlandBloomRow daysToEvent={4} daysToBloom={3} />);
    expect(st()).toBe("Full bloom in 3 days, event in 4 days, 1 day early");
  });
  it("GarlandColdRow shows its status", () => {
    render(<GarlandColdRow used={14} capacity={20} />);
    expect(st()).toBe("14 of 20 buckets used, 6 free");
  });
  it("GarlandPieceRow shows its status", () => {
    render(<GarlandPieceRow makes={[{ id: "a", name: "Bridal bouquet", count: 1, made: 1 }, { id: "b", name: "Bridesmaid posies", count: 4, made: 3 }, { id: "c", name: "Buttonholes", count: 10, made: 6 }]} />);
    expect(st()).toBe("10 of 15 pieces made");
  });
  it("GarlandPaletteRow shows its status", () => {
    render(<GarlandPaletteRow palette={["blush", "cream"]} stems={[{ id: "a", name: "Garden rose", colour: "blush" }, { id: "b", name: "Ranunculus", colour: "cream" }, { id: "c", name: "Delphinium", colour: "blue" }]} />);
    expect(st()).toBe("2 of 3 stems in the palette");
  });
  it("GarlandSeasonRow shows its status", () => {
    render(<GarlandSeasonRow name="Peony" months={[5, 6, 7]} eventMonth={6} />);
    expect(st()).toBe("Peony, event in Jun, in season");
  });
  it("GarlandPriceRow shows its status", () => {
    render(<GarlandPriceRow depositPct={30} lines={[{ id: "a", label: "Bridal bouquet", qty: 1, price: 180 }, { id: "b", label: "Bridesmaid posy", qty: 4, price: 45 }, { id: "c", label: "Centrepiece", qty: 10, price: 60 }]} />);
    expect(st()).toBe("Total $960.00, deposit 30%, $288.00 due now");
  });
  it("GarlandCareRow shows its status", () => {
    render(<GarlandCareRow hoursOut={3} limitHours={4} />);
    expect(st()).toBe("Out of water 3 h, limit 4 h, 1 h left");
  });
  it("GarlandRunRow shows its status", () => {
    render(<GarlandRunRow tables={10} runnerMetres={2.4} rollMetres={10} />);
    expect(st()).toBe("10 tables at 2.4 m need 24 m, 3 rolls of 10 m, 6 m spare");
  });
  it("GarlandTableRow shows its status", () => {
    render(<GarlandTableRow tables={[{ id: "a", name: "Table 1", centre: "tall" }, { id: "b", name: "Table 2", centre: "low" }, { id: "c", name: "Table 3", centre: "none" }]} />);
    expect(st()).toBe("2 of 3 tables have a centrepiece");
  });
  it("GarlandTimeRow shows its status", () => {
    render(<GarlandTimeRow accessAt={9} setupHours={3} ceremonyAt={13} />);
    expect(st()).toBe("Ready 12:00, ceremony 13:00, 1 h to spare");
  });
  it("GarlandSwapRow shows its status", () => {
    render(<GarlandSwapRow swaps={[{ id: "a", wanted: "Peony" }, { id: "b", wanted: "Lisianthus", offered: "Ranunculus" }, { id: "c", wanted: "Sweet pea" }]} />);
    expect(st()).toBe("1 of 3 flowers swapped");
  });
});
