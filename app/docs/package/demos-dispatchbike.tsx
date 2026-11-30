"use client";

import * as React from "react";
import {
  DispatchbikePickupRow, DispatchbikeDropRow, DispatchbikeLoadRow, DispatchbikeLegRow, DispatchbikeRiderRow, DispatchbikeQueueRow, DispatchbikeZoneRow, DispatchbikeHandRow, DispatchbikeTallyRow, DispatchbikeTagRow, DispatchbikeLateRow, DispatchbikeSwapRow,
} from "@goatui/react";

export const DISPATCHBIKE_DEMOS: Record<string, () => React.ReactElement> = {
  "dispatchbike-pickup-row": () => <DispatchbikePickupRow etaMin={8} windowMin={10} />,
  "dispatchbike-drop-row": () => <DispatchbikeDropRow done={3} total={5} />,
  "dispatchbike-load-row": () => <DispatchbikeLoadRow parcels={[2.5, 3, 2]} limitKg={10} />,
  "dispatchbike-leg-row": () => <DispatchbikeLegRow km={4.2} kmh={15} />,
  "dispatchbike-rider-row": () => <DispatchbikeRiderRow defaultSelected="a" riders={[{ id: "a", name: "Asha", state: "free", jobs: 6 }, { id: "b", name: "Tomas", state: "busy", jobs: 9 }, { id: "c", name: "Lin", state: "off", jobs: 0 }]} />,
  "dispatchbike-queue-row": () => <DispatchbikeQueueRow ages={[3, 6, 14, 9]} limitMin={10} />,
  "dispatchbike-zone-row": () => <DispatchbikeZoneRow zones={[{ id: "a", label: "Docks", jobs: 4, riders: 2 }, { id: "b", label: "Old town", jobs: 3, riders: 0 }, { id: "c", label: "Campus", jobs: 0, riders: 1 }]} />,
  "dispatchbike-hand-row": () => <DispatchbikeHandRow step={1} />,
  "dispatchbike-tally-row": () => <DispatchbikeTallyRow done={18} target={25} />,
  "dispatchbike-tag-row": () => <DispatchbikeTagRow parcel={[30, 25, 20]} bag={[45, 35, 25]} />,
  "dispatchbike-late-row": () => <DispatchbikeLateRow over={[-2, 0, 6, -4]} />,
  "dispatchbike-swap-row": () => <DispatchbikeSwapRow pct={62} kmPerPct={0.5} runKm={24} />,
};
