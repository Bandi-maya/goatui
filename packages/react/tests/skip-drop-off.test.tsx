import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkipLoadSizeRow } from "../src/components/skip-load-size-row";
import { SkipQueueTimeRow } from "../src/components/skip-queue-time-row";
import { SkipWeighbridgeRow } from "../src/components/skip-weighbridge-row";
import { SkipOpeningHoursRow } from "../src/components/skip-opening-hours-row";
import { SkipReceiptRow } from "../src/components/skip-receipt-row";
import { SkipWoodBayRow } from "../src/components/skip-wood-bay-row";
import { SkipMetalBayRow } from "../src/components/skip-metal-bay-row";
import { SkipGlassBankRow } from "../src/components/skip-glass-bank-row";
import { SkipOilBankRow } from "../src/components/skip-oil-bank-row";
import { SkipHiVisWornRow } from "../src/components/skip-hi-vis-worn-row";
import { SkipBagsOpenedRow } from "../src/components/skip-bags-opened-row";
import { SkipSortedBinsRow } from "../src/components/skip-sorted-bins-row";

describe("vet clinic visit", () => {
  it("SkipLoadSizeRow", () => {
    const { rerender } = render(<SkipLoadSizeRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<SkipLoadSizeRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("SkipQueueTimeRow", () => {
    const { rerender } = render(<SkipQueueTimeRow />);
    expect(screen.getByText("Queuing")).toBeTruthy();
    rerender(<SkipQueueTimeRow clear />);
    expect(screen.getByText("Clear")).toBeTruthy();
  });
  it("SkipWeighbridgeRow", () => {
    const { rerender } = render(<SkipWeighbridgeRow />);
    expect(screen.getByText("Not weighed")).toBeTruthy();
    rerender(<SkipWeighbridgeRow weighed />);
    expect(screen.getByText("Weighed")).toBeTruthy();
  });
  it("SkipOpeningHoursRow", () => {
    const { rerender } = render(<SkipOpeningHoursRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<SkipOpeningHoursRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("SkipReceiptRow", () => {
    const { rerender } = render(<SkipReceiptRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<SkipReceiptRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("SkipWoodBayRow", () => {
    const { rerender } = render(<SkipWoodBayRow />);
    expect(screen.getByText("Full")).toBeTruthy();
    rerender(<SkipWoodBayRow accepting />);
    expect(screen.getByText("Accepting")).toBeTruthy();
  });
  it("SkipMetalBayRow", () => {
    const { rerender } = render(<SkipMetalBayRow />);
    expect(screen.getByText("Full")).toBeTruthy();
    rerender(<SkipMetalBayRow accepting />);
    expect(screen.getByText("Accepting")).toBeTruthy();
  });
  it("SkipGlassBankRow", () => {
    const { rerender } = render(<SkipGlassBankRow />);
    expect(screen.getByText("Not emptied")).toBeTruthy();
    rerender(<SkipGlassBankRow emptied />);
    expect(screen.getByText("Emptied")).toBeTruthy();
  });
  it("SkipOilBankRow", () => {
    const { rerender } = render(<SkipOilBankRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<SkipOilBankRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("SkipHiVisWornRow", () => {
    const { rerender } = render(<SkipHiVisWornRow />);
    expect(screen.getByText("Not worn")).toBeTruthy();
    rerender(<SkipHiVisWornRow worn />);
    expect(screen.getByText("Worn")).toBeTruthy();
  });
  it("SkipBagsOpenedRow", () => {
    const { rerender } = render(<SkipBagsOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<SkipBagsOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("SkipSortedBinsRow", () => {
    const { rerender } = render(<SkipSortedBinsRow />);
    expect(screen.getByText("Not sorted")).toBeTruthy();
    rerender(<SkipSortedBinsRow sorted />);
    expect(screen.getByText("Sorted")).toBeTruthy();
  });
});
