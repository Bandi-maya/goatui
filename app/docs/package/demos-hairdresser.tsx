"use client";

import * as React from "react";
import {
  HairdresserFoilsRow, HairdresserDevelopRow, HairdresserShadesRow, HairdresserTowelsRow, HairdresserBasinsRow, HairdresserPatchRow, HairdresserWeftsRow, HairdresserLengthRow, HairdresserColumnsRow, HairdresserBridalRow, HairdresserCombsRow, HairdresserLightnessRow,
} from "@goatui/react";

export const HAIRDRESSER_DEMOS: Record<string, () => React.ReactElement> = {
  "hairdresser-foils-row": () => <HairdresserFoilsRow placed={14} planned={20} />,
  "hairdresser-develop-row": () => <HairdresserDevelopRow minutes={20} target={35} />,
  "hairdresser-shades-row": () => <HairdresserShadesRow tubes={[{ id: "a", label: "Base 6.0", grams: 30 }, { id: "b", label: "Tone 7.3", grams: 20 }, { id: "c", label: "Mix 5.1", grams: 10 }]} />,
  "hairdresser-towels-row": () => <HairdresserTowelsRow clean={12} used={8} />,
  "hairdresser-basins-row": () => <HairdresserBasinsRow basins={[{ id: "a", label: "Basin 1", inUse: true }, { id: "b", label: "Basin 2", inUse: true }, { id: "c", label: "Basin 3", inUse: false }]} />,
  "hairdresser-patch-row": () => <HairdresserPatchRow clients={[{ id: "a", label: "Ames", onFile: true }, { id: "b", label: "Bell", onFile: true }, { id: "c", label: "Cruz", onFile: false }, { id: "d", label: "Dunn", onFile: true }, { id: "e", label: "Eze", onFile: true }]} />,
  "hairdresser-wefts-row": () => <HairdresserWeftsRow fitted={6} total={8} />,
  "hairdresser-length-row": () => <HairdresserLengthRow before={40} after={25} />,
  "hairdresser-columns-row": () => <HairdresserColumnsRow columns={[{ id: "a", label: "Ana", bookings: 8 }, { id: "b", label: "Ben", bookings: 6 }, { id: "c", label: "Cleo", bookings: 8 }]} />,
  "hairdresser-bridal-row": () => <HairdresserBridalRow party={[{ id: "a", label: "Maya", done: true }, { id: "b", label: "Nia", done: true }, { id: "c", label: "Ola", done: true }, { id: "d", label: "Pia", done: true }, { id: "e", label: "Quin", done: false }, { id: "f", label: "Rae", done: false }]} />,
  "hairdresser-combs-row": () => <HairdresserCombsRow tools={[{ id: "a", label: "Comb", cleaned: true }, { id: "b", label: "Brush", cleaned: true }, { id: "c", label: "Clips", cleaned: false }, { id: "d", label: "Shears", cleaned: true }, { id: "e", label: "Cape", cleaned: true }, { id: "f", label: "Bowl", cleaned: false }]} />,
  "hairdresser-lightness-row": () => <HairdresserLightnessRow level={5} target={8} />,
};
