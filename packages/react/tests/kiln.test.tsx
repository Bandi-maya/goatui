import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { KilnClayRow } from "../src/components/kiln-clay-row";
import { KilnFiringRow } from "../src/components/kiln-firing-row";
import { KilnGlazeRow } from "../src/components/kiln-glaze-row";
import { KilnWheelRow } from "../src/components/kiln-wheel-row";
import { KilnDryingRow } from "../src/components/kiln-drying-row";
import { KilnBisqueRow } from "../src/components/kiln-bisque-row";
import { KilnCountRow } from "../src/components/kiln-count-row";
import { KilnShelfRow } from "../src/components/kiln-shelf-row";
import { KilnPickupRow } from "../src/components/kiln-pickup-row";
import { KilnSeriesRow } from "../src/components/kiln-series-row";
import { KilnToolRow } from "../src/components/kiln-tool-row";
import { KilnCreditRow } from "../src/components/kiln-credit-row";

const st = () => screen.getByRole("status").textContent;

describe("pottery class family", () => {
  it("KilnClayRow words weight and price and picks a bag", () => {
    const fn = vi.fn();
    render(<KilnClayRow onSelectedChange={fn} clays={[{ id: "a", name: "Terracotta", grams: 2000, price: 7.5 }, { id: "b", name: "Stoneware", grams: 2500, price: 9 }]} />);
    expect(st()).toBe("Pick a clay");
    expect(screen.getByText("2.5 kg")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("b");
    expect(st()).toBe("Stoneware, 2.5 kg, $9.00");
  });
  it("KilnFiringRow disables a full firing and counts spaces", () => {
    render(<KilnFiringRow slots={[{ id: "a", kiln: "Kiln 1", day: "Fri", cone: "Cone 6", spaces: 8, taken: 7 }, { id: "b", kiln: "Kiln 2", day: "Sat", cone: "Cone 04", spaces: 6, taken: 6 }]} />);
    expect(screen.getByText("1 space left")).toBeTruthy();
    expect(screen.getByText("Full")).toBeTruthy();
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(st()).toBe("Kiln 1, Fri, Cone 6");
  });
  it("KilnGlazeRow names finish and coats", () => {
    render(<KilnGlazeRow defaultSelected="a" glazes={[{ id: "a", name: "Celadon", finish: "gloss", coats: 2 }, { id: "b", name: "Oatmeal", finish: "matte", coats: 1 }]} />);
    expect(st()).toBe("Celadon, gloss, 2 coats");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(st()).toBe("Oatmeal, matte, 1 coat");
  });
  it("KilnWheelRow disables taken wheels", () => {
    render(<KilnWheelRow when="Thu 18:00" wheels={[{ id: "1", label: "1", free: false }, { id: "2", label: "2", free: true }]} />);
    expect((screen.getAllByRole("radio")[0] as HTMLButtonElement).disabled).toBe(true);
    expect(screen.getByText("Taken")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(st()).toBe("Wheel 2, Thu 18:00");
  });
  it("KilnDryingRow names stage and day", () => {
    render(<KilnDryingRow piece="Mug" stages={["Wet", "Leather hard", "Bone dry"]} stageIndex={1} day={2} usualDays={4} />);
    expect(st()).toBe("Leather hard, day 2 of about 4");
    expect(screen.getByText("Done")).toBeTruthy();
    expect(screen.getByText("Now")).toBeTruthy();
  });
  it("KilnBisqueRow words each state", () => {
    const { rerender } = render(<KilnBisqueRow piece="Bowls" state="firing" percent={62} />);
    expect(st()).toBe("Firing, 62 percent");
    rerender(<KilnBisqueRow piece="Bowls" state="cooling" readyOn="Fri 25 Oct" />);
    expect(st()).toBe("Cooling, ready Fri 25 Oct");
    rerender(<KilnBisqueRow piece="Bowls" state="ready" />);
    expect(st()).toBe("Ready for glaze");
  });
  it("KilnCountRow totals pieces", () => {
    render(<KilnCountRow counts={{ made: 2, bisqued: 3, glazed: 2, finished: 4 }} />);
    expect(st()).toBe("11 pieces, 4 finished");
    expect(screen.getByText("Bisque fired")).toBeTruthy();
  });
  it("KilnShelfRow counts spaces", () => {
    render(<KilnShelfRow shelf="Shelf B" rows={2} cols={4} mine={[2, 3]} taken={[1, 5, 6]} />);
    expect(st()).toBe("2 spaces yours, 3 free");
    expect(screen.getAllByText("yours").length).toBe(2);
  });
  it("KilnPickupRow shows pieces ready and picks an open window", () => {
    render(<KilnPickupRow piecesReady={4} lastDay="Fri 8 Nov" windows={[{ id: "a", day: "Wed", time: "17:00", open: false }, { id: "b", day: "Sat", time: "10:00", open: true }]} />);
    expect(screen.getByText("4 pieces ready, collect by Fri 8 Nov")).toBeTruthy();
    expect(screen.getByText("Closed")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(st()).toBe("Sat, 10:00");
  });
  it("KilnSeriesRow counts done and missed sessions", () => {
    render(<KilnSeriesRow series="Wheel" sessions={[{ id: "1", label: "A", state: "done" }, { id: "2", label: "B", state: "missed" }, { id: "3", label: "C", state: "today" }]} />);
    expect(st()).toBe("1 of 3 sessions done, 1 missed");
    expect(screen.getByText("Today")).toBeTruthy();
  });
  it("KilnToolRow toggles a tool and disables one with none left", () => {
    const fn = vi.fn();
    render(<KilnToolRow onBorrowedChange={fn} tools={[{ id: "a", name: "Rib", left: 3 }, { id: "b", name: "Wire", left: 0 }]} />);
    expect(st()).toBe("Bringing all my own");
    expect((screen.getAllByRole("button")[1] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("button")[0]);
    expect(fn).toHaveBeenCalledWith(["a"]);
    expect(st()).toBe("1 of 2 tools borrowed");
  });
  it("KilnCreditRow sums applied and pending credit", () => {
    render(<KilnCreditRow allowance={30} credits={[{ id: "a", piece: "Bowl", date: "Tue", amount: 12, state: "applied" }, { id: "b", piece: "Vase", date: "Fri", amount: 8, state: "pending" }]} />);
    expect(st()).toBe("Applied $12.00 of $30.00, $8.00 pending");
    expect(screen.getByRole("meter").getAttribute("aria-valuenow")).toBe("12");
  });
});
