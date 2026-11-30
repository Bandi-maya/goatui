import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { VinylshopSleeveGradeNotedRow } from "../src/components/vinylshop-sleeve-grade-noted-row";
import { VinylshopDiscGradeNotedRow } from "../src/components/vinylshop-disc-grade-noted-row";
import { VinylshopPressingNotedRow } from "../src/components/vinylshop-pressing-noted-row";
import { VinylshopInnerSleeveReplacedRow } from "../src/components/vinylshop-inner-sleeve-replaced-row";
import { VinylshopDiscCleanedRow } from "../src/components/vinylshop-disc-cleaned-row";
import { VinylshopStylusCheckedRow } from "../src/components/vinylshop-stylus-checked-row";
import { VinylshopTestPlayDoneRow } from "../src/components/vinylshop-test-play-done-row";
import { VinylshopBarcodeScannedRow } from "../src/components/vinylshop-barcode-scanned-row";
import { VinylshopRecordFiledRow } from "../src/components/vinylshop-record-filed-row";
import { VinylshopWantListMatchedRow } from "../src/components/vinylshop-want-list-matched-row";
import { VinylshopTradeInAppraisedRow } from "../src/components/vinylshop-trade-in-appraised-row";
import { VinylshopCarrierBagHandedRow } from "../src/components/vinylshop-carrier-bag-handed-row";

describe("record shop counter desk", () => {
  it("VinylshopSleeveGradeNotedRow", () => {
    const { rerender } = render(<VinylshopSleeveGradeNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<VinylshopSleeveGradeNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("VinylshopDiscGradeNotedRow", () => {
    const { rerender } = render(<VinylshopDiscGradeNotedRow />);
    expect(screen.getByText("Disc grade not noted")).toBeTruthy();
    rerender(<VinylshopDiscGradeNotedRow discGradeNoted />);
    expect(screen.getByText("Disc grade noted")).toBeTruthy();
  });
  it("VinylshopPressingNotedRow", () => {
    const { rerender } = render(<VinylshopPressingNotedRow />);
    expect(screen.getByText("Pressing not noted")).toBeTruthy();
    rerender(<VinylshopPressingNotedRow pressingNoted />);
    expect(screen.getByText("Pressing noted")).toBeTruthy();
  });
  it("VinylshopInnerSleeveReplacedRow", () => {
    const { rerender } = render(<VinylshopInnerSleeveReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<VinylshopInnerSleeveReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("VinylshopDiscCleanedRow", () => {
    const { rerender } = render(<VinylshopDiscCleanedRow />);
    expect(screen.getByText("Not cleaned")).toBeTruthy();
    rerender(<VinylshopDiscCleanedRow cleaned />);
    expect(screen.getByText("Cleaned")).toBeTruthy();
  });
  it("VinylshopStylusCheckedRow", () => {
    const { rerender } = render(<VinylshopStylusCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<VinylshopStylusCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("VinylshopTestPlayDoneRow", () => {
    const { rerender } = render(<VinylshopTestPlayDoneRow />);
    expect(screen.getByText("Not played")).toBeTruthy();
    rerender(<VinylshopTestPlayDoneRow played />);
    expect(screen.getByText("Played")).toBeTruthy();
  });
  it("VinylshopBarcodeScannedRow", () => {
    const { rerender } = render(<VinylshopBarcodeScannedRow />);
    expect(screen.getByText("Not scanned")).toBeTruthy();
    rerender(<VinylshopBarcodeScannedRow scanned />);
    expect(screen.getByText("Scanned")).toBeTruthy();
  });
  it("VinylshopRecordFiledRow", () => {
    const { rerender } = render(<VinylshopRecordFiledRow />);
    expect(screen.getByText("Not filed")).toBeTruthy();
    rerender(<VinylshopRecordFiledRow filed />);
    expect(screen.getByText("Filed")).toBeTruthy();
  });
  it("VinylshopWantListMatchedRow", () => {
    const { rerender } = render(<VinylshopWantListMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<VinylshopWantListMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("VinylshopTradeInAppraisedRow", () => {
    const { rerender } = render(<VinylshopTradeInAppraisedRow />);
    expect(screen.getByText("Not appraised")).toBeTruthy();
    rerender(<VinylshopTradeInAppraisedRow appraised />);
    expect(screen.getByText("Appraised")).toBeTruthy();
  });
  it("VinylshopCarrierBagHandedRow", () => {
    const { rerender } = render(<VinylshopCarrierBagHandedRow />);
    expect(screen.getByText("Not handed over")).toBeTruthy();
    rerender(<VinylshopCarrierBagHandedRow handed />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
});
