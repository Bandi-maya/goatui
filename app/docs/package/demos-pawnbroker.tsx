"use client";

import * as React from "react";
import {
  PawnbrokerKaratRow, PawnbrokerStonesRow, PawnbrokerInterestRow, PawnbrokerLapseRow, PawnbrokerAdvanceRow, PawnbrokerPapersRow, PawnbrokerSerialsRow, PawnbrokerMarksRow, PawnbrokerCasesRow, PawnbrokerSpotRow, PawnbrokerTouchRow, PawnbrokerRedeemedRow,
} from "@goatui/react";

export const PAWNBROKER_DEMOS: Record<string, () => React.ReactElement> = {
  "pawnbroker-karat-row": () => <PawnbrokerKaratRow bands={[{ id: "a", label: "24K", items: 2 }, { id: "b", label: "22K", items: 4 }, { id: "c", label: "18K", items: 3 }]} />,
  "pawnbroker-stones-row": () => <PawnbrokerStonesRow stones={[{ id: "a", label: "Garnet", count: 6, set: true }, { id: "b", label: "Opal", count: 3, set: true }, { id: "c", label: "Topaz", count: 5, set: false }]} />,
  "pawnbroker-interest-row": () => <PawnbrokerInterestRow principal={200} interest={12} days={30} />,
  "pawnbroker-lapse-row": () => <PawnbrokerLapseRow bands={[{ id: "a", label: "1 to 30 d", items: 4 }, { id: "b", label: "31 to 60 d", items: 2 }, { id: "c", label: "61 d +", items: 1 }]} />,
  "pawnbroker-advance-row": () => <PawnbrokerAdvanceRow advance={300} appraised={500} />,
  "pawnbroker-papers-row": () => <PawnbrokerPapersRow papers={[{ id: "a", label: "Photo card", sighted: true }, { id: "b", label: "Address proof", sighted: true }, { id: "c", label: "Purchase receipt", sighted: false }]} />,
  "pawnbroker-serials-row": () => <PawnbrokerSerialsRow serials={[{ id: "a", label: "Watch", code: "WT-48213" }, { id: "b", label: "Camera", code: "CM-7710" }, { id: "c", label: "Ring", code: null }, { id: "d", label: "Guitar", code: "GT-0932" }]} />,
  "pawnbroker-marks-row": () => <PawnbrokerMarksRow items={[{ id: "a", label: "Ring", state: "checked" }, { id: "b", label: "Chain", state: "checked" }, { id: "c", label: "Bangle", state: "unmarked" }, { id: "d", label: "Locket", state: "unreadable" }, { id: "e", label: "Brooch", state: "checked" }]} />,
  "pawnbroker-cases-row": () => <PawnbrokerCasesRow cases={[{ id: "a", label: "Case A", slots: 8, filled: 7 }, { id: "b", label: "Case B", slots: 8, filled: 6 }, { id: "c", label: "Case C", slots: 8, filled: 4 }]} />,
  "pawnbroker-spot-row": () => <PawnbrokerSpotRow metal="Gold" price={62.4} hours={3} />,
  "pawnbroker-touch-row": () => <PawnbrokerTouchRow checks={[{ id: "a", label: "Magnet", done: true }, { id: "b", label: "Stone", done: true }, { id: "c", label: "Acid", done: true }, { id: "d", label: "Weigh", done: false }, { id: "e", label: "Photo", done: false }]} />,
  "pawnbroker-redeemed-row": () => <PawnbrokerRedeemedRow redeemed={18} forfeited={5} />,
};
