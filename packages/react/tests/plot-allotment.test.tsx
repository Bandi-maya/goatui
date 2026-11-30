import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PlotSizeRow } from "../src/components/plot-size-row";
import { PlotRentDueRow } from "../src/components/plot-rent-due-row";
import { PlotCompostTurnRow } from "../src/components/plot-compost-turn-row";
import { PlotSeedSwapRow } from "../src/components/plot-seed-swap-row";
import { PlotHarvestWeightRow } from "../src/components/plot-harvest-weight-row";
import { PlotWorkPartyRow } from "../src/components/plot-work-party-row";
import { PlotBoundaryCheckRow } from "../src/components/plot-boundary-check-row";
import { PlotFrostWarningRow } from "../src/components/plot-frost-warning-row";
import { PlotSharedHoseRow } from "../src/components/plot-shared-hose-row";
import { PlotGateLockedRow } from "../src/components/plot-gate-locked-row";
import { PlotWheelbarrowReturnedRow } from "../src/components/plot-wheelbarrow-returned-row";
import { PlotNoticeBoardRow } from "../src/components/plot-notice-board-row";

describe("vet clinic visit", () => {
  it("PlotSizeRow", () => {
    const { rerender } = render(<PlotSizeRow />);
    expect(screen.getByText("Not marked")).toBeTruthy();
    rerender(<PlotSizeRow marked />);
    expect(screen.getByText("Marked")).toBeTruthy();
  });
  it("PlotRentDueRow", () => {
    const { rerender } = render(<PlotRentDueRow />);
    expect(screen.getByText("Due")).toBeTruthy();
    rerender(<PlotRentDueRow paid />);
    expect(screen.getByText("Paid")).toBeTruthy();
  });
  it("PlotCompostTurnRow", () => {
    const { rerender } = render(<PlotCompostTurnRow />);
    expect(screen.getByText("Not turned")).toBeTruthy();
    rerender(<PlotCompostTurnRow turned />);
    expect(screen.getByText("Turned")).toBeTruthy();
  });
  it("PlotSeedSwapRow", () => {
    const { rerender } = render(<PlotSeedSwapRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<PlotSeedSwapRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("PlotHarvestWeightRow", () => {
    const { rerender } = render(<PlotHarvestWeightRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<PlotHarvestWeightRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("PlotWorkPartyRow", () => {
    const { rerender } = render(<PlotWorkPartyRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<PlotWorkPartyRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("PlotBoundaryCheckRow", () => {
    const { rerender } = render(<PlotBoundaryCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<PlotBoundaryCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("PlotFrostWarningRow", () => {
    const { rerender } = render(<PlotFrostWarningRow />);
    expect(screen.getByText("Clear")).toBeTruthy();
    rerender(<PlotFrostWarningRow active />);
    expect(screen.getByText("Active")).toBeTruthy();
  });
  it("PlotSharedHoseRow", () => {
    const { rerender } = render(<PlotSharedHoseRow />);
    expect(screen.getByText("Out")).toBeTruthy();
    rerender(<PlotSharedHoseRow coiled />);
    expect(screen.getByText("Coiled")).toBeTruthy();
  });
  it("PlotGateLockedRow", () => {
    const { rerender } = render(<PlotGateLockedRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<PlotGateLockedRow locked />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("PlotWheelbarrowReturnedRow", () => {
    const { rerender } = render(<PlotWheelbarrowReturnedRow />);
    expect(screen.getByText("Out")).toBeTruthy();
    rerender(<PlotWheelbarrowReturnedRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("PlotNoticeBoardRow", () => {
    const { rerender } = render(<PlotNoticeBoardRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<PlotNoticeBoardRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
});
