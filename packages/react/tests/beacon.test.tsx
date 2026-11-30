import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BeaconClimbRow } from "../src/components/beacon-climb-row";
import { BeaconGroupRow } from "../src/components/beacon-group-row";
import { BeaconLampRow } from "../src/components/beacon-lamp-row";
import { BeaconCauseRow } from "../src/components/beacon-cause-row";
import { BeaconFogRow } from "../src/components/beacon-fog-row";
import { BeaconGustRow } from "../src/components/beacon-gust-row";
import { BeaconCruiseRow } from "../src/components/beacon-cruise-row";
import { BeaconFareRow } from "../src/components/beacon-fare-row";
import { BeaconAgeRow } from "../src/components/beacon-age-row";
import { BeaconLogRow } from "../src/components/beacon-log-row";
import { BeaconVisitRow } from "../src/components/beacon-visit-row";
import { BeaconPassRow } from "../src/components/beacon-pass-row";

const st = () => screen.getByRole("status").textContent;

describe("Beacon family", () => {
  it("BeaconClimbRow shows its status", () => {
    render(<BeaconClimbRow steps={217} climbed={84} landings={[{ id: "a", name: "Entrance hall", at: 20 }, { id: "b", name: "Keeper's room", at: 70 }, { id: "c", name: "Gallery", at: 190 }]} />);
    expect(st()).toBe("Step 84 of 217, 2 of 3 landings passed");
  });
  it("BeaconGroupRow shows its status", () => {
    render(<BeaconGroupRow people={6} limit={8} />);
    expect(st()).toBe("6 of 8 places taken, 2 left");
  });
  it("BeaconLampRow shows its status", () => {
    render(<BeaconLampRow flashes={2} periodSeconds={10} flashSeconds={1} colour="white" />);
    expect(st()).toBe("Flashes 2 times every 10 s, white");
  });
  it("BeaconCauseRow shows its status", () => {
    render(<BeaconCauseRow causeway="Holy Island" safeFrom={9.5} safeTo={14.5} now={12.25} />);
    expect(st()).toBe("Window 09:30 to 14:30, open now, closes in 2 h 15 min");
  });
  it("BeaconFogRow shows its status", () => {
    render(<BeaconFogRow visibilityKm={0.6} fogBelowKm={1} signalOn />);
    expect(st()).toBe("Visibility 0.6 km, below the 1 km fog mark");
  });
  it("BeaconGustRow shows its status", () => {
    render(<BeaconGustRow gust={28} closeAt={40} unit="mph" />);
    expect(st()).toBe("Gusts 28 mph, tower open, closes at 40 mph");
  });
  it("BeaconCruiseRow shows its status", () => {
    render(<BeaconCruiseRow defaultSelected="b" trips={[{ id: "a", time: "10:30", boat: "Puffin", left: 8 }, { id: "b", time: "12:00", boat: "Gannet", left: 2 }, { id: "c", time: "14:00", boat: "Puffin", left: 0 }]} />);
    expect(st()).toBe("12:00, Gannet");
  });
  it("BeaconFareRow shows its status", () => {
    render(<BeaconFareRow defaultCounts={{ a: 2, c: 1 }} fares={[{ id: "a", label: "Adult", price: 14 }, { id: "b", label: "Child", price: 8 }, { id: "c", label: "Senior", price: 12 }]} />);
    expect(st()).toBe("3 tickets, $40.00");
  });
  it("BeaconAgeRow shows its status", () => {
    render(<BeaconAgeRow age={6} rules={[{ id: "a", part: "Visitor centre", minAge: 4 }, { id: "b", part: "Tower climb", minAge: 8 }, { id: "c", part: "Gallery walk", minAge: 12 }]} />);
    expect(st()).toBe("1 of 3 parts open at age 6");
  });
  it("BeaconLogRow shows its status", () => {
    render(<BeaconLogRow entries={[{ id: "a", time: "06:10", text: "Lamp off at first light." }, { id: "b", time: "11:40", text: "Fog bank to the east." }, { id: "c", time: "16:25", text: "Fog cleared, signal off." }]} />);
    expect(st()).toBe("3 log entries today");
  });
  it("BeaconVisitRow shows its status", () => {
    render(<BeaconVisitRow inside={42} capacity={60} />);
    expect(st()).toBe("42 of 60 inside, 18 places free");
  });
  it("BeaconPassRow shows its status", () => {
    render(<BeaconPassRow lights={[{ id: "a", name: "North Point", visited: true }, { id: "b", name: "Skerry Head", visited: true }, { id: "c", name: "Gull Rock", visited: false }, { id: "d", name: "Kelp Bay", visited: true }, { id: "e", name: "Long Reef", visited: false }, { id: "f", name: "Old Quay", visited: false }]} />);
    expect(st()).toBe("3 of 6 lighthouses visited");
  });
});
