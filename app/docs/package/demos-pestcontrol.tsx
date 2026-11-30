"use client";

import * as React from "react";
import {
  PestcontrolTrapsRow, PestcontrolStationsRow, PestcontrolCountsRow, PestcontrolFloorsRow, PestcontrolReentryRow, PestcontrolMixRow, PestcontrolKitRow, PestcontrolProofingRow, PestcontrolMonthsRow, PestcontrolSignsRow, PestcontrolHotspotsRow, PestcontrolIntakeRow,
} from "@goatui/react";

export const PESTCONTROL_DEMOS: Record<string, () => React.ReactElement> = {
  "pestcontrol-traps-row": () => <PestcontrolTrapsRow checked={9} set={12} />,
  "pestcontrol-stations-row": () => <PestcontrolStationsRow stations={[{ id: "a", label: "S1", state: "untouched" }, { id: "b", label: "S2", state: "untouched" }, { id: "c", label: "S3", state: "taken" }, { id: "d", label: "S4", state: "untouched" }, { id: "e", label: "S5", state: "missing" }]} />,
  "pestcontrol-counts-row": () => <PestcontrolCountsRow visits={[{ id: "a", label: "V1", caught: 9 }, { id: "b", label: "V2", caught: 7 }, { id: "c", label: "V3", caught: 6 }, { id: "d", label: "V4", caught: 5 }, { id: "e", label: "V5", caught: 6 }, { id: "f", label: "V6", caught: 4 }]} />,
  "pestcontrol-floors-row": () => <PestcontrolFloorsRow floors={[{ id: "a", label: "Roof", done: false }, { id: "b", label: "Floor 3", done: false }, { id: "c", label: "Floor 2", done: true }, { id: "d", label: "Floor 1", done: true }, { id: "e", label: "Basement", done: true }]} />,
  "pestcontrol-reentry-row": () => <PestcontrolReentryRow hours={4} limit={6} />,
  "pestcontrol-mix-row": () => <PestcontrolMixRow product={1} water={49} litres={10} />,
  "pestcontrol-kit-row": () => <PestcontrolKitRow items={[{ id: "a", label: "Gloves", worn: true }, { id: "b", label: "Mask", worn: true }, { id: "c", label: "Goggles", worn: true }, { id: "d", label: "Suit", worn: true }, { id: "e", label: "Boots", worn: false }]} />,
  "pestcontrol-proofing-row": () => <PestcontrolProofingRow sealed={8} found={11} />,
  "pestcontrol-months-row": () => <PestcontrolMonthsRow visits={[1, 0, 0, 2, 0, 1, 0, 0, 1, 0, 0, 0]} />,
  "pestcontrol-signs-row": () => <PestcontrolSignsRow signs={[{ id: "a", label: "Droppings", noted: true }, { id: "b", label: "Gnawing", noted: true }, { id: "c", label: "Nests", noted: false }, { id: "d", label: "Smears", noted: false }]} />,
  "pestcontrol-hotspots-row": () => <PestcontrolHotspotsRow rooms={[{ id: "a", label: "Kitchen", finds: 3 }, { id: "b", label: "Store", finds: 1 }, { id: "c", label: "Hall", finds: 0 }, { id: "d", label: "Office", finds: 0 }, { id: "e", label: "Yard", finds: 0 }, { id: "f", label: "Loft", finds: 0 }]} />,
  "pestcontrol-intake-row": () => <PestcontrolIntakeRow phone={11} web={5} walkIn={2} />,
};
