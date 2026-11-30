import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StationerInkCartridgeMatchedRow } from "../src/components/stationer-ink-cartridge-matched-row";
import { StationerPrinterModelNotedRow } from "../src/components/stationer-printer-model-noted-row";
import { StationerPaperWeightChosenRow } from "../src/components/stationer-paper-weight-chosen-row";
import { StationerReamsCountedRow } from "../src/components/stationer-reams-counted-row";
import { StationerLaminatingPouchesLoadedRow } from "../src/components/stationer-laminating-pouches-loaded-row";
import { StationerBindingCombsFittedRow } from "../src/components/stationer-binding-combs-fitted-row";
import { StationerCopierCounterReadRow } from "../src/components/stationer-copier-counter-read-row";
import { StationerEnvelopeSizeMatchedRow } from "../src/components/stationer-envelope-size-matched-row";
import { StationerStaplesRefilledRow } from "../src/components/stationer-staples-refilled-row";
import { StationerSchoolListCheckedRow } from "../src/components/stationer-school-list-checked-row";
import { StationerBulkOrderBoxedRow } from "../src/components/stationer-bulk-order-boxed-row";
import { StationerReceiptTotalledRow } from "../src/components/stationer-receipt-totalled-row";

describe("stationery and office supplies shop counter desk", () => {
  it("StationerInkCartridgeMatchedRow", () => {
    const { rerender } = render(<StationerInkCartridgeMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<StationerInkCartridgeMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("StationerPrinterModelNotedRow", () => {
    const { rerender } = render(<StationerPrinterModelNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<StationerPrinterModelNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("StationerPaperWeightChosenRow", () => {
    const { rerender } = render(<StationerPaperWeightChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<StationerPaperWeightChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("StationerReamsCountedRow", () => {
    const { rerender } = render(<StationerReamsCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<StationerReamsCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("StationerLaminatingPouchesLoadedRow", () => {
    const { rerender } = render(<StationerLaminatingPouchesLoadedRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<StationerLaminatingPouchesLoadedRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("StationerBindingCombsFittedRow", () => {
    const { rerender } = render(<StationerBindingCombsFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<StationerBindingCombsFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("StationerCopierCounterReadRow", () => {
    const { rerender } = render(<StationerCopierCounterReadRow />);
    expect(screen.getByText("Not read")).toBeTruthy();
    rerender(<StationerCopierCounterReadRow read />);
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("StationerEnvelopeSizeMatchedRow", () => {
    const { rerender } = render(<StationerEnvelopeSizeMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<StationerEnvelopeSizeMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("StationerStaplesRefilledRow", () => {
    const { rerender } = render(<StationerStaplesRefilledRow />);
    expect(screen.getByText("Not refilled")).toBeTruthy();
    rerender(<StationerStaplesRefilledRow refilled />);
    expect(screen.getByText("Refilled")).toBeTruthy();
  });
  it("StationerSchoolListCheckedRow", () => {
    const { rerender } = render(<StationerSchoolListCheckedRow />);
    expect(screen.getByText("List not checked")).toBeTruthy();
    rerender(<StationerSchoolListCheckedRow listChecked />);
    expect(screen.getByText("List checked")).toBeTruthy();
  });
  it("StationerBulkOrderBoxedRow", () => {
    const { rerender } = render(<StationerBulkOrderBoxedRow />);
    expect(screen.getByText("Not boxed")).toBeTruthy();
    rerender(<StationerBulkOrderBoxedRow boxed />);
    expect(screen.getByText("Boxed")).toBeTruthy();
  });
  it("StationerReceiptTotalledRow", () => {
    const { rerender } = render(<StationerReceiptTotalledRow />);
    expect(screen.getByText("Not totalled")).toBeTruthy();
    rerender(<StationerReceiptTotalledRow totalled />);
    expect(screen.getByText("Totalled")).toBeTruthy();
  });
});
