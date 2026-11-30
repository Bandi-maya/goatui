import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { JewelintakeOrderOpenedRow } from "../src/components/jewelintake-order-opened-row";
import { JewelintakePiecePhotographedRow } from "../src/components/jewelintake-piece-photographed-row";
import { JewelintakeStonesCountedRow } from "../src/components/jewelintake-stones-counted-row";
import { JewelintakeClaspCheckedRow } from "../src/components/jewelintake-clasp-checked-row";
import { JewelintakeChainMeasuredRow } from "../src/components/jewelintake-chain-measured-row";
import { JewelintakeQuoteGivenRow } from "../src/components/jewelintake-quote-given-row";
import { JewelintakeDepositTakenRow } from "../src/components/jewelintake-deposit-taken-row";
import { JewelintakeInsuranceNotedRow } from "../src/components/jewelintake-insurance-noted-row";
import { JewelintakePouchLabelledRow } from "../src/components/jewelintake-pouch-labelled-row";
import { JewelintakeIdVerifiedRow } from "../src/components/jewelintake-id-verified-row";
import { JewelintakeReceiptSignedRow } from "../src/components/jewelintake-receipt-signed-row";
import { JewelintakeSafeStoredRow } from "../src/components/jewelintake-safe-stored-row";

describe("jewellery intake desk", () => {
  it("JewelintakeOrderOpenedRow", () => {
    const { rerender } = render(<JewelintakeOrderOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<JewelintakeOrderOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("JewelintakePiecePhotographedRow", () => {
    const { rerender } = render(<JewelintakePiecePhotographedRow />);
    expect(screen.getByText("Not photographed")).toBeTruthy();
    rerender(<JewelintakePiecePhotographedRow photographed />);
    expect(screen.getByText("Photographed")).toBeTruthy();
  });
  it("JewelintakeStonesCountedRow", () => {
    const { rerender } = render(<JewelintakeStonesCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<JewelintakeStonesCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("JewelintakeClaspCheckedRow", () => {
    const { rerender } = render(<JewelintakeClaspCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<JewelintakeClaspCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("JewelintakeChainMeasuredRow", () => {
    const { rerender } = render(<JewelintakeChainMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<JewelintakeChainMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("JewelintakeQuoteGivenRow", () => {
    const { rerender } = render(<JewelintakeQuoteGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<JewelintakeQuoteGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("JewelintakeDepositTakenRow", () => {
    const { rerender } = render(<JewelintakeDepositTakenRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<JewelintakeDepositTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("JewelintakeInsuranceNotedRow", () => {
    const { rerender } = render(<JewelintakeInsuranceNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<JewelintakeInsuranceNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("JewelintakePouchLabelledRow", () => {
    const { rerender } = render(<JewelintakePouchLabelledRow />);
    expect(screen.getByText("Not labelled")).toBeTruthy();
    rerender(<JewelintakePouchLabelledRow labelled />);
    expect(screen.getByText("Labelled")).toBeTruthy();
  });
  it("JewelintakeIdVerifiedRow", () => {
    const { rerender } = render(<JewelintakeIdVerifiedRow />);
    expect(screen.getByText("Not verified")).toBeTruthy();
    rerender(<JewelintakeIdVerifiedRow verified />);
    expect(screen.getByText("Verified")).toBeTruthy();
  });
  it("JewelintakeReceiptSignedRow", () => {
    const { rerender } = render(<JewelintakeReceiptSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<JewelintakeReceiptSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("JewelintakeSafeStoredRow", () => {
    const { rerender } = render(<JewelintakeSafeStoredRow />);
    expect(screen.getByText("Not stored")).toBeTruthy();
    rerender(<JewelintakeSafeStoredRow stored />);
    expect(screen.getByText("Stored")).toBeTruthy();
  });
});
