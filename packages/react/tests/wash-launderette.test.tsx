import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WashMachineSizeRow } from "../src/components/wash-machine-size-row";
import { WashDetergentVendRow } from "../src/components/wash-detergent-vend-row";
import { WashFoldWeightRow } from "../src/components/wash-fold-weight-row";
import { WashCoinChangeMachineRow } from "../src/components/wash-coin-change-machine-row";
import { WashFoldingTableRow } from "../src/components/wash-folding-table-row";
import { WashAttendantOnDutyRow } from "../src/components/wash-attendant-on-duty-row";
import { WashCardTopUpRow } from "../src/components/wash-card-top-up-row";
import { WashLostPropertyShelfRow } from "../src/components/wash-lost-property-shelf-row";
import { WashDuvetMachineRow } from "../src/components/wash-duvet-machine-row";
import { WashHangerSupplyRow } from "../src/components/wash-hanger-supply-row";
import { WashReceiptEmailedRow } from "../src/components/wash-receipt-emailed-row";
import { WashSeatingAreaRow } from "../src/components/wash-seating-area-row";

describe("wash launderette", () => {
  it("WashMachineSizeRow", () => {
    const { rerender } = render(<WashMachineSizeRow />);
    expect(screen.getByText("In use")).toBeTruthy();
    rerender(<WashMachineSizeRow free />);
    expect(screen.getByText("Free")).toBeTruthy();
  });
  it("WashDetergentVendRow", () => {
    const { rerender } = render(<WashDetergentVendRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<WashDetergentVendRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("WashFoldWeightRow", () => {
    const { rerender } = render(<WashFoldWeightRow />);
    expect(screen.getByText("Not weighed")).toBeTruthy();
    rerender(<WashFoldWeightRow weighed />);
    expect(screen.getByText("Weighed")).toBeTruthy();
  });
  it("WashCoinChangeMachineRow", () => {
    const { rerender } = render(<WashCoinChangeMachineRow />);
    expect(screen.getByText("Working")).toBeTruthy();
    rerender(<WashCoinChangeMachineRow working={false} />);
    expect(screen.getByText("Out of order")).toBeTruthy();
  });
  it("WashFoldingTableRow", () => {
    const { rerender } = render(<WashFoldingTableRow />);
    expect(screen.getByText("Taken")).toBeTruthy();
    rerender(<WashFoldingTableRow free />);
    expect(screen.getByText("Free")).toBeTruthy();
  });
  it("WashAttendantOnDutyRow", () => {
    const { rerender } = render(<WashAttendantOnDutyRow />);
    expect(screen.getByText("On duty")).toBeTruthy();
    rerender(<WashAttendantOnDutyRow onDuty={false} />);
    expect(screen.getByText("Off duty")).toBeTruthy();
  });
  it("WashCardTopUpRow", () => {
    const { rerender } = render(<WashCardTopUpRow />);
    expect(screen.getByText("Not topped up")).toBeTruthy();
    rerender(<WashCardTopUpRow toppedUp />);
    expect(screen.getByText("Topped up")).toBeTruthy();
  });
  it("WashLostPropertyShelfRow", () => {
    const { rerender } = render(<WashLostPropertyShelfRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<WashLostPropertyShelfRow held />);
    expect(screen.getByText("Item held")).toBeTruthy();
  });
  it("WashDuvetMachineRow", () => {
    const { rerender } = render(<WashDuvetMachineRow />);
    expect(screen.getByText("In use")).toBeTruthy();
    rerender(<WashDuvetMachineRow free />);
    expect(screen.getByText("Free")).toBeTruthy();
  });
  it("WashHangerSupplyRow", () => {
    const { rerender } = render(<WashHangerSupplyRow />);
    expect(screen.getByText("Out of stock")).toBeTruthy();
    rerender(<WashHangerSupplyRow inStock />);
    expect(screen.getByText("In stock")).toBeTruthy();
  });
  it("WashReceiptEmailedRow", () => {
    const { rerender } = render(<WashReceiptEmailedRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<WashReceiptEmailedRow emailed />);
    expect(screen.getByText("Emailed")).toBeTruthy();
  });
  it("WashSeatingAreaRow", () => {
    const { rerender } = render(<WashSeatingAreaRow />);
    expect(screen.getByText("Full")).toBeTruthy();
    rerender(<WashSeatingAreaRow free />);
    expect(screen.getByText("Seats free")).toBeTruthy();
  });
});
