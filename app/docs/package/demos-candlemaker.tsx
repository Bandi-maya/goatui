"use client";

import * as React from "react";
import {
  CandlemakerMeltRow, CandlemakerWicksRow, CandlemakerScentRow, CandlemakerDyeRow, CandlemakerMouldsRow, CandlemakerVesselsRow, CandlemakerPoursRow, CandlemakerLabelsRow, CandlemakerOrdersRow, CandlemakerSinkageRow, CandlemakerBurnRow, CandlemakerSizesRow,
} from "@goatui/react";

export const CANDLEMAKER_DEMOS: Record<string, () => React.ReactElement> = {
  "candlemaker-melt-row": () => <CandlemakerMeltRow temp={72} melt={60} pour={80} />,
  "candlemaker-wicks-row": () => <CandlemakerWicksRow wicks={[{ id: "a", label: "CD 6", count: 60 }, { id: "b", label: "CD 8", count: 40 }, { id: "c", label: "ECO 4", count: 20 }]} />,
  "candlemaker-scent-row": () => <CandlemakerScentRow load={8} limit={10} />,
  "candlemaker-dye-row": () => <CandlemakerDyeRow dyes={[{ id: "a", label: "Sand", grams: 6 }, { id: "b", label: "Sage", grams: 5.5 }, { id: "c", label: "Rust", grams: 3 }]} />,
  "candlemaker-moulds-row": () => <CandlemakerMouldsRow inUse={5} total={8} />,
  "candlemaker-vessels-row": () => <CandlemakerVesselsRow filled={12} empty={6} cracked={2} />,
  "candlemaker-pours-row": () => <CandlemakerPoursRow pours={[{ id: "a", label: "09:10", kg: 3 }, { id: "b", label: "11:40", kg: 2.5 }, { id: "c", label: "14:20", kg: 3 }]} />,
  "candlemaker-labels-row": () => <CandlemakerLabelsRow labelled={14} poured={20} />,
  "candlemaker-orders-row": () => <CandlemakerOrdersRow packed={7} total={10} />,
  "candlemaker-sinkage-row": () => <CandlemakerSinkageRow candles={[{ id: "a", label: "A", mm: 2 }, { id: "b", label: "B", mm: 4 }, { id: "c", label: "C", mm: 1 }]} />,
  "candlemaker-burn-row": () => <CandlemakerBurnRow hours={18} target={40} />,
  "candlemaker-sizes-row": () => <CandlemakerSizesRow sizes={[{ id: "a", label: "100 g", count: 40 }, { id: "b", label: "200 g", count: 25 }, { id: "c", label: "300 g", count: 10 }]} />,
};
