import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { OpticRxRow } from "../src/components/optic-rx-row";
import { OpticFitRow } from "../src/components/optic-fit-row";
import { OpticCoatRow } from "../src/components/optic-coat-row";
import { OpticSupplyRow } from "../src/components/optic-supply-row";
import { OpticFieldRow } from "../src/components/optic-field-row";
import { OpticPdRow } from "../src/components/optic-pd-row";
import { OpticReadyRow } from "../src/components/optic-ready-row";
import { OpticRecallRow } from "../src/components/optic-recall-row";
import { OpticTintRow } from "../src/components/optic-tint-row";
import { OpticThickRow } from "../src/components/optic-thick-row";
import { OpticAdjustRow } from "../src/components/optic-adjust-row";
import { OpticClaimRow } from "../src/components/optic-claim-row";

describe("optician family", () => {
  it("OpticRxRow shows values and dashes", () => {
    render(<OpticRxRow issuedOn="3 Mar 2024" eyes={[{ id: "r", eye: "Right", sphere: "-2.25" }]} />);
    expect(screen.getByText("-2.25")).toBeTruthy();
    expect(screen.getAllByText("-").length).toBe(3);
    expect(screen.getByRole("status").textContent).toBe("Issued 3 Mar 2024");
  });
  it("OpticFitRow counts measures that fit", () => {
    render(<OpticFitRow frame="Harbour" measures={[{ id: "a", label: "Bridge", value: "18 mm", state: "fits" }, { id: "b", label: "Temple", value: "140 mm", state: "loose" }]} />);
    expect(screen.getByText("Loose")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("1 of 2 measures fit");
  });
  it("OpticCoatRow totals the extra fee", () => {
    const fn = vi.fn();
    render(<OpticCoatRow onChosenChange={fn} coatings={[{ id: "a", name: "Anti glare", fee: 25 }, { id: "b", name: "UV filter", fee: 0 }]} />);
    expect(screen.getByRole("status").textContent).toBe("No coating chosen");
    fireEvent.click(screen.getByRole("button", { name: /Anti glare/ }));
    expect(fn).toHaveBeenCalledWith(["a"]);
    expect(screen.getByRole("status").textContent).toBe("1 coating, $25.00 extra");
  });
  it("OpticSupplyRow works out days and low state", () => {
    const { rerender } = render(<OpticSupplyRow wearType="Daily" boxSize={30} lensesLeft={18} />);
    expect(screen.getByRole("status").textContent).toBe("About 9 days left");
    rerender(<OpticSupplyRow wearType="Daily" boxSize={30} lensesLeft={6} />);
    expect(screen.getByRole("status").textContent).toBe("Running low, 3 days left");
    rerender(<OpticSupplyRow wearType="Daily" boxSize={30} lensesLeft={0} />);
    expect(screen.getByRole("status").textContent).toBe("None left");
  });
  it("OpticFieldRow counts missed points", () => {
    render(<OpticFieldRow eyes={[{ id: "r", eye: "Right eye", points: 54, missed: 0 }, { id: "l", eye: "Left eye", points: 54, missed: 3 }]} />);
    expect(screen.getByText("3 of 54 points missed")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("3 points missed in all");
  });
  it("OpticPdRow writes the distance and shares", () => {
    render(<OpticPdRow far={62} near={59} right={31} left={31} />);
    expect(screen.getByText("62 mm")).toBeTruthy();
    expect(screen.getByText("59 mm")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("Distance 62 mm");
  });
  it("OpticReadyRow turns to Ready to collect when all are ready", () => {
    const { rerender } = render(<OpticReadyRow order="GL-1" items={[{ id: "a", name: "Frames", ready: true }, { id: "b", name: "Lenses", ready: false }]} />);
    expect(screen.getByRole("status").textContent).toBe("1 of 2 items ready");
    rerender(<OpticReadyRow order="GL-1" items={[{ id: "a", name: "Frames", ready: true }, { id: "b", name: "Lenses", ready: true }]} />);
    expect(screen.getByRole("status").textContent).toBe("Ready to collect");
  });
  it("OpticRecallRow words due, soon and overdue", () => {
    const { rerender } = render(<OpticRecallRow lastOn="a" dueOn="b" monthsSince={10} intervalMonths={24} />);
    expect(screen.getByRole("status").textContent).toBe("Due in 14 months");
    rerender(<OpticRecallRow lastOn="a" dueOn="b" monthsSince={25} intervalMonths={24} />);
    expect(screen.getByRole("status").textContent).toBe("Overdue by 1 month");
  });
  it("OpticTintRow picks a tint and writes the category", () => {
    const fn = vi.fn();
    render(<OpticTintRow onSelectedChange={fn} tints={[{ id: "a", name: "Grey", category: 3, lightPercent: 15 }, { id: "b", name: "Brown", category: 2, lightPercent: 30 }]} />);
    expect(screen.getByRole("status").textContent).toBe("Pick a tint");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByRole("status").textContent).toBe("Brown, category 2, 30% light passes");
  });
  it("OpticThickRow picks an index and shows the edge", () => {
    render(<OpticThickRow defaultSelected="b" options={[{ id: "a", index: "1.50", edgeMm: 6 }, { id: "b", index: "1.67", edgeMm: 4, fee: 55 }]} />);
    expect(screen.getByRole("status").textContent).toBe("Index 1.67, edge 4 mm");
    expect(screen.getByText("6 mm edge, Included")).toBeTruthy();
  });
  it("OpticAdjustRow counts jobs done", () => {
    render(<OpticAdjustRow glasses="Harbour" jobs={[{ id: "a", job: "Nose pads", state: "done" }, { id: "b", job: "Arms", state: "working", note: "Ready in 20 min" }]} />);
    expect(screen.getByText("Working on it, Ready in 20 min")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("1 of 2 jobs done");
  });
  it("OpticClaimRow works out the balance by state", () => {
    const { rerender } = render(<OpticClaimRow voucher="Eye care" value={60} total={140} state="accepted" />);
    expect(screen.getByRole("status").textContent).toBe("Balance to pay $80.00");
    rerender(<OpticClaimRow voucher="Eye care" value={60} total={140} state="declined" />);
    expect(screen.getByRole("status").textContent).toBe("Balance to pay $140.00");
    expect(screen.getByText("Claim declined")).toBeTruthy();
  });
});
