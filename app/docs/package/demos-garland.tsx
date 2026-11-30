"use client";

import * as React from "react";
import {
  GarlandStemRow, GarlandBloomRow, GarlandColdRow, GarlandPieceRow, GarlandPaletteRow, GarlandSeasonRow, GarlandPriceRow, GarlandCareRow, GarlandRunRow, GarlandTableRow, GarlandTimeRow, GarlandSwapRow,
} from "@goatui/react";

export const GARLAND_DEMOS: Record<string, () => React.ReactElement> = {
  "garland-stem-row": () => <GarlandStemRow ordered={160} pieces={[{ id: "a", name: "Bridal bouquet", stems: 24, count: 1 }, { id: "b", name: "Bridesmaid posy", stems: 12, count: 4 }, { id: "c", name: "Centrepiece", stems: 8, count: 10 }]} />,
  "garland-bloom-row": () => <GarlandBloomRow daysToEvent={4} daysToBloom={3} />,
  "garland-cold-row": () => <GarlandColdRow used={14} capacity={20} />,
  "garland-piece-row": () => <GarlandPieceRow makes={[{ id: "a", name: "Bridal bouquet", count: 1, made: 1 }, { id: "b", name: "Bridesmaid posies", count: 4, made: 3 }, { id: "c", name: "Buttonholes", count: 10, made: 6 }]} />,
  "garland-palette-row": () => <GarlandPaletteRow palette={["blush", "cream"]} stems={[{ id: "a", name: "Garden rose", colour: "blush" }, { id: "b", name: "Ranunculus", colour: "cream" }, { id: "c", name: "Delphinium", colour: "blue" }]} />,
  "garland-season-row": () => <GarlandSeasonRow name="Peony" months={[5, 6, 7]} eventMonth={6} />,
  "garland-price-row": () => <GarlandPriceRow depositPct={30} lines={[{ id: "a", label: "Bridal bouquet", qty: 1, price: 180 }, { id: "b", label: "Bridesmaid posy", qty: 4, price: 45 }, { id: "c", label: "Centrepiece", qty: 10, price: 60 }]} />,
  "garland-care-row": () => <GarlandCareRow hoursOut={3} limitHours={4} />,
  "garland-run-row": () => <GarlandRunRow tables={10} runnerMetres={2.4} rollMetres={10} />,
  "garland-table-row": () => <GarlandTableRow tables={[{ id: "a", name: "Table 1", centre: "tall" }, { id: "b", name: "Table 2", centre: "low" }, { id: "c", name: "Table 3", centre: "none" }]} />,
  "garland-time-row": () => <GarlandTimeRow accessAt={9} setupHours={3} ceremonyAt={13} />,
  "garland-swap-row": () => <GarlandSwapRow swaps={[{ id: "a", wanted: "Peony" }, { id: "b", wanted: "Lisianthus", offered: "Ranunculus" }, { id: "c", wanted: "Sweet pea" }]} />,
};
