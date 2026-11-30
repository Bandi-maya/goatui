import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TentLoadRow } from "../src/components/tent-load-row";
import { TentSleepRow } from "../src/components/tent-sleep-row";
import { TentSeasonRow } from "../src/components/tent-season-row";
import { TentDaysRow } from "../src/components/tent-days-row";
import { TentKitRow } from "../src/components/tent-kit-row";
import { TentBagRow } from "../src/components/tent-bag-row";
import { TentStoveRow } from "../src/components/tent-stove-row";
import { TentWaterRow } from "../src/components/tent-water-row";
import { TentCleanRow } from "../src/components/tent-clean-row";
import { TentRepairRow } from "../src/components/tent-repair-row";
import { TentWarmRow } from "../src/components/tent-warm-row";
import { TentFleetRow } from "../src/components/tent-fleet-row";

const st = () => screen.getByRole("status").textContent;

describe("Tent family", () => {
  it("TentLoadRow shows its status", () => {
    render(<TentLoadRow people={2} limitGrams={3500} items={[{ id: "a", name: "Tent", grams: 2400 }, { id: "b", name: "Stove", grams: 600 }, { id: "c", name: "Sleeping bags", grams: 1800 }, { id: "d", name: "Cook set", grams: 1200 }]} />);
    expect(st()).toBe("6 kg total, 3 kg each for 2 people, under the 3.5 kg mark");
  });
  it("TentSleepRow shows its status", () => {
    render(<TentSleepRow name="Dome 4" sleeps={4} party={3} />);
    expect(st()).toBe("3 of 4 places used, 1 left");
  });
  it("TentSeasonRow shows its status", () => {
    render(<TentSeasonRow name="Ridge 3" rating={3} listed={2} />);
    expect(st()).toBe("Rated 3 of 4, trip lists 2, meets the rating");
  });
  it("TentDaysRow shows its status", () => {
    render(<TentDaysRow pickup="2026-07-10" returnDate="2026-07-15" dailyRate={12} />);
    expect(st()).toBe("5 days at $12.00, $60.00");
  });
  it("TentKitRow shows its status", () => {
    render(<TentKitRow pieces={[{ id: "a", name: "Pegs", out: 12, back: 10 }, { id: "b", name: "Pole sections", out: 4, back: 4 }, { id: "c", name: "Guy lines", out: 6 }]} />);
    expect(st()).toBe("2 of 3 pieces counted back, 2 short");
  });
  it("TentBagRow shows its status", () => {
    render(<TentBagRow defaultSelected="b" bags={[{ id: "a", name: "Summer 200", comfortC: 8, left: 6 }, { id: "b", name: "Three season", comfortC: 0, left: 2 }, { id: "c", name: "Winter 500", comfortC: -8, left: 0 }]} />);
    expect(st()).toBe("Three season, comfort 0 C");
  });
  it("TentStoveRow shows its status", () => {
    render(<TentStoveRow gramsLeft={230} fullGrams={450} gramsPerBoil={40} />);
    expect(st()).toBe("230 g left, about 5 boils at 40 g each");
  });
  it("TentWaterRow shows its status", () => {
    render(<TentWaterRow carriedLitres={10} listedLitres={8} />);
    expect(st()).toBe("10 L carried, 8 L listed, 2 L spare");
  });
  it("TentCleanRow shows its status", () => {
    render(<TentCleanRow defaultDone={["a", "c"]} steps={[{ id: "a", label: "Dry the fly" }, { id: "b", label: "Shake out the inner" }, { id: "c", label: "Wipe the poles" }, { id: "d", label: "Count the pegs" }]} />);
    expect(st()).toBe("2 of 4 steps done");
  });
  it("TentRepairRow shows its status", () => {
    render(<TentRepairRow jobs={[{ id: "a", part: "Door zip", date: "3 Jun", state: "open" }, { id: "b", part: "Pole sleeve", date: "11 Jun", state: "fixed" }, { id: "c", part: "Seam tape", date: "18 Jun", state: "open" }]} />);
    expect(st()).toBe("2 open, 1 fixed");
  });
  it("TentWarmRow shows its status", () => {
    render(<TentWarmRow comfortC={-2} nightLowC={-5} />);
    expect(st()).toBe("Comfort -2 C, night low -5 C, 3 C below comfort");
  });
  it("TentFleetRow shows its status", () => {
    render(<TentFleetRow sizes={[{ id: "a", name: "Dome 2", inCount: 3, outCount: 5, repairCount: 0 }, { id: "b", name: "Dome 4", inCount: 2, outCount: 3, repairCount: 1 }, { id: "c", name: "Family 6", inCount: 1, outCount: 1, repairCount: 0 }]} />);
    expect(st()).toBe("6 of 16 tents in, 9 out, 1 in repair");
  });
});
