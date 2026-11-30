"use client";

import * as React from "react";
import {
  OpticRxRow, OpticFitRow, OpticCoatRow, OpticSupplyRow, OpticFieldRow, OpticPdRow, OpticReadyRow, OpticRecallRow, OpticTintRow, OpticThickRow, OpticAdjustRow, OpticClaimRow,
} from "@goatui/react";

export const OPTIC_DEMOS: Record<string, () => React.ReactElement> = {
  "optic-rx-row": () => <OpticRxRow issuedOn="3 Mar 2024" eyes={[{ id: "r", eye: "Right", sphere: "-2.25", cylinder: "-0.50", axis: "90" }, { id: "l", eye: "Left", sphere: "-1.75", cylinder: "-0.75", axis: "85" }]} />,
  "optic-fit-row": () => <OpticFitRow frame="Harbour 52, black" measures={[{ id: "a", label: "Bridge width", value: "18 mm", state: "fits" }, { id: "b", label: "Temple length", value: "140 mm", state: "snug" }, { id: "c", label: "Lens width", value: "52 mm", state: "fits" }, { id: "d", label: "Nose pad height", value: "Adjustable", state: "unchecked" }]} />,
  "optic-coat-row": () => <OpticCoatRow defaultChosen={["glare"]} coatings={[{ id: "glare", name: "Anti glare", note: "Fewer reflections", fee: 25 }, { id: "scratch", name: "Scratch guard", note: "Hard outer layer", fee: 20 }, { id: "uv", name: "UV filter", fee: 0 }]} />,
  "optic-supply-row": () => <OpticSupplyRow wearType="Daily lenses" boxSize={30} lensesLeft={18} />,
  "optic-field-row": () => <OpticFieldRow testedOn="12 Mar" eyes={[{ id: "r", eye: "Right eye", points: 54, missed: 0 }, { id: "l", eye: "Left eye", points: 54, missed: 3 }]} />,
  "optic-pd-row": () => <OpticPdRow far={62} near={59} right={31} left={31} measured="Measured in store, 12 Mar" />,
  "optic-ready-row": () => <OpticReadyRow order="Order GL-3319" shop="Lens and Ink, High Street, Mon to Sat 09:00 to 17:30" items={[{ id: "a", name: "Frames", ready: true }, { id: "b", name: "Lenses", ready: false, note: "Being cut" }, { id: "c", name: "Case and cloth", ready: true }]} />,
  "optic-recall-row": () => <OpticRecallRow lastOn="12 Mar 2023" dueOn="12 Mar 2025" monthsSince={22} intervalMonths={24} />,
  "optic-tint-row": () => <OpticTintRow defaultSelected="grey" tints={[{ id: "light", name: "Light brown", category: 1, lightPercent: 65 }, { id: "grey", name: "Grey", category: 3, lightPercent: 15, note: "Even tone" }, { id: "dark", name: "Dark green", category: 3, lightPercent: 10 }]} />,
  "optic-thick-row": () => <OpticThickRow defaultSelected="167" options={[{ id: "150", index: "1.50", edgeMm: 6.2 }, { id: "160", index: "1.60", edgeMm: 4.8, fee: 30 }, { id: "167", index: "1.67", edgeMm: 4.1, fee: 55 }, { id: "174", index: "1.74", edgeMm: 3.6, fee: 90 }]} />,
  "optic-adjust-row": () => <OpticAdjustRow glasses="Harbour 52, black" jobs={[{ id: "a", job: "Nose pads", state: "done" }, { id: "b", job: "Straighten arms", state: "working", note: "Ready in 20 min" }, { id: "c", job: "Tighten hinge screw", state: "queued" }]} />,
  "optic-claim-row": () => <OpticClaimRow voucher="Eye care voucher" reference="VC-70418" value={60} total={140} state="submitted" />,
};
