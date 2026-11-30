"use client";

import * as React from "react";
import {
  CrateflipGradeRow, CrateflipSideRow, CrateflipMailerRow, CrateflipPressRow, CrateflipTradeRow, CrateflipHoldRow, CrateflipBinRow, CrateflipPriceRow, CrateflipWantRow, CrateflipSpinRow, CrateflipCopiesRow, CrateflipRpmRow,
} from "@goatui/react";

export const CRATEFLIP_DEMOS: Record<string, () => React.ReactElement> = {
  "crateflip-grade-row": () => <CrateflipGradeRow sleeve={3} disc={4} />,
  "crateflip-side-row": () => <CrateflipSideRow side="A" min={21} capMin={22} />,
  "crateflip-mailer-row": () => <CrateflipMailerRow records={3} capacity={4} />,
  "crateflip-press-row": () => <CrateflipPressRow pressed={1977} reissued={2021} />,
  "crateflip-trade-row": () => <CrateflipTradeRow price={24} credit={15} />,
  "crateflip-hold-row": () => <CrateflipHoldRow heldDays={5} limitDays={7} />,
  "crateflip-bin-row": () => <CrateflipBinRow bins={[{ id: "a", label: "Jazz", count: 120 }, { id: "b", label: "Rock", count: 340 }, { id: "c", label: "Soul", count: 100 }]} />,
  "crateflip-price-row": () => <CrateflipPriceRow price={24} low={18} high={30} />,
  "crateflip-want-row": () => <CrateflipWantRow wants={[{ id: "a", title: "Blue Hours", inStock: true }, { id: "b", title: "Night Shift", inStock: false }, { id: "c", title: "Low Tide", inStock: true }, { id: "d", title: "Paper Moon", inStock: false }]} />,
  "crateflip-spin-row": () => <CrateflipSpinRow clean={8} total={10} />,
  "crateflip-copies-row": () => <CrateflipCopiesRow total={5} reserved={2} />,
  "crateflip-rpm-row": () => <CrateflipRpmRow defaultSelected={33} />,
};
