"use client";

import * as React from "react";
import {
  BeaconClimbRow, BeaconGroupRow, BeaconLampRow, BeaconCauseRow, BeaconFogRow, BeaconGustRow, BeaconCruiseRow, BeaconFareRow, BeaconAgeRow, BeaconLogRow, BeaconVisitRow, BeaconPassRow,
} from "@goatui/react";

export const BEACON_DEMOS: Record<string, () => React.ReactElement> = {
  "beacon-climb-row": () => <BeaconClimbRow steps={217} climbed={84} landings={[{ id: "a", name: "Entrance hall", at: 20 }, { id: "b", name: "Keeper's room", at: 70 }, { id: "c", name: "Gallery", at: 190 }]} />,
  "beacon-group-row": () => <BeaconGroupRow people={6} limit={8} />,
  "beacon-lamp-row": () => <BeaconLampRow flashes={2} periodSeconds={10} flashSeconds={1} colour="white" />,
  "beacon-cause-row": () => <BeaconCauseRow causeway="Holy Island" safeFrom={9.5} safeTo={14.5} now={12.25} />,
  "beacon-fog-row": () => <BeaconFogRow visibilityKm={0.6} fogBelowKm={1} signalOn />,
  "beacon-gust-row": () => <BeaconGustRow gust={28} closeAt={40} unit="mph" />,
  "beacon-cruise-row": () => <BeaconCruiseRow defaultSelected="b" trips={[{ id: "a", time: "10:30", boat: "Puffin", left: 8 }, { id: "b", time: "12:00", boat: "Gannet", left: 2 }, { id: "c", time: "14:00", boat: "Puffin", left: 0 }]} />,
  "beacon-fare-row": () => <BeaconFareRow defaultCounts={{ a: 2, c: 1 }} fares={[{ id: "a", label: "Adult", price: 14 }, { id: "b", label: "Child", price: 8 }, { id: "c", label: "Senior", price: 12 }]} />,
  "beacon-age-row": () => <BeaconAgeRow age={6} rules={[{ id: "a", part: "Visitor centre", minAge: 4 }, { id: "b", part: "Tower climb", minAge: 8 }, { id: "c", part: "Gallery walk", minAge: 12 }]} />,
  "beacon-log-row": () => <BeaconLogRow entries={[{ id: "a", time: "06:10", text: "Lamp off at first light." }, { id: "b", time: "11:40", text: "Fog bank to the east." }, { id: "c", time: "16:25", text: "Fog cleared, signal off." }]} />,
  "beacon-visit-row": () => <BeaconVisitRow inside={42} capacity={60} />,
  "beacon-pass-row": () => <BeaconPassRow lights={[{ id: "a", name: "North Point", visited: true }, { id: "b", name: "Skerry Head", visited: true }, { id: "c", name: "Gull Rock", visited: false }, { id: "d", name: "Kelp Bay", visited: true }, { id: "e", name: "Long Reef", visited: false }, { id: "f", name: "Old Quay", visited: false }]} />,
};
