"use client";

import * as React from "react";
import {
  TypewriterrepairRibbonRow, TypewriterrepairTypebarsRow, TypewriterrepairMarginsRow, TypewriterrepairSpacingRow, TypewriterrepairPitchRow, TypewriterrepairEraRow, TypewriterrepairSkewRow, TypewriterrepairBaselineRow, TypewriterrepairKitRow, TypewriterrepairSpoolsRow, TypewriterrepairConditionRow, TypewriterrepairDonorsRow,
} from "@goatui/react";

export const TYPEWRITERREPAIR_DEMOS: Record<string, () => React.ReactElement> = {
  "typewriterrepair-ribbon-row": () => <TypewriterrepairRibbonRow colour="black" inked={60} />,
  "typewriterrepair-typebars-row": () => <TypewriterrepairTypebarsRow rows={[{ id: "a", label: "Top", free: 12, total: 12 }, { id: "b", label: "Home", free: 11, total: 12 }, { id: "c", label: "Low", free: 10, total: 11 }, { id: "d", label: "Num", free: 7, total: 9 }]} />,
  "typewriterrepair-margins-row": () => <TypewriterrepairMarginsRow left={10} right={70} />,
  "typewriterrepair-spacing-row": () => <TypewriterrepairSpacingRow spacing={1.5} />,
  "typewriterrepair-pitch-row": () => <TypewriterrepairPitchRow cpi={12} />,
  "typewriterrepair-era-row": () => <TypewriterrepairEraRow year={1952} />,
  "typewriterrepair-skew-row": () => <TypewriterrepairSkewRow degrees={1.5} limit={2} />,
  "typewriterrepair-baseline-row": () => <TypewriterrepairBaselineRow letters={[{ id: "a", label: "a", offset: 0 }, { id: "b", label: "e", offset: 0.6 }, { id: "c", label: "r", offset: 0 }, { id: "d", label: "t", offset: -0.4 }, { id: "e", label: "y", offset: 0 }]} />,
  "typewriterrepair-kit-row": () => <TypewriterrepairKitRow items={[{ id: "a", label: "Case", present: true }, { id: "b", label: "Cover", present: true }, { id: "c", label: "Spools", present: true }, { id: "d", label: "Manual", present: false }]} />,
  "typewriterrepair-spools-row": () => <TypewriterrepairSpoolsRow types={[{ id: "a", label: "Black", count: 8 }, { id: "b", label: "Red", count: 4 }, { id: "c", label: "Two", count: 5 }, { id: "d", label: "Wide", count: 2 }]} />,
  "typewriterrepair-condition-row": () => <TypewriterrepairConditionRow areas={[{ id: "a", label: "Body", state: "good" }, { id: "b", label: "Keys", state: "good" }, { id: "c", label: "Platen", state: "fair" }, { id: "d", label: "Case", state: "poor" }]} />,
  "typewriterrepair-donors-row": () => <TypewriterrepairDonorsRow machines={3} taken={12} left={5} />,
};
