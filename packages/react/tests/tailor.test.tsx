import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { GarmentDropoffTicketRow } from "../src/components/garment-dropoff-ticket-row";
import { HemTakeInMeasureRow } from "../src/components/hem-takein-measure-row";
import { AlterationFittingSlotRow } from "../src/components/alteration-fitting-slot-row";
import { AlterationPriceRow } from "../src/components/alteration-price-row";
import { RushUpgradeRow } from "../src/components/rush-upgrade-row";
import { FabricSwatchChoiceRow } from "../src/components/fabric-swatch-choice-row";
import { GarmentRailReadyRow } from "../src/components/garment-rail-ready-row";
import { RepairJobRow } from "../src/components/repair-job-row";
import { MadeToMeasureStageRow } from "../src/components/made-to-measure-stage-row";
import { MeasurementHistoryTile } from "../src/components/measurement-history-tile";
import { BenchWorkloadTile } from "../src/components/bench-workload-tile";
import { GarmentPhotoRow } from "../src/components/garment-photo-row";

describe("tailor family", () => {
  it("GarmentDropoffTicketRow words due, today and overdue and lists jobs", () => {
    const { rerender } = render(<GarmentDropoffTicketRow ticket="T-1" garment="Jacket" customer="Maya" jobs={["Hem", "Waist"]} daysUntilDue={3} />);
    expect(screen.getByText("Due in 3 days")).toBeTruthy();
    expect(screen.getByText("Jacket, Maya")).toBeTruthy();
    expect(screen.getByText("Waist")).toBeTruthy();
    rerender(<GarmentDropoffTicketRow ticket="T-1" garment="Jacket" customer="Maya" jobs={[]} daysUntilDue={0} />);
    expect(screen.getByText("Due today")).toBeTruthy();
    rerender(<GarmentDropoffTicketRow ticket="T-1" garment="Jacket" customer="Maya" jobs={[]} daysUntilDue={-1} />);
    expect(screen.getByText("Overdue by 1 day")).toBeTruthy();
  });
  it("HemTakeInMeasureRow words the change and confirms", () => {
    const fn = vi.fn();
    const { rerender } = render(<HemTakeInMeasureRow area="Hem" currentCm={102} targetCm={99} onConfirmedChange={fn} />);
    expect(screen.getByText("102 cm to 99 cm")).toBeTruthy();
    expect(screen.getByText("Take in 3 cm")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Confirm measurement" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Take in 3 cm, confirmed")).toBeTruthy();
    rerender(<HemTakeInMeasureRow area="Waist" currentCm={84} targetCm={86.5} confirmed={false} />);
    expect(screen.getByText("Let out 2.5 cm")).toBeTruthy();
    rerender(<HemTakeInMeasureRow area="Waist" currentCm={84} targetCm={84} confirmed={false} />);
    expect(screen.getByText("No change")).toBeTruthy();
  });
  it("AlterationFittingSlotRow words each status and marks arrived", () => {
    const fn = vi.fn();
    const { rerender } = render(<AlterationFittingSlotRow customer="Maya" time="10:00" garment="Jacket" minutes={20} status="booked" onArrive={fn} />);
    expect(screen.getByText("10:00, Maya")).toBeTruthy();
    expect(screen.getByText("Jacket, 20 min")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Mark arrived" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<AlterationFittingSlotRow customer="Maya" time="10:00" garment="Jacket" minutes={20} status="arrived" onArrive={fn} />);
    expect(screen.getByText("Arrived")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<AlterationFittingSlotRow customer="Maya" time="10:00" garment="Jacket" minutes={20} status="done" />);
    expect(screen.getByText("Fitting done")).toBeTruthy();
  });
  it("AlterationPriceRow toggles added and reports", () => {
    const fn = vi.fn();
    render(<AlterationPriceRow service="Hem" price={14} currency="$" turnaround="3 days" onAddedChange={fn} />);
    expect(screen.getByText("$14.00, 3 days")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add to ticket" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("RushUpgradeRow switches between standard and rush", () => {
    const fn = vi.fn();
    render(<RushUpgradeRow standardReady="Fri" rushReady="Wed" fee={10} currency="$" onRushChange={fn} />);
    expect(screen.getByText("Standard, ready Fri")).toBeTruthy();
    const sw = screen.getByRole("switch", { name: "Rush service" });
    expect(sw.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(sw);
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Rush, ready Wed, +$10.00")).toBeTruthy();
  });
  it("RushUpgradeRow stays controlled", () => {
    render(<RushUpgradeRow standardReady="Fri" rushReady="Wed" fee={10} rush={false} />);
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByText("Standard, ready Fri")).toBeTruthy();
  });
  it("FabricSwatchChoiceRow picks, shows Selected and moves with arrows", () => {
    const fn = vi.fn();
    const sw = [{ id: "a", name: "Charcoal", pattern: "plain" as const, composition: "wool" }, { id: "b", name: "Navy pinstripe", pattern: "stripe" as const }, { id: "c", name: "Tweed", pattern: "herringbone" as const }];
    render(<FabricSwatchChoiceRow swatches={sw} defaultSelected="a" onSelectedChange={fn} />);
    expect(screen.getByRole("radiogroup")).toBeTruthy();
    expect(screen.getByText("plain, wool")).toBeTruthy();
    expect(screen.getAllByText("Selected").length).toBe(1);
    fireEvent.click(screen.getByRole("radio", { name: /Navy pinstripe/ }));
    expect(fn).toHaveBeenLastCalledWith("b");
    expect(screen.getByRole("radio", { name: /Navy pinstripe/ }).getAttribute("aria-checked")).toBe("true");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Navy pinstripe/ }), { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("c");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Tweed/ }), { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("a");
  });
  it("GarmentRailReadyRow words paid and balance and hands over", () => {
    const fn = vi.fn();
    const { rerender } = render(<GarmentRailReadyRow position="Rail B, slot 14" ticket="T-1" garment="Jacket" balance={0} onHandOver={fn} />);
    expect(screen.getByText("Ready, paid")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Hand over" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<GarmentRailReadyRow position="Rail B, slot 15" ticket="T-2" garment="Trousers" balance={12} currency="$" />);
    expect(screen.getByText("Ready, balance due $12.00")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("RepairJobRow words kind, count and state", () => {
    const { rerender } = render(<RepairJobRow kind="patch" location="Left knee" price={12} currency="$" state="waiting" />);
    expect(screen.getByText("Patch")).toBeTruthy();
    expect(screen.getByText("Left knee, $12.00")).toBeTruthy();
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<RepairJobRow kind="zip" location="Front" price={22} state="working" />);
    expect(screen.getByText("Zip replacement")).toBeTruthy();
    expect(screen.getByText("In progress")).toBeTruthy();
    rerender(<RepairJobRow kind="button" count={3} location="Cuffs" price={6} state="done" />);
    expect(screen.getByText("Button, 3")).toBeTruthy();
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("MadeToMeasureStageRow words the stage and marks the step", () => {
    const { rerender } = render(<MadeToMeasureStageRow suit="Suit" stage={3} eta="Ready 14 Nov" />);
    expect(screen.getByText("Stage 3 of 6, Cut")).toBeTruthy();
    expect(screen.getByText("Measured, done")).toBeTruthy();
    expect(screen.getByText("Ready 14 Nov")).toBeTruthy();
    expect(screen.getAllByRole("listitem").filter((li) => li.getAttribute("aria-current") === "step").length).toBe(1);
    rerender(<MadeToMeasureStageRow suit="Suit" stage={99} />);
    expect(screen.getByText("Stage 6 of 6, Ready")).toBeTruthy();
    rerender(<MadeToMeasureStageRow suit="Suit" stage={2} stages={["A", "B"]} />);
    expect(screen.getByText("Stage 2 of 2, B")).toBeTruthy();
  });
  it("MeasurementHistoryTile shows the latest, the change and earlier entries", () => {
    const { rerender } = render(<MeasurementHistoryTile customer="Maya" measure="Waist" entries={[{ date: "12 Jan", value: 80 }, { date: "12 Mar", value: 78 }, { date: "9 Sep", value: 76 }]} />);
    expect(screen.getByText("Down 2 cm since 12 Mar")).toBeTruthy();
    expect(screen.getByText("12 Jan: 80 cm")).toBeTruthy();
    rerender(<MeasurementHistoryTile customer="Maya" measure="Waist" entries={[{ date: "a", value: 76 }, { date: "b", value: 78.5 }]} />);
    expect(screen.getByText("Up 2.5 cm since a")).toBeTruthy();
    rerender(<MeasurementHistoryTile customer="Maya" measure="Waist" entries={[{ date: "a", value: 76 }, { date: "b", value: 76 }]} />);
    expect(screen.getByText("Unchanged")).toBeTruthy();
    rerender(<MeasurementHistoryTile customer="Maya" measure="Waist" entries={[]} />);
    expect(screen.getByText("No measurements yet")).toBeTruthy();
  });
  it("BenchWorkloadTile words room, busy and full", () => {
    const { rerender } = render(<BenchWorkloadTile bench="Bench 1" booked={14} capacity={30} jobs={9} />);
    expect(screen.getByText("Room for more, 9 jobs in the queue")).toBeTruthy();
    rerender(<BenchWorkloadTile bench="Bench 1" booked={26} capacity={30} jobs={1} />);
    expect(screen.getByText("Busy, 1 job in the queue")).toBeTruthy();
    rerender(<BenchWorkloadTile bench="Bench 1" booked={30} capacity={30} jobs={21} />);
    expect(screen.getByText("Full, 21 jobs in the queue")).toBeTruthy();
    rerender(<BenchWorkloadTile bench="Bench 1" booked={20} capacity={30} jobs={2} busyAt={0.6} />);
    expect(screen.getByText("Busy, 2 jobs in the queue")).toBeTruthy();
  });
  it("GarmentPhotoRow shows images, placeholders, a count and adds", () => {
    const fn = vi.fn();
    render(<GarmentPhotoRow garment="Jacket" photos={[{ label: "Front", src: "/a.jpg" }, { label: "Sleeve" }, { label: "Lining" }, { label: "Label" }]} onAdd={fn} />);
    expect(screen.getByAltText("Jacket, Front")).toBeTruthy();
    expect(screen.getAllByText("No photo yet").length).toBe(2);
    expect(screen.getByText("+1 more")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add photo" }));
    expect(fn).toHaveBeenCalledTimes(1);
  });
});
