"use client";

import * as React from "react";
import {
  TentLoadRow, TentSleepRow, TentSeasonRow, TentDaysRow, TentKitRow, TentBagRow, TentStoveRow, TentWaterRow, TentCleanRow, TentRepairRow, TentWarmRow, TentFleetRow,
} from "@goatui/react";

export const TENT_DEMOS: Record<string, () => React.ReactElement> = {
  "tent-load-row": () => <TentLoadRow people={2} limitGrams={3500} items={[{ id: "a", name: "Tent", grams: 2400 }, { id: "b", name: "Stove", grams: 600 }, { id: "c", name: "Sleeping bags", grams: 1800 }, { id: "d", name: "Cook set", grams: 1200 }]} />,
  "tent-sleep-row": () => <TentSleepRow name="Dome 4" sleeps={4} party={3} />,
  "tent-season-row": () => <TentSeasonRow name="Ridge 3" rating={3} listed={2} />,
  "tent-days-row": () => <TentDaysRow pickup="2026-07-10" returnDate="2026-07-15" dailyRate={12} />,
  "tent-kit-row": () => <TentKitRow pieces={[{ id: "a", name: "Pegs", out: 12, back: 10 }, { id: "b", name: "Pole sections", out: 4, back: 4 }, { id: "c", name: "Guy lines", out: 6 }]} />,
  "tent-bag-row": () => <TentBagRow defaultSelected="b" bags={[{ id: "a", name: "Summer 200", comfortC: 8, left: 6 }, { id: "b", name: "Three season", comfortC: 0, left: 2 }, { id: "c", name: "Winter 500", comfortC: -8, left: 0 }]} />,
  "tent-stove-row": () => <TentStoveRow gramsLeft={230} fullGrams={450} gramsPerBoil={40} />,
  "tent-water-row": () => <TentWaterRow carriedLitres={10} listedLitres={8} />,
  "tent-clean-row": () => <TentCleanRow defaultDone={["a", "c"]} steps={[{ id: "a", label: "Dry the fly" }, { id: "b", label: "Shake out the inner" }, { id: "c", label: "Wipe the poles" }, { id: "d", label: "Count the pegs" }]} />,
  "tent-repair-row": () => <TentRepairRow jobs={[{ id: "a", part: "Door zip", date: "3 Jun", state: "open" }, { id: "b", part: "Pole sleeve", date: "11 Jun", state: "fixed" }, { id: "c", part: "Seam tape", date: "18 Jun", state: "open" }]} />,
  "tent-warm-row": () => <TentWarmRow comfortC={-2} nightLowC={-5} />,
  "tent-fleet-row": () => <TentFleetRow sizes={[{ id: "a", name: "Dome 2", inCount: 3, outCount: 5, repairCount: 0 }, { id: "b", name: "Dome 4", inCount: 2, outCount: 3, repairCount: 1 }, { id: "c", name: "Family 6", inCount: 1, outCount: 1, repairCount: 0 }]} />,
};
