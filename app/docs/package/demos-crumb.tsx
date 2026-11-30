"use client";

import * as React from "react";
import {
  CrumbShelfRow, CrumbRatioRow, CrumbWeightRow, CrumbSellByRow, CrumbAllergenRow, CrumbStandingRow, CrumbOvenRow, CrumbTillRow, CrumbWasteRow, CrumbPlanRow, CrumbRotaRow, CrumbRunRow,
} from "@goatui/react";

export const CRUMB_DEMOS: Record<string, () => React.ReactElement> = {
  "crumb-shelf-row": () => <CrumbShelfRow items={[{ id: "a", name: "Sourdough", baked: 40, left: 12 }, { id: "b", name: "Rye", baked: 24, left: 4 }, { id: "c", name: "Baguette", baked: 30, left: 0 }]} />,
  "crumb-ratio-row": () => <CrumbRatioRow baseId="f" ingredients={[{ id: "f", name: "Flour", grams: 1000 }, { id: "w", name: "Water", grams: 700 }, { id: "s", name: "Starter", grams: 150 }, { id: "t", name: "Salt", grams: 20 }]} />,
  "crumb-weight-row": () => <CrumbWeightRow loaf="Country loaf" stated={800} actual={812} tolerance={20} />,
  "crumb-sell-by-row": () => <CrumbSellByRow name="Seeded batard" daysOld={2} freshDays={1} markdownPct={30} />,
  "crumb-allergen-row": () => <CrumbAllergenRow allergens={["Gluten", "Milk", "Sesame"]} items={[{ id: "a", name: "Sourdough", levels: ["contains", "free", "free"] }, { id: "b", name: "Brioche", levels: ["contains", "contains", "may"] }, { id: "c", name: "Rice loaf", levels: ["free", "free", "free"] }]} />,
  "crumb-standing-row": () => <CrumbStandingRow orders={[{ id: "a", customer: "Corner Cafe", loaves: 20, days: "Mon, Wed, Fri" }, { id: "b", customer: "Harbour Deli", loaves: 12, days: "Daily" }, { id: "c", customer: "School kitchen", loaves: 30, days: "Tue, Thu", paused: true }]} />,
  "crumb-oven-row": () => <CrumbOvenRow decks={[{ id: "a", name: "Deck 1", state: "baking", item: "Sourdough", minutesLeft: 18 }, { id: "b", name: "Deck 2", state: "resting", item: "Rolls" }, { id: "c", name: "Deck 3", state: "empty" }]} />,
  "crumb-till-row": () => <CrumbTillRow counts={[{ id: "a", label: "1 dollar coin", value: 1, count: 12 }, { id: "b", label: "5 dollar note", value: 5, count: 9 }, { id: "c", label: "10 dollar note", value: 10, count: 3 }]} />,
  "crumb-waste-row": () => <CrumbWasteRow baked={42} sold={36} donated={4} binned={2} />,
  "crumb-plan-row": () => <CrumbPlanRow perTray={24} items={[{ id: "a", name: "Rolls", count: 84 }, { id: "b", name: "Baguettes", count: 30 }, { id: "c", name: "Sourdough", count: 40 }]} />,
  "crumb-rota-row": () => <CrumbRotaRow shifts={[{ id: "a", day: "Mon", baker: "Aiko", start: "04:00", end: "11:00" }, { id: "b", day: "Tue", baker: "Tomas", start: "04:00", end: "11:00" }, { id: "c", day: "Wed" }]} />,
  "crumb-run-row": () => <CrumbRunRow stops={[{ id: "a", name: "Harbour Deli", eta: "06:50", state: "done" }, { id: "b", name: "Corner Cafe", eta: "07:20", state: "next" }, { id: "c", name: "School kitchen", eta: "07:50", state: "later" }]} />,
};
