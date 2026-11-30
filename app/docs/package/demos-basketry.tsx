"use client";

import * as React from "react";
import {
  BasketrySortingsRow, BasketryUpsettingsRow, BasketryWalingsRow, BasketrySidingsRow, BasketryBordersRow, BasketryHandlesRow, BasketryWithiesRow, BasketryBasesRow, BasketryBodkinsRow, BasketryShearsRow, BasketryKnivesRow, BasketryBrakesRow,
} from "@goatui/react";

export const BASKETRY_DEMOS: Record<string, () => React.ReactElement> = {
  "basketry-sortings-row": () => <BasketrySortingsRow sorted={3} bundles={9} />,
  "basketry-upsettings-row": () => <BasketryUpsettingsRow upset={4} stakes={10} />,
  "basketry-walings-row": () => <BasketryWalingsRow worked={2} wales={6} />,
  "basketry-sidings-row": () => <BasketrySidingsRow woven={5} courses={12} />,
  "basketry-borders-row": () => <BasketryBordersRow finished={1} borders={4} />,
  "basketry-handles-row": () => <BasketryHandlesRow fitted={2} handles={5} />,
  "basketry-withies-row": () => <BasketryWithiesRow withies={[{ id: "a", label: "Black Maul", bundles: 5 }, { id: "b", label: "Flanders Red", bundles: 3 }, { id: "c", label: "Dicky Meadows", bundles: 2 }]} />,
  "basketry-bases-row": () => <BasketryBasesRow bases={[{ id: "a", cm: 20, stock: 4 }, { id: "b", cm: 25, stock: 3 }, { id: "c", cm: 30, stock: 2 }]} />,
  "basketry-bodkins-row": () => <BasketryBodkinsRow bodkins={[{ id: "a", label: "Iron", stock: 3 }, { id: "b", label: "Bone", stock: 2 }, { id: "c", label: "Wood", stock: 1 }]} />,
  "basketry-shears-row": () => <BasketryShearsRow shears={[{ id: "a", label: "Garden", pairs: 3 }, { id: "b", label: "Snips", pairs: 2 }]} />,
  "basketry-knives-row": () => <BasketryKnivesRow knives={[{ id: "a", label: "Picking", stock: 3 }, { id: "b", label: "Splicing", stock: 2 }, { id: "c", label: "Pruning", stock: 1 }]} />,
  "basketry-brakes-row": () => <BasketryBrakesRow brakes={[{ id: "a", label: "Standing", stock: 2 }, { id: "b", label: "Bench", stock: 1 }]} />,
};
