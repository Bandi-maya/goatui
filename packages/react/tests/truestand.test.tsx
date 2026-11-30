import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TruestandWobbleRow } from "../src/components/truestand-wobble-row";
import { TruestandHopRow } from "../src/components/truestand-hop-row";
import { TruestandDishRow } from "../src/components/truestand-dish-row";
import { TruestandSpokeRow } from "../src/components/truestand-spoke-row";
import { TruestandSpreadRow } from "../src/components/truestand-spread-row";
import { TruestandRimRow } from "../src/components/truestand-rim-row";
import { TruestandHubRow } from "../src/components/truestand-hub-row";
import { TruestandPassRow } from "../src/components/truestand-pass-row";
import { TruestandTurnRow } from "../src/components/truestand-turn-row";
import { TruestandPlayRow } from "../src/components/truestand-play-row";
import { TruestandTimeRow } from "../src/components/truestand-time-row";
import { TruestandReadyRow } from "../src/components/truestand-ready-row";

const st = () => screen.getByRole("status").textContent;

describe("Truestand family", () => {
  it("Wobble", () => { render(<TruestandWobbleRow readings={[0.2, 0.4, 0.8, 0.3, 0.6, 0.1]} limitMm={0.5} />); expect(st()).toBe("Worst 0.8 mm at stop 3 of 6, 2 stops over the 0.5 mm limit"); });
  it("Wobble ok", () => { render(<TruestandWobbleRow readings={[0.1, 0.2]} limitMm={0.5} />); expect(st()).toBe("All 2 stops within the 0.5 mm limit"); });
  it("Hop", () => { render(<TruestandHopRow hopMm={0.4} limitMm={0.5} />); expect(st()).toBe("Hop 0.4 mm, within the 0.5 mm limit"); });
  it("Hop over", () => { render(<TruestandHopRow hopMm={0.9} limitMm={0.5} />); expect(st()).toBe("Hop 0.9 mm, 0.4 mm over the 0.5 mm limit"); });
  it("Dish right", () => { render(<TruestandDishRow offsetMm={1.2} limitMm={1} />); expect(st()).toBe("Dish 1.2 mm to the right, over the 1 mm limit"); });
  it("Dish left", () => { render(<TruestandDishRow offsetMm={-0.5} limitMm={1} />); expect(st()).toBe("Dish 0.5 mm to the left, within the 1 mm limit"); });
  it("Dish centred", () => { render(<TruestandDishRow offsetMm={0} limitMm={1} />); expect(st()).toBe("Dish centred within 1 mm"); });
  it("Spoke", () => { render(<TruestandSpokeRow tensions={[100, 102, 98, 120, 80, 101]} target={100} bandPct={10} />); expect(st()).toBe("2 of 6 spokes outside the 100 kgf band of 10%"); });
  it("Spoke ok", () => { render(<TruestandSpokeRow tensions={[100, 101]} target={100} bandPct={10} />); expect(st()).toBe("All 2 spokes in the 100 kgf band of 10%"); });
  it("Spread", () => { render(<TruestandSpreadRow avg={105} minKgf={95} maxKgf={114} limitPct={15} />); expect(st()).toBe("Average 105 kgf, spread 18%, over the 15% limit"); });
  it("Spread ok", () => { render(<TruestandSpreadRow avg={105} minKgf={100} maxKgf={110} limitPct={15} />); expect(st()).toBe("Average 105 kgf, spread 10%, within the 15% limit"); });
  it("Pass", () => { render(<TruestandPassRow done={2} planned={4} />); expect(st()).toBe("Pass 2 of 4 done, 2 left"); });
  it("Pass done", () => { render(<TruestandPassRow done={4} planned={4} />); expect(st()).toBe("All 4 passes done"); });
  it("Turn", () => { render(<TruestandTurnRow moves={[2, 2, 1, 1, -1, -1]} />); expect(st()).toBe("6 moves, 4 tighter, 2 looser, net 1 turn"); });
  it("Turn half", () => { render(<TruestandTurnRow moves={[1, 1, 2, -1, -1, 0]} />); expect(st()).toBe("6 moves, 3 tighter, 2 looser, net 0.5 turns"); });
  it("Play", () => { render(<TruestandPlayRow playMm={0.1} limitMm={0.2} />); expect(st()).toBe("Bearing play 0.1 mm, within the 0.2 mm limit"); });
  it("Play over", () => { render(<TruestandPlayRow playMm={0.4} limitMm={0.2} />); expect(st()).toBe("Bearing play 0.4 mm, 0.2 mm over the 0.2 mm limit"); });
  it("Time", () => { render(<TruestandTimeRow min={45} rate={60} />); expect(st()).toBe("45 min at $60.00 an hour, $45.00"); });
  it("Time long", () => { render(<TruestandTimeRow min={90} rate={60} />); expect(st()).toBe("90 min at $60.00 an hour, $90.00"); });
  it("Ready", () => { render(<TruestandReadyRow jobs={[{ id: "a", label: "Front 700c", stage: "ready" }, { id: "b", label: "Rear 700c", stage: "stand" }, { id: "c", label: "Front 26 in", stage: "waiting" }, { id: "d", label: "Rear 26 in", stage: "waiting" }]} />); expect(st()).toBe("1 ready, 1 on the stand, 2 waiting"); });
  it("Rim prompt and pick", () => {
    const seen: string[] = [];
    render(<TruestandRimRow rims={[{ id: "a", name: "700c", mm: 622 }, { id: "b", name: "650b", mm: 584 }, { id: "c", name: "26 in", mm: 559 }]} onSelectedChange={(i) => seen.push(i)} />);
    expect(st()).toBe("Pick a rim");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(seen).toEqual(["b"]);
    expect(st()).toBe("584 mm, 650b");
  });
  it("Rim arrow keys", () => {
    render(<TruestandRimRow defaultSelected="a" rims={[{ id: "a", name: "700c", mm: 622 }, { id: "b", name: "650b", mm: 584 }, { id: "c", name: "26 in", mm: 559 }]} />);
    fireEvent.keyDown(screen.getAllByRole("radio")[0], { key: "ArrowRight" });
    expect(st()).toBe("584 mm, 650b");
  });
  it("Hub prompt and pick", () => {
    const seen: number[] = [];
    render(<TruestandHubRow onSelectedChange={(n) => seen.push(n)} />);
    expect(st()).toBe("Pick a hub width");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(seen).toEqual([110]);
    expect(st()).toBe("110 mm hub");
  });
});
