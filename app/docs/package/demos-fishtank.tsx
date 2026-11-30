"use client";

import * as React from "react";
import {
  FishtankVolumeRow, FishtankStockRow, FishtankTempRow, FishtankPhRow, FishtankSaltRow, FishtankCycleRow, FishtankFloatRow, FishtankChangeRow, FishtankPairsRow, FishtankGrowRow, FishtankLightRow, FishtankBasketRow,
} from "@goatui/react";

export const FISHTANK_DEMOS: Record<string, () => React.ReactElement> = {
  "fishtank-volume-row": () => <FishtankVolumeRow lengthCm={80} widthCm={35} heightCm={40} />,
  "fishtank-stock-row": () => <FishtankStockRow fish={6} litres={112} litresPerFish={8} />,
  "fishtank-temp-row": () => <FishtankTempRow value={25.5} low={24} high={27} />,
  "fishtank-ph-row": () => <FishtankPhRow value={7.2} low={6.8} high={7.6} />,
  "fishtank-salt-row": () => <FishtankSaltRow value={1.024} low={1.02} high={1.026} />,
  "fishtank-cycle-row": () => <FishtankCycleRow day={12} days={28} />,
  "fishtank-float-row": () => <FishtankFloatRow min={12} targetMin={20} />,
  "fishtank-change-row": () => <FishtankChangeRow changed={22} litres={112} />,
  "fishtank-pairs-row": () => <FishtankPairsRow pairs={[{ id: "a", a: "Neon tetra", b: "Guppy", flagged: false }, { id: "b", a: "Betta", b: "Guppy", flagged: true }, { id: "c", a: "Corydoras", b: "Neon tetra", flagged: false }]} />,
  "fishtank-grow-row": () => <FishtankGrowRow lengthCm={4} adultCm={10} />,
  "fishtank-light-row": () => <FishtankLightRow hoursOn={8} plannedHours={10} />,
  "fishtank-basket-row": () => <FishtankBasketRow lines={[{ id: "a", label: "Neon tetra", price: 3.5, qty: 6 }, { id: "b", label: "Corydoras", price: 6, qty: 2 }, { id: "c", label: "Java fern", price: 8.5, qty: 1 }]} />,
};
