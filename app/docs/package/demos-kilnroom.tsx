"use client";

import * as React from "react";
import {
  KilnroomConesRow, KilnroomRampRow, KilnroomSoakRow, KilnroomVentsRow, KilnroomStiltsRow, KilnroomElementsRow, KilnroomTiersRow, KilnroomUnloadRow, KilnroomOwnersRow, KilnroomLogbookRow, KilnroomPeakRow, KilnroomCyclesRow,
} from "@goatui/react";

export const KILNROOM_DEMOS: Record<string, () => React.ReactElement> = {
  "kilnroom-cones-row": () => <KilnroomConesRow cones={[{ id: "a", label: "04", bent: true }, { id: "b", label: "05", bent: true }, { id: "c", label: "06", bent: false }]} />,
  "kilnroom-ramp-row": () => <KilnroomRampRow stages={[{ id: "a", rate: 100, target: 600 }, { id: "b", rate: 150, target: 1000 }, { id: "c", rate: 60, target: 1240 }]} />,
  "kilnroom-soak-row": () => <KilnroomSoakRow held={10} planned={15} />,
  "kilnroom-vents-row": () => <KilnroomVentsRow vents={[{ id: "a", label: "Spy hole", open: true }, { id: "b", label: "Top vent", open: false }]} />,
  "kilnroom-stilts-row": () => <KilnroomStiltsRow inUse={18} total={24} />,
  "kilnroom-elements-row": () => <KilnroomElementsRow elements={[{ id: "a", label: "Top", worn: false }, { id: "b", label: "Upper", worn: false }, { id: "c", label: "Lower", worn: false }, { id: "d", label: "Base", worn: true }]} />,
  "kilnroom-tiers-row": () => <KilnroomTiersRow loaded={3} tiers={5} />,
  "kilnroom-unload-row": () => <KilnroomUnloadRow sound={17} cracked={2} fault={1} />,
  "kilnroom-owners-row": () => <KilnroomOwnersRow owners={[{ id: "a", label: "Asha", pieces: 6 }, { id: "b", label: "Ben", pieces: 5 }, { id: "c", label: "Cleo", pieces: 3 }]} />,
  "kilnroom-logbook-row": () => <KilnroomLogbookRow firings={[{ id: "a", label: "2 Mar", cone: "06", hours: 9 }, { id: "b", label: "16 Mar", cone: "6", hours: 12 }, { id: "c", label: "30 Mar", cone: "6", hours: 11 }]} />,
  "kilnroom-peak-row": () => <KilnroomPeakRow peak={1220} target={1240} />,
  "kilnroom-cycles-row": () => <KilnroomCyclesRow since={38} limit={50} />,
};
