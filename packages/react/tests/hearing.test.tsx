import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HearTestRow } from "../src/components/hear-test-row";
import { HearSideRow } from "../src/components/hear-side-row";
import { HearBatteryRow } from "../src/components/hear-battery-row";
import { HearDomeRow } from "../src/components/hear-dome-row";
import { HearProgrammeRow } from "../src/components/hear-programme-row";
import { HearWaxRow } from "../src/components/hear-wax-row";
import { HearVisitRow } from "../src/components/hear-visit-row";
import { HearWarrantyRow } from "../src/components/hear-warranty-row";
import { HearKitRow } from "../src/components/hear-kit-row";
import { HearLoanRow } from "../src/components/hear-loan-row";
import { HearRepairRow } from "../src/components/hear-repair-row";
import { HearRemindRow } from "../src/components/hear-remind-row";

describe("hearing family", () => {
  it("HearTestRow states days to the next test and overdue", () => {
    const { rerender } = render(<HearTestRow testedOn="12 Mar 2024" nextOn="12 Mar 2025" daysToNext={80} />);
    expect(screen.getByRole("status").textContent).toBe("Next test in 80 days");
    rerender(<HearTestRow testedOn="a" nextOn="b" daysToNext={-1} />);
    expect(screen.getByRole("status").textContent).toBe("Overdue by 1 day");
  });
  it("HearSideRow picks a side", () => {
    const fn = vi.fn();
    render(<HearSideRow onSelectedChange={fn} options={[{ id: "left" }, { id: "right" }, { id: "both" }]} />);
    expect(screen.getByRole("status").textContent).toBe("Pick a side");
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(fn).toHaveBeenCalledWith("right");
    expect(screen.getByRole("status").textContent).toBe("Right ear");
  });
  it("HearBatteryRow words the low state and counts low aids", () => {
    render(<HearBatteryRow aids={[{ id: "l", side: "Left", daysLeft: 6 }, { id: "r", side: "Right", daysLeft: 0 }]} />);
    expect(screen.getByText("About 6 days left")).toBeTruthy();
    expect(screen.getByText("Replace now")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("1 of 2 aids running low");
  });
  it("HearDomeRow keeps a size for each ear", () => {
    render(<HearDomeRow defaultLeft="m" defaultRight="m" sizes={[{ id: "m", label: "M", mm: 8 }, { id: "l", label: "L", mm: 10 }]} />);
    expect(screen.getByRole("status").textContent).toBe("Left M, right M, same size");
    fireEvent.click(screen.getAllByRole("radio")[3]);
    expect(screen.getByRole("status").textContent).toBe("Left M, right L, sizes differ");
  });
  it("HearProgrammeRow writes programme and volume and stops at the top", () => {
    render(<HearProgrammeRow defaultSelected="b" defaultVolume={5} programmes={[{ id: "a", name: "Everyday" }, { id: "b", name: "Restaurant" }]} />);
    expect(screen.getByRole("status").textContent).toBe("Programme 2 of 2, Restaurant, volume 5 of 5");
    expect((screen.getByRole("button", { name: "Louder" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Quieter" }));
    expect(screen.getByRole("status").textContent).toContain("volume 4 of 5");
  });
  it("HearWaxRow counts clear ears", () => {
    render(<HearWaxRow checks={[{ id: "l", ear: "Left ear", result: "clear" }, { id: "r", ear: "Right ear", result: "blocked" }]} />);
    expect(screen.getByText("Blocked")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("1 of 2 ears clear");
  });
  it("HearVisitRow names the next visit and reschedules it", () => {
    const fn = vi.fn();
    render(<HearVisitRow onReschedule={fn} visits={[{ id: "a", label: "Fitting", date: "1 Oct", state: "done" }, { id: "b", label: "Adjustment", date: "22 Oct", state: "next" }]} />);
    expect(screen.getByRole("status").textContent).toBe("Visit 2 of 2 is next, 22 Oct");
    fireEvent.click(screen.getByRole("button", { name: "Reschedule" }));
    expect(fn).toHaveBeenCalledWith("b");
  });
  it("HearWarrantyRow words each term and counts running terms", () => {
    render(<HearWarrantyRow terms={[{ id: "a", name: "Parts", endsOn: "x", daysLeft: 214 }, { id: "b", name: "Loss", endsOn: "y", daysLeft: 20 }, { id: "c", name: "Adjust", endsOn: "z", daysLeft: -3 }]} />);
    expect(screen.getByText("Covered, 214 days left")).toBeTruthy();
    expect(screen.getByText("Ends in 20 days")).toBeTruthy();
    expect(screen.getByText("Ended 3 days ago")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("2 of 3 terms still running");
  });
  it("HearKitRow toggles an item", () => {
    const fn = vi.fn();
    render(<HearKitRow onHaveChange={fn} items={[{ id: "a", name: "Brush" }, { id: "b", name: "Wipes" }]} />);
    expect(screen.getByRole("status").textContent).toBe("0 of 2 in the kit");
    fireEvent.click(screen.getByRole("button", { name: /Wipes/ }));
    expect(fn).toHaveBeenCalledWith(["b"]);
    expect(screen.getByRole("status").textContent).toBe("1 of 2 in the kit");
  });
  it("HearLoanRow words overdue and returned", () => {
    render(<HearLoanRow model="Loan aid" serial="LN-1" lentOn="a" dueOn="b" daysLeft={-2} />);
    expect(screen.getByRole("status").textContent).toBe("Overdue by 2 days");
    fireEvent.click(screen.getByRole("button", { name: /Returned/ }));
    expect(screen.getByRole("status").textContent).toBe("Returned");
  });
  it("HearRepairRow marks the current stage", () => {
    render(<HearRepairRow item="Right aid" current="b" stages={[{ id: "a", label: "Received" }, { id: "b", label: "At the lab" }, { id: "c", label: "Ready" }]} />);
    expect(screen.getByRole("status").textContent).toBe("Stage 2 of 3, At the lab");
    expect(document.querySelector('[aria-current="step"]')?.textContent).toContain("At the lab");
  });
  it("HearRemindRow switches reminders and lists them", () => {
    const fn = vi.fn();
    render(<HearRemindRow appointment="Check" when="Tue" onOnChange={fn} channels={[{ id: "t", label: "Text message", lead: "1 day before" }, { id: "e", label: "Email", lead: "2 days before" }]} />);
    expect(screen.getByRole("status").textContent).toBe("No reminders on");
    fireEvent.click(screen.getByRole("switch", { name: "Text message" }));
    expect(fn).toHaveBeenCalledWith(["t"]);
    expect(screen.getByRole("status").textContent).toBe("1 reminder on: Text message, 1 day before");
  });
});
