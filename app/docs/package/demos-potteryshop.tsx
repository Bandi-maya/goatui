"use client";

import * as React from "react";
import {
  PotteryshopMugsRow, PotteryshopPlatesRow, PotteryshopVasesRow, PotteryshopTeapotsRow, PotteryshopMakersRow, PotteryshopBandsRow, PotteryshopMarksRow, PotteryshopSetsRow, PotteryshopTilesRow, PotteryshopTicketsRow, PotteryshopDrillingRow, PotteryshopRequestsRow,
} from "@goatui/react";

export const POTTERYSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "potteryshop-mugs-row": () => <PotteryshopMugsRow sizes={[{ id: "a", label: "Small", mugs: 4 }, { id: "b", label: "Medium", mugs: 8 }, { id: "c", label: "Large", mugs: 5 }]} />,
  "potteryshop-plates-row": () => <PotteryshopPlatesRow stacks={[{ id: "a", label: "16 cm", plates: 6 }, { id: "b", label: "20 cm", plates: 8 }, { id: "c", label: "26 cm", plates: 5 }]} />,
  "potteryshop-vases-row": () => <PotteryshopVasesRow heights={[{ id: "a", label: "Under 20 cm", vases: 5 }, { id: "b", label: "20 to 30 cm", vases: 9 }, { id: "c", label: "Over 30 cm", vases: 3 }]} />,
  "potteryshop-teapots-row": () => <PotteryshopTeapotsRow matched={5} teapots={8} />,
  "potteryshop-makers-row": () => <PotteryshopMakersRow makers={[{ id: "a", label: "Ana", pieces: 12 }, { id: "b", label: "Raj", pieces: 9 }, { id: "c", label: "Kim", pieces: 5 }]} />,
  "potteryshop-bands-row": () => <PotteryshopBandsRow bands={[{ id: "a", label: "Under 20", pieces: 14 }, { id: "b", label: "20 to 40", pieces: 18 }, { id: "c", label: "40 to 80", pieces: 8 }, { id: "d", label: "Over 80", pieces: 2 }]} />,
  "potteryshop-marks-row": () => <PotteryshopMarksRow stamped={9} pieces={14} />,
  "potteryshop-sets-row": () => <PotteryshopSetsRow sets={[{ id: "a", label: "Dinner set", have: 4, of: 4 }, { id: "b", label: "Tea set", have: 5, of: 6 }]} />,
  "potteryshop-tiles-row": () => <PotteryshopTilesRow boxed={10} sheets={16} />,
  "potteryshop-tickets-row": () => <PotteryshopTicketsRow printed={12} pieces={20} />,
  "potteryshop-drilling-row": () => <PotteryshopDrillingRow drilled={6} planters={10} />,
  "potteryshop-requests-row": () => <PotteryshopRequestsRow kinds={[{ id: "a", label: "Custom colour", count: 5 }, { id: "b", label: "Repair", count: 4 }, { id: "c", label: "Name on piece", count: 2 }]} />,
};
