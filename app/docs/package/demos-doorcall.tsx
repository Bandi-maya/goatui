"use client";

import * as React from "react";
import {
  DoorcallWaitRow, DoorcallDistRow, DoorcallStopsRow, DoorcallSlotRow, DoorcallDoorsRow, DoorcallKeysRow, DoorcallVanRow, DoorcallBillRow, DoorcallDeskRow, DoorcallShiftRow, DoorcallFuelRow, DoorcallCrewRow,
} from "@goatui/react";

export const DOORCALL_DEMOS: Record<string, () => React.ReactElement> = {
  "doorcall-wait-row": () => <DoorcallWaitRow waited={18} promisedMin={30} />,
  "doorcall-dist-row": () => <DoorcallDistRow km={4.2} zoneKm={5} />,
  "doorcall-stops-row": () => <DoorcallStopsRow done={3} total={7} />,
  "doorcall-slot-row": () => <DoorcallSlotRow fromMin={840} toMin={900} nowMin={860} />,
  "doorcall-doors-row": () => <DoorcallDoorsRow doors={[{ id: "a", label: "Front door", open: true }, { id: "b", label: "Side door", open: false }, { id: "c", label: "Garage door", open: true }]} />,
  "doorcall-keys-row": () => <DoorcallKeysRow cut={2} requested={4} />,
  "doorcall-van-row": () => <DoorcallVanRow have={4} listed={6} />,
  "doorcall-bill-row": () => <DoorcallBillRow callout={45} lines={[{ id: "a", label: "Cylinder", price: 12, qty: 1 }, { id: "b", label: "Screw", price: 3, qty: 2 }]} />,
  "doorcall-desk-row": () => <DoorcallDeskRow answered={18} calls={24} />,
  "doorcall-shift-row": () => <DoorcallShiftRow hours={6.5} shiftHours={8} />,
  "doorcall-fuel-row": () => <DoorcallFuelRow litres={31} tankLitres={50} />,
  "doorcall-crew-row": () => <DoorcallCrewRow free={3} techs={5} />,
};
