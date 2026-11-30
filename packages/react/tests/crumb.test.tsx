import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CrumbShelfRow } from "../src/components/crumb-shelf-row";
import { CrumbRatioRow } from "../src/components/crumb-ratio-row";
import { CrumbWeightRow } from "../src/components/crumb-weight-row";
import { CrumbSellByRow } from "../src/components/crumb-sell-by-row";
import { CrumbAllergenRow } from "../src/components/crumb-allergen-row";
import { CrumbStandingRow } from "../src/components/crumb-standing-row";
import { CrumbOvenRow } from "../src/components/crumb-oven-row";
import { CrumbTillRow } from "../src/components/crumb-till-row";
import { CrumbWasteRow } from "../src/components/crumb-waste-row";
import { CrumbPlanRow } from "../src/components/crumb-plan-row";
import { CrumbRotaRow } from "../src/components/crumb-rota-row";
import { CrumbRunRow } from "../src/components/crumb-run-row";

const st = () => screen.getByRole("status").textContent;

describe("Crumb family", () => {
  it("CrumbShelfRow words the shelf", () => {
    render(<CrumbShelfRow items={[{ id: "a", name: "Sourdough", baked: 40, left: 12 }, { id: "b", name: "Rye", baked: 24, left: 4 }, { id: "c", name: "Baguette", baked: 30, left: 0 }]} />);
    expect(st()).toBe("2 of 3 types on the shelf");
    expect(screen.getByText("12 of 40 left")).toBeTruthy();
    expect(screen.getByText("Nearly gone, 4 of 24 left")).toBeTruthy();
    expect(screen.getByText("Sold out")).toBeTruthy();
  });
  it("CrumbRatioRow works percents of the flour", () => {
    render(<CrumbRatioRow baseId="f" ingredients={[{ id: "f", name: "Flour", grams: 1000 }, { id: "w", name: "Water", grams: 700 }, { id: "t", name: "Salt", grams: 20 }]} />);
    expect(screen.getByText("700 g, 70%")).toBeTruthy();
    expect(screen.getByText("20 g, 2%")).toBeTruthy();
    expect(st()).toBe("Total 1720 g, 3 ingredients");
  });
  it("CrumbWeightRow words within and past the tolerance", () => {
    const { rerender } = render(<CrumbWeightRow loaf="Loaf" stated={800} actual={812} tolerance={20} />);
    expect(st()).toBe("812 g, 12 g over the stated 800 g, within 20 g");
    rerender(<CrumbWeightRow loaf="Loaf" stated={800} actual={780} tolerance={20} />);
    expect(st()).toBe("780 g, 20 g under the stated 800 g, within 20 g");
    rerender(<CrumbWeightRow loaf="Loaf" stated={800} actual={835} tolerance={20} />);
    expect(st()).toBe("835 g, past the 20 g tolerance of the stated 800 g");
    rerender(<CrumbWeightRow loaf="Loaf" stated={800} actual={800} tolerance={20} />);
    expect(st()).toBe("800 g, as stated");
  });
  it("CrumbSellByRow words age", () => {
    const { rerender } = render(<CrumbSellByRow name="Batard" daysOld={0} freshDays={1} markdownPct={30} />);
    expect(st()).toBe("Baked today, full price");
    rerender(<CrumbSellByRow name="Batard" daysOld={1} freshDays={1} markdownPct={30} />);
    expect(st()).toBe("Day 1, full price");
    rerender(<CrumbSellByRow name="Batard" daysOld={2} freshDays={1} markdownPct={30} />);
    expect(st()).toBe("2 days old, 30% off");
  });
  it("CrumbAllergenRow counts breads free of all", () => {
    render(<CrumbAllergenRow allergens={["Gluten", "Milk"]} items={[{ id: "a", name: "Sourdough", levels: ["contains", "free"] }, { id: "b", name: "Rice loaf", levels: ["free", "free"] }]} />);
    expect(st()).toBe("1 of 2 breads free of all listed");
    expect(screen.getAllByText("Contains").length).toBe(1);
  });
  it("CrumbStandingRow adds active orders", () => {
    render(<CrumbStandingRow orders={[{ id: "a", customer: "Cafe", loaves: 20, days: "Mon" }, { id: "b", customer: "Deli", loaves: 1, days: "Daily" }, { id: "c", customer: "School", loaves: 30, days: "Tue", paused: true }]} />);
    expect(st()).toBe("2 active standing orders, 21 loaves a delivery");
    expect(screen.getByText("Paused")).toBeTruthy();
    expect(screen.getByText("1 loaf")).toBeTruthy();
  });
  it("CrumbOvenRow counts empty decks", () => {
    render(<CrumbOvenRow decks={[{ id: "a", name: "Deck 1", state: "baking", item: "Sourdough", minutesLeft: 18 }, { id: "b", name: "Deck 2", state: "empty" }]} />);
    expect(st()).toBe("1 of 2 decks empty");
    expect(screen.getByText("Baking, 18 min left")).toBeTruthy();
  });
  it("CrumbTillRow totals the till", () => {
    render(<CrumbTillRow counts={[{ id: "a", label: "1 dollar coin", value: 1, count: 12 }, { id: "b", label: "5 dollar note", value: 5, count: 9 }]} />);
    expect(st()).toBe("Till holds $57.00, 21 pieces");
  });
  it("CrumbWasteRow words the close", () => {
    const { rerender } = render(<CrumbWasteRow baked={42} sold={36} donated={4} binned={2} />);
    expect(st()).toBe("42 baked, 36 sold, 4 given away, 2 thrown away");
    rerender(<CrumbWasteRow baked={42} sold={30} donated={4} binned={2} />);
    expect(st()).toBe("42 baked, 30 sold, 4 given away, 2 thrown away, 6 loaves not accounted for");
  });
  it("CrumbPlanRow works trays", () => {
    render(<CrumbPlanRow perTray={24} items={[{ id: "a", name: "Rolls", count: 84 }, { id: "b", name: "Baguettes", count: 30 }]} />);
    expect(screen.getByText("84 pieces, 4 trays")).toBeTruthy();
    expect(st()).toBe("2 breads, 6 trays of 24");
  });
  it("CrumbRotaRow counts covered days", () => {
    render(<CrumbRotaRow shifts={[{ id: "a", day: "Mon", baker: "Aiko", start: "04:00", end: "11:00" }, { id: "b", day: "Wed" }]} />);
    expect(st()).toBe("1 of 2 days covered");
    expect(screen.getByText("Aiko, 04:00 to 11:00")).toBeTruthy();
    expect(screen.getByText("Nobody on")).toBeTruthy();
  });
  it("CrumbRunRow names the next stop", () => {
    render(<CrumbRunRow stops={[{ id: "a", name: "Deli", eta: "06:50", state: "done" }, { id: "b", name: "Corner Cafe", eta: "07:20", state: "next" }, { id: "c", name: "School", eta: "07:50", state: "later" }]} />);
    expect(st()).toBe("1 of 3 stops done, next Corner Cafe 07:20");
  });
});
