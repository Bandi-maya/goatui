"use client";

import * as React from "react";
import {
  RinkhirePairsRow, RinkhireSessionRow, RinkhireSizesRow, RinkhireEdgeRow, RinkhireTagsRow, RinkhireLockersRow, RinkhireFeeRow, RinkhireDepositRow, RinkhireDueRow, RinkhireLineRow, RinkhireIceRow, RinkhireBackRow,
} from "@goatui/react";

export const RINKHIRE_DEMOS: Record<string, () => React.ReactElement> = {
  "rinkhire-pairs-row": () => <RinkhirePairsRow out={36} fleet={60} />,
  "rinkhire-session-row": () => <RinkhireSessionRow skated={40} sessionMin={90} />,
  "rinkhire-sizes-row": () => <RinkhireSizesRow sizes={[{ id: "a", label: "5", pairs: 4 }, { id: "b", label: "6", pairs: 0 }, { id: "c", label: "7", pairs: 6 }]} />,
  "rinkhire-edge-row": () => <RinkhireEdgeRow sharpened={8} due={12} />,
  "rinkhire-tags-row": () => <RinkhireTagsRow tags={[{ id: "a", label: "Tag 12", matched: true }, { id: "b", label: "Tag 13", matched: true }, { id: "c", label: "Tag 14", matched: false }]} />,
  "rinkhire-lockers-row": () => <RinkhireLockersRow used={18} lockers={24} />,
  "rinkhire-fee-row": () => <RinkhireFeeRow rate={4} pairs={3} extras={[{ id: "a", label: "Socks", price: 1.5, qty: 2 }]} />,
  "rinkhire-deposit-row": () => <RinkhireDepositRow held={5} each={10} returned={2} />,
  "rinkhire-due-row": () => <RinkhireDueRow dueMin={1020} nowMin={1000} />,
  "rinkhire-line-row": () => <RinkhireLineRow waiting={4} minEach={2} />,
  "rinkhire-ice-row": () => <RinkhireIceRow reopenMin={12} resurfaceMin={15} />,
  "rinkhire-back-row": () => <RinkhireBackRow returned={22} wentOut={36} />,
};
