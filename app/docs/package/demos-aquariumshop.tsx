"use client";

import * as React from "react";
import {
  AquariumshopQuarantineRow, AquariumshopArrivalsRow, AquariumshopDeadcountRow, AquariumshopDueRow, AquariumshopReservedRow, AquariumshopPlantsRow, AquariumshopStampsRow, AquariumshopBaggedRow, AquariumshopTankwallRow, AquariumshopSplitRow, AquariumshopBagsRow, AquariumshopSoldRow,
} from "@goatui/react";

export const AQUARIUMSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "aquariumshop-quarantine-row": () => <AquariumshopQuarantineRow days={9} minimum={14} />,
  "aquariumshop-arrivals-row": () => <AquariumshopArrivalsRow boxes={[{ id: "a", label: "Box 1", checked: true }, { id: "b", label: "Box 2", checked: true }, { id: "c", label: "Box 3", checked: false }]} />,
  "aquariumshop-deadcount-row": () => <AquariumshopDeadcountRow lost={2} sent={40} />,
  "aquariumshop-due-row": () => <AquariumshopDueRow days={[{ id: "a", label: "Tue", boxes: 2 }, { id: "b", label: "Thu", boxes: 3 }, { id: "c", label: "Sat", boxes: 1 }]} />,
  "aquariumshop-reserved-row": () => <AquariumshopReservedRow fish={[{ id: "a", label: "Angelfish", days: 6 }, { id: "b", label: "Corydoras", days: 3 }, { id: "c", label: "Shrimp", days: 1 }]} />,
  "aquariumshop-plants-row": () => <AquariumshopPlantsRow types={[{ id: "a", label: "Java fern", bunches: 9 }, { id: "b", label: "Anubias", bunches: 5 }, { id: "c", label: "Moss", bunches: 4 }]} />,
  "aquariumshop-stamps-row": () => <AquariumshopStampsRow stamps={7} />,
  "aquariumshop-bagged-row": () => <AquariumshopBaggedRow minutes={25} limit={60} />,
  "aquariumshop-tankwall-row": () => <AquariumshopTankwallRow tanks={[{ id: "a", label: "A1", state: "stocked" }, { id: "b", label: "A2", state: "stocked" }, { id: "c", label: "A3", state: "empty" }, { id: "d", label: "B1", state: "stocked" }, { id: "e", label: "B2", state: "empty" }, { id: "f", label: "B3", state: "cleaning" }]} />,
  "aquariumshop-split-row": () => <AquariumshopSplitRow fresh={18} marine={6} />,
  "aquariumshop-bags-row": () => <AquariumshopBagsRow bags={[{ id: "a", label: "Bag 1", fish: 6 }, { id: "b", label: "Bag 2", fish: 5 }, { id: "c", label: "Bag 3", fish: 3 }]} />,
  "aquariumshop-sold-row": () => <AquariumshopSoldRow days={[{ id: "a", label: "Wed", sold: 9 }, { id: "b", label: "Thu", sold: 12 }, { id: "c", label: "Fri", sold: 15 }, { id: "d", label: "Sat", sold: 26 }]} />,
};
