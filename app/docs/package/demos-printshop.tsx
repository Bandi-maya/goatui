"use client";

import * as React from "react";
import {
  PrintSizeRow, PrintFinishRow, PrintQtyRow, PrintBookRow, PrintCanvasRow, PrintPassportRow, PrintProofRow, PrintTurnRow, PrintHandoverRow, PrintTierRow, PrintCheckRow, PrintJobsRow,
} from "@goatui/react";

export const PRINTSHOP_DEMOS: Record<string, () => React.ReactElement> = {
  "print-size-row": () => <PrintSizeRow defaultSelected="10x15" sizes={[{ id: "10x15", label: "10 x 15 cm", width: 10, height: 15, price: 0.3 }, { id: "13x18", label: "13 x 18 cm", width: 13, height: 18, price: 0.55 }, { id: "20x30", label: "20 x 30 cm", width: 20, height: 30, price: 1.8 }]} />,
  "print-finish-row": () => <PrintFinishRow defaultSelected="lustre" finishes={[{ id: "matt", name: "Matt", sheen: 1, note: "Soft look, fewer fingerprints" }, { id: "lustre", name: "Lustre", sheen: 2, note: "Between matt and gloss" }, { id: "gloss", name: "Gloss", sheen: 3, note: "Deep colour", fee: 0.1 }]} />,
  "print-qty-row": () => <PrintQtyRow presets={[1, 10, 25, 50, 100]} defaultQuantity={25} />,
  "print-book-row": () => <PrintBookRow extraPerPage={0.75} defaultPages={30} />,
  "print-canvas-row": () => <PrintCanvasRow hangFee={4} defaultDepth="deep" defaultFrame="black" depths={[{ id: "slim", name: "Slim bars", note: "18 mm deep" }, { id: "deep", name: "Deep bars", note: "38 mm deep", fee: 6 }]} frames={[{ id: "none", name: "No frame, gallery wrap" }, { id: "black", name: "Black float frame", fee: 24 }, { id: "oak", name: "Natural oak float frame", fee: 28 }]} />,
  "print-passport-row": () => <PrintPassportRow document="Passport, fictional country" size="35 x 45 mm" specs={[{ id: "a", label: "Photo size", required: "35 x 45 mm", status: "meets" }, { id: "b", label: "Head height", required: "32 to 36 mm", status: "check" }, { id: "c", label: "Background", required: "Plain, light", status: "meets" }, { id: "d", label: "File age", required: "Taken in the last 6 months", status: "unknown" }]} />,
  "print-proof-row": () => <PrintProofRow proof="Wedding book, proof 2" version="Version 2, sent 11 Oct" />,
  "print-turn-row": () => <PrintTurnRow defaultRush overall={{ standard: "Ready Fri 18 Oct", rush: "Ready Tue 15 Oct" }} lines={[{ id: "a", item: "Prints", standard: "Ready in 1 hour", rush: "Ready in 20 min", inOrder: true }, { id: "b", item: "Canvas", standard: "Ready in 3 days", rush: "Ready in 1 day", inOrder: true }, { id: "c", item: "Photo book", standard: "Ready in 5 days" }]} />,
  "print-handover-row": () => <PrintHandoverRow delivery={{ address: "14 Harbour Lane, Marlow", fee: "$4.50", estimate: "Wed 16 to Thu 17 Oct" }} collect={{ store: "Lens and Ink, High Street", hours: "Mon to Sat 09:00 to 17:30", ready: "Ready Tue 15 Oct" }} />,
  "print-tier-row": () => <PrintTierRow quantity={12} breaks={[{ from: 1, price: 0.3 }, { from: 10, price: 0.26 }, { from: 50, price: 0.22 }, { from: 200, price: 0.18 }]} />,
  "print-check-row": () => <PrintCheckRow file="harbour-sunset.jpg" checks={[{ id: "a", label: "Resolution", result: "pass", detail: "4000 x 2667 px, enough for 20 x 30 cm" }, { id: "b", label: "Colour profile", result: "warn", detail: "No profile, shop assumes sRGB" }, { id: "c", label: "File size", result: "pass", detail: "3.2 MB, under the 25 MB limit" }]} />,
  "print-jobs-row": () => <PrintJobsRow order="Order PS-20418" jobs={[{ id: "a", name: "24 prints, 10 x 15 cm", state: "packed" }, { id: "b", name: "Canvas, 20 x 30 cm", state: "printing" }, { id: "c", name: "Photo book, 30 pages", state: "queued" }]} />,
};
