"use client";

import * as React from "react";
import {
  KeykioskBlanksRow, KeykioskEngraveRow, KeykioskHoursRow, KeykioskPairsRow, KeykioskSolesRow, KeykioskBittingRow, KeykioskAlikeRow, KeykioskHeelsRow, KeykioskLacesRow, KeykioskStretchRow, KeykioskBladeRow, KeykioskSplitRow,
} from "@goatui/react";

export const KEYKIOSK_DEMOS: Record<string, () => React.ReactElement> = {
  "keykiosk-blanks-row": () => <KeykioskBlanksRow blanks={[{ id: "a", label: "KW1", count: 40 }, { id: "b", label: "SC4", count: 3 }, { id: "c", label: "UL2", count: 41 }]} />,
  "keykiosk-engrave-row": () => <KeykioskEngraveRow used={12} limit={20} />,
  "keykiosk-hours-row": () => <KeykioskHoursRow hours={[{ id: "a", label: "11:00", count: 6 }, { id: "b", label: "12:00", count: 9 }, { id: "c", label: "13:00", count: 12 }, { id: "d", label: "14:00", count: 4 }]} />,
  "keykiosk-pairs-row": () => <KeykioskPairsRow done={7} total={12} />,
  "keykiosk-soles-row": () => <KeykioskSolesRow kinds={[{ id: "a", label: "Half", count: 6 }, { id: "b", label: "Full", count: 5 }, { id: "c", label: "Stitch", count: 3 }]} />,
  "keykiosk-bitting-row": () => <KeykioskBittingRow depths={[3, 1, 4, 2, 5]} />,
  "keykiosk-alike-row": () => <KeykioskAlikeRow groups={[{ id: "a", label: "Shed", locks: 4 }, { id: "b", label: "Gate", locks: 3 }]} />,
  "keykiosk-heels-row": () => <KeykioskHeelsRow heels={[{ id: "a", label: "Flat", mm: 25 }, { id: "b", label: "Block", mm: 45 }, { id: "c", label: "Court", mm: 70 }]} />,
  "keykiosk-laces-row": () => <KeykioskLacesRow pairs={[{ id: "a", label: "Trainer", cm: 120 }, { id: "b", label: "Boot", cm: 150 }, { id: "c", label: "Oxford", cm: 90 }]} />,
  "keykiosk-stretch-row": () => <KeykioskStretchRow before={92} after={96} />,
  "keykiosk-blade-row": () => <KeykioskBladeRow cuts={340} limit={500} />,
  "keykiosk-split-row": () => <KeykioskSplitRow keys={12} shoes={8} />,
};
