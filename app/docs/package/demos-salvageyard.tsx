"use client";

import * as React from "react";
import {
  SalvageyardBricksRow, SalvageyardBeamsRow, SalvageyardSashesRow, SalvageyardTilesRow, SalvageyardTapsRow, SalvageyardBaysRow, SalvageyardTaggedRow, SalvageyardScalesRow, SalvageyardTradeRow, SalvageyardAgeRow, SalvageyardSaleRow, SalvageyardCratesRow,
} from "@goatui/react";

export const SALVAGEYARD_DEMOS: Record<string, () => React.ReactElement> = {
  "salvageyard-bricks-row": () => <SalvageyardBricksRow types={[{ id: "a", label: "Red", pallets: 3 }, { id: "b", label: "Yellow", pallets: 2 }, { id: "c", label: "Grey", pallets: 1 }]} />,
  "salvageyard-beams-row": () => <SalvageyardBeamsRow beams={[{ id: "a", label: "Oak", metres: 4.8 }, { id: "b", label: "Pine", metres: 3.2 }, { id: "c", label: "Elm", metres: 2.4 }]} />,
  "salvageyard-sashes-row": () => <SalvageyardSashesRow sashes={[{ id: "a", label: "Sash 1", state: "free" }, { id: "b", label: "Sash 2", state: "free" }, { id: "c", label: "Sash 3", state: "held" }, { id: "d", label: "Sash 4", state: "sold" }, { id: "e", label: "Sash 5", state: "free" }, { id: "f", label: "Sash 6", state: "held" }]} />,
  "salvageyard-tiles-row": () => <SalvageyardTilesRow boxes={4} perBox={1.5} />,
  "salvageyard-taps-row": () => <SalvageyardTapsRow pairs={[{ id: "a", label: "Bath pair", matched: true }, { id: "b", label: "Basin pair", matched: true }, { id: "c", label: "Sink pair", matched: false }]} />,
  "salvageyard-bays-row": () => <SalvageyardBaysRow used={7} bays={12} />,
  "salvageyard-tagged-row": () => <SalvageyardTaggedRow tagged={38} items={52} />,
  "salvageyard-scales-row": () => <SalvageyardScalesRow gross={1200} tare={400} />,
  "salvageyard-trade-row": () => <SalvageyardTradeRow trade={7} retail={12} />,
  "salvageyard-age-row": () => <SalvageyardAgeRow bands={[{ id: "a", label: "Pre 1900", count: 4 }, { id: "b", label: "1900-50", count: 9 }, { id: "c", label: "After 1950", count: 3 }]} />,
  "salvageyard-sale-row": () => <SalvageyardSaleRow day={3} days={7} />,
  "salvageyard-crates-row": () => <SalvageyardCratesRow packed={3} needed={5} />,
};
