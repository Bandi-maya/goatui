"use client";

import * as React from "react";
import {
  FungifarmVarietyRow, FungifarmBlocksRow, FungifarmFlushRow, FungifarmGradeRow, FungifarmDriedRow, FungifarmKitpackRow, FungifarmSpentRow, FungifarmColdRow, FungifarmMistRow, FungifarmCupsRow, FungifarmCardsRow, FungifarmClusterRow,
} from "@goatui/react";

export const FUNGIFARM_DEMOS: Record<string, () => React.ReactElement> = {
  "fungifarm-variety-row": () => <FungifarmVarietyRow varieties={[{ id: "a", label: "Oyster", punnets: 8 }, { id: "b", label: "Shiitake", punnets: 6 }, { id: "c", label: "Lions mane", punnets: 0 }]} />,
  "fungifarm-blocks-row": () => <FungifarmBlocksRow stages={[{ id: "a", label: "Colonising", count: 10 }, { id: "b", label: "Fruiting", count: 9 }, { id: "c", label: "Resting", count: 5 }]} />,
  "fungifarm-flush-row": () => <FungifarmFlushRow flush={2} flushes={3} />,
  "fungifarm-grade-row": () => <FungifarmGradeRow grades={[{ id: "a", label: "Small", punnets: 6 }, { id: "b", label: "Medium", punnets: 10 }, { id: "c", label: "Large", punnets: 4 }]} />,
  "fungifarm-dried-row": () => <FungifarmDriedRow packs={[{ id: "a", label: "25 g", count: 7 }, { id: "b", label: "50 g", count: 5 }, { id: "c", label: "100 g", count: 0 }]} />,
  "fungifarm-kitpack-row": () => <FungifarmKitpackRow packs={[{ id: "a", label: "Oyster kit", sold: 5, stock: 8 }, { id: "b", label: "Shiitake log", sold: 4, stock: 6 }]} />,
  "fungifarm-spent-row": () => <FungifarmSpentRow collected={5} blocks={8} />,
  "fungifarm-cold-row": () => <FungifarmColdRow used={6} shelves={10} />,
  "fungifarm-mist-row": () => <FungifarmMistRow done={6} planned={8} />,
  "fungifarm-cups-row": () => <FungifarmCupsRow poured={7} cups={12} />,
  "fungifarm-cards-row": () => <FungifarmCardsRow given={40} printed={60} />,
  "fungifarm-cluster-row": () => <FungifarmClusterRow picks={[{ id: "a", label: "Oyster", clusters: 8 }, { id: "b", label: "Shiitake", clusters: 5 }]} />,
};
