import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DispatchbikePickupRow } from "../src/components/dispatchbike-pickup-row";
import { DispatchbikeDropRow } from "../src/components/dispatchbike-drop-row";
import { DispatchbikeLoadRow } from "../src/components/dispatchbike-load-row";
import { DispatchbikeLegRow } from "../src/components/dispatchbike-leg-row";
import { DispatchbikeRiderRow } from "../src/components/dispatchbike-rider-row";
import { DispatchbikeQueueRow } from "../src/components/dispatchbike-queue-row";
import { DispatchbikeZoneRow } from "../src/components/dispatchbike-zone-row";
import { DispatchbikeHandRow } from "../src/components/dispatchbike-hand-row";
import { DispatchbikeTallyRow } from "../src/components/dispatchbike-tally-row";
import { DispatchbikeTagRow } from "../src/components/dispatchbike-tag-row";
import { DispatchbikeLateRow } from "../src/components/dispatchbike-late-row";
import { DispatchbikeSwapRow } from "../src/components/dispatchbike-swap-row";

const st = () => screen.getByRole("status").textContent;
const riders = [{ id: "a", name: "Asha", state: "free" as const, jobs: 6 }, { id: "b", name: "Tomas", state: "busy" as const, jobs: 1 }];

describe("Dispatchbike family", () => {
  it("Pickup within window", () => { render(<DispatchbikePickupRow etaMin={8} windowMin={10} />); expect(st()).toBe("Pickup in 8 min, within the 10 min window"); });
  it("Pickup past window", () => { render(<DispatchbikePickupRow etaMin={14} windowMin={10} />); expect(st()).toBe("Pickup in 14 min, 4 min past the 10 min window"); });
  it("Drop partial", () => { render(<DispatchbikeDropRow done={3} total={5} />); expect(st()).toBe("Drop 3 of 5 done, 2 left"); });
  it("Drop all", () => { render(<DispatchbikeDropRow done={5} total={5} />); expect(st()).toBe("All 5 drops done"); });
  it("Load spare", () => { render(<DispatchbikeLoadRow parcels={[2.5, 3, 2]} limitKg={10} />); expect(st()).toBe("Bag 7.5 kg of 10 kg, 2.5 kg spare"); });
  it("Load over", () => { render(<DispatchbikeLoadRow parcels={[6, 5]} limitKg={10} />); expect(st()).toBe("Bag 11 kg of 10 kg, 1 kg over"); });
  it("Leg", () => { render(<DispatchbikeLegRow km={4.2} kmh={15} />); expect(st()).toBe("Leg 4.2 km, about 17 min at 15 km/h"); });
  it("Rider pick prompt and select", () => {
    const seen: string[] = [];
    render(<DispatchbikeRiderRow riders={riders} onSelectedChange={(i) => seen.push(i)} />);
    expect(st()).toBe("Pick a rider");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(seen).toEqual(["b"]);
    expect(st()).toBe("Tomas, on a job, 1 job");
  });
  it("Rider arrow keys", () => {
    render(<DispatchbikeRiderRow riders={riders} defaultSelected="a" />);
    fireEvent.keyDown(screen.getAllByRole("radio")[0], { key: "ArrowRight" });
    expect(st()).toBe("Tomas, on a job, 1 job");
  });
  it("Queue", () => { render(<DispatchbikeQueueRow ages={[3, 6, 14, 9]} limitMin={10} />); expect(st()).toBe("4 jobs waiting, 1 past the 10 min limit, oldest 14 min"); });
  it("Queue empty", () => { render(<DispatchbikeQueueRow ages={[]} limitMin={10} />); expect(st()).toBe("No jobs waiting"); });
  it("Zone bare", () => { render(<DispatchbikeZoneRow zones={[{ id: "a", label: "Docks", jobs: 4, riders: 2 }, { id: "b", label: "Old town", jobs: 3, riders: 0 }, { id: "c", label: "Campus", jobs: 0, riders: 1 }]} />); expect(st()).toBe("1 of 3 zones without a rider"); });
  it("Zone covered", () => { render(<DispatchbikeZoneRow zones={[{ id: "a", label: "Docks", jobs: 4, riders: 2 }]} />); expect(st()).toBe("All 1 zone covered"); });
  it("Hand mid", () => { render(<DispatchbikeHandRow step={1} />); expect(st()).toBe("Step 2 of 3, On the way"); });
  it("Hand last", () => { render(<DispatchbikeHandRow step={2} />); expect(st()).toBe("Handed over"); });
  it("Tally short", () => { render(<DispatchbikeTallyRow done={18} target={25} />); expect(st()).toBe("Shift 18 of 25 jobs, 7 to target"); });
  it("Tally met", () => { render(<DispatchbikeTallyRow done={25} target={25} />); expect(st()).toBe("Shift 25 of 25 jobs, target met"); });
  it("Tag fits", () => { render(<DispatchbikeTagRow parcel={[30, 25, 20]} bag={[45, 35, 25]} />); expect(st()).toBe("Parcel 30 x 25 x 20 cm, fits the 45 x 35 x 25 cm bag"); });
  it("Tag over", () => { render(<DispatchbikeTagRow parcel={[50, 25, 30]} bag={[45, 35, 25]} />); expect(st()).toBe("Parcel 50 x 25 x 30 cm, over the bag on width and depth"); });
  it("Late", () => { render(<DispatchbikeLateRow over={[-2, 0, 6, -4]} />); expect(st()).toBe("1 of 4 late, worst 6 min"); });
  it("Late none", () => { render(<DispatchbikeLateRow over={[-2, 0]} />); expect(st()).toBe("All 2 on time"); });
  it("Swap spare", () => { render(<DispatchbikeSwapRow pct={62} kmPerPct={0.5} runKm={24} />); expect(st()).toBe("Battery 62%, 31 km range, 7 km spare on the 24 km run"); });
  it("Swap short", () => { render(<DispatchbikeSwapRow pct={18} kmPerPct={0.5} runKm={12} />); expect(st()).toBe("Battery 18%, 9 km range, swap due, 3 km short of the 12 km run"); });
});
