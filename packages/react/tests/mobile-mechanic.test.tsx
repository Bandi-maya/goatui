import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { DiagnosticCodeRow } from "../src/components/diagnostic-code-row";
import { BrakePadWearRow } from "../src/components/brake-pad-wear-row";
import { BatteryHealthTile } from "../src/components/battery-health-tile";
import { KeyHandoverRow } from "../src/components/key-handover-row";
import { ParkingAccessNoteRow } from "../src/components/parking-access-note-row";
import { OilGradeSpecChip } from "../src/components/oil-grade-spec-chip";
import { CoolantLevelCheckRow } from "../src/components/coolant-level-check-row";
import { VehicleFaultSymptomChip } from "../src/components/vehicle-fault-symptom-chip";
import { QuoteLineItemRow } from "../src/components/quote-line-item-row";
import { PartsOrderedStatusRow } from "../src/components/parts-ordered-status-row";
import { TyreTreadDepthTile } from "../src/components/tyre-tread-depth-tile";
import { CourtesyCarRequestRow } from "../src/components/courtesy-car-request-row";

describe("mobile mechanic", () => {
  it("diagnostic severity", () => {
    render(<DiagnosticCodeRow code="P0420" severity="high" />);
    expect(screen.getByText("P0420")).toBeTruthy();
    expect(screen.getByText("high")).toBeTruthy();
  });
  it("brake pad states", () => {
    const { rerender } = render(<BrakePadWearRow mmLeft={6} />);
    expect(screen.queryByText(/Replace/)).toBeNull();
    rerender(<BrakePadWearRow mmLeft={3} />);
    expect(screen.getByText(/Replace soon/)).toBeTruthy();
    rerender(<BrakePadWearRow mmLeft={1.5} />);
    expect(screen.getByText(/Replace now/)).toBeTruthy();
  });
  it("battery verdict", () => {
    const { rerender } = render(<BatteryHealthTile healthPct={80} />);
    expect(screen.getByText("Good")).toBeTruthy();
    rerender(<BatteryHealthTile healthPct={55} />);
    expect(screen.getByText("Weak")).toBeTruthy();
    rerender(<BatteryHealthTile healthPct={30} />);
    expect(screen.getByText("Replace")).toBeTruthy();
  });
  it("key handover", () => {
    const fn = vi.fn();
    render(<KeyHandoverRow onDoneChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark handed over" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Handed over" })).toBeTruthy();
  });
  it("parking note", () => {
    render(<ParkingAccessNoteRow location="Gate 3" />);
    expect(screen.getByText("Gate 3")).toBeTruthy();
  });
  it("oil chip", () => {
    const { rerender } = render(<OilGradeSpecChip />);
    expect(screen.getByText("fully synthetic")).toBeTruthy();
    rerender(<OilGradeSpecChip synthetic={false} />);
    expect(screen.getByText("mineral")).toBeTruthy();
  });
  it("coolant top up only when low", () => {
    const { rerender } = render(<CoolantLevelCheckRow level="low" />);
    fireEvent.click(screen.getByRole("button", { name: "Mark topped up" }));
    expect(screen.getByText("Topped up")).toBeTruthy();
    rerender(<CoolantLevelCheckRow level="ok" />);
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("symptom chip", () => {
    render(<VehicleFaultSymptomChip symptom="Pulling left" when="at speed" />);
    expect(screen.getByText("Pulling left")).toBeTruthy();
    expect(screen.getByText("at speed")).toBeTruthy();
  });
  it("quote total", () => {
    render(<QuoteLineItemRow quantity={2} unitPrice={1500} kind="labour" />);
    expect(screen.getByText("3,000")).toBeTruthy();
  });
  it("parts status", () => {
    render(<PartsOrderedStatusRow status="delayed" />);
    expect(screen.getByText("delayed")).toBeTruthy();
  });
  it("tread states", () => {
    const { rerender } = render(<TyreTreadDepthTile depthMm={5} />);
    expect(screen.getByText("Good")).toBeTruthy();
    rerender(<TyreTreadDepthTile depthMm={2.5} />);
    expect(screen.getByText("Replace soon")).toBeTruthy();
    rerender(<TyreTreadDepthTile depthMm={1.2} />);
    expect(screen.getByText("Below legal limit")).toBeTruthy();
  });
  it("courtesy car request", () => {
    const fn = vi.fn();
    render(<CourtesyCarRequestRow onRequestedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Request" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Requested" })).toBeTruthy();
  });
});
