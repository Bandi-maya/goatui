import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ProvenanceMakerMarkRow } from "../src/components/provenance-maker-mark-row";
import { ProvenanceHallmarkCheckedRow } from "../src/components/provenance-hallmark-checked-row";
import { ProvenanceAgeDatedRow } from "../src/components/provenance-age-dated-row";
import { ProvenanceReceiptHistoryRow } from "../src/components/provenance-receipt-history-row";
import { ProvenanceRestorationNotedRow } from "../src/components/provenance-restoration-noted-row";
import { ProvenanceValuationWrittenRow } from "../src/components/provenance-valuation-written-row";
import { ProvenancePriceTicketedRow } from "../src/components/provenance-price-ticketed-row";
import { ProvenanceReserveHeldRow } from "../src/components/provenance-reserve-held-row";
import { ProvenanceCabinetLockedRow } from "../src/components/provenance-cabinet-locked-row";
import { ProvenanceExportLicenceRow } from "../src/components/provenance-export-licence-row";
import { ProvenancePackingCrateRow } from "../src/components/provenance-packing-crate-row";
import { ProvenanceDamagePhotoRow } from "../src/components/provenance-damage-photo-row";

describe("antique shop", () => {
  it("ProvenanceMakerMarkRow", () => {
    const { rerender } = render(<ProvenanceMakerMarkRow />);
    expect(screen.getByText("Not found")).toBeTruthy();
    rerender(<ProvenanceMakerMarkRow found />);
    expect(screen.getByText("Found")).toBeTruthy();
  });
  it("ProvenanceHallmarkCheckedRow", () => {
    const { rerender } = render(<ProvenanceHallmarkCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<ProvenanceHallmarkCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("ProvenanceAgeDatedRow", () => {
    const { rerender } = render(<ProvenanceAgeDatedRow />);
    expect(screen.getByText("Not dated")).toBeTruthy();
    rerender(<ProvenanceAgeDatedRow dated />);
    expect(screen.getByText("Dated")).toBeTruthy();
  });
  it("ProvenanceReceiptHistoryRow", () => {
    const { rerender } = render(<ProvenanceReceiptHistoryRow />);
    expect(screen.getByText("Not on file")).toBeTruthy();
    rerender(<ProvenanceReceiptHistoryRow filed />);
    expect(screen.getByText("On file")).toBeTruthy();
  });
  it("ProvenanceRestorationNotedRow", () => {
    const { rerender } = render(<ProvenanceRestorationNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<ProvenanceRestorationNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("ProvenanceValuationWrittenRow", () => {
    const { rerender } = render(<ProvenanceValuationWrittenRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<ProvenanceValuationWrittenRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("ProvenancePriceTicketedRow", () => {
    const { rerender } = render(<ProvenancePriceTicketedRow />);
    expect(screen.getByText("Not ticketed")).toBeTruthy();
    rerender(<ProvenancePriceTicketedRow ticketed />);
    expect(screen.getByText("Ticketed")).toBeTruthy();
  });
  it("ProvenanceReserveHeldRow", () => {
    const { rerender } = render(<ProvenanceReserveHeldRow />);
    expect(screen.getByText("Not held")).toBeTruthy();
    rerender(<ProvenanceReserveHeldRow held />);
    expect(screen.getByText("Held")).toBeTruthy();
  });
  it("ProvenanceCabinetLockedRow", () => {
    const { rerender } = render(<ProvenanceCabinetLockedRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<ProvenanceCabinetLockedRow locked />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("ProvenanceExportLicenceRow", () => {
    const { rerender } = render(<ProvenanceExportLicenceRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<ProvenanceExportLicenceRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("ProvenancePackingCrateRow", () => {
    const { rerender } = render(<ProvenancePackingCrateRow />);
    expect(screen.getByText("Not packed")).toBeTruthy();
    rerender(<ProvenancePackingCrateRow packed />);
    expect(screen.getByText("Packed")).toBeTruthy();
  });
  it("ProvenanceDamagePhotoRow", () => {
    const { rerender } = render(<ProvenanceDamagePhotoRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<ProvenanceDamagePhotoRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
});
