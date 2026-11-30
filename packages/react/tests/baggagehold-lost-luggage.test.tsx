import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BaggageholdReportFiledRow } from "../src/components/baggagehold-report-filed-row";
import { BaggageholdTagMatchedRow } from "../src/components/baggagehold-tag-matched-row";
import { BaggageholdDescriptionRecordedRow } from "../src/components/baggagehold-description-recorded-row";
import { BaggageholdTraceStartedRow } from "../src/components/baggagehold-trace-started-row";
import { BaggageholdBagLocatedRow } from "../src/components/baggagehold-bag-located-row";
import { BaggageholdBagForwardedRow } from "../src/components/baggagehold-bag-forwarded-row";
import { BaggageholdAddressConfirmedRow } from "../src/components/baggagehold-address-confirmed-row";
import { BaggageholdCourierBookedRow } from "../src/components/baggagehold-courier-booked-row";
import { BaggageholdEssentialsKitGivenRow } from "../src/components/baggagehold-essentials-kit-given-row";
import { BaggageholdReceiptsCollectedRow } from "../src/components/baggagehold-receipts-collected-row";
import { BaggageholdBagScannedInRow } from "../src/components/baggagehold-bag-scanned-in-row";
import { BaggageholdCaseNumberGivenRow } from "../src/components/baggagehold-case-number-given-row";

describe("lost luggage desk", () => {
  it("BaggageholdReportFiledRow", () => {
    const { rerender } = render(<BaggageholdReportFiledRow />);
    expect(screen.getByText("Not filed")).toBeTruthy();
    rerender(<BaggageholdReportFiledRow filed />);
    expect(screen.getByText("Filed")).toBeTruthy();
  });
  it("BaggageholdTagMatchedRow", () => {
    const { rerender } = render(<BaggageholdTagMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<BaggageholdTagMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("BaggageholdDescriptionRecordedRow", () => {
    const { rerender } = render(<BaggageholdDescriptionRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<BaggageholdDescriptionRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("BaggageholdTraceStartedRow", () => {
    const { rerender } = render(<BaggageholdTraceStartedRow />);
    expect(screen.getByText("Not started")).toBeTruthy();
    rerender(<BaggageholdTraceStartedRow started />);
    expect(screen.getByText("Started")).toBeTruthy();
  });
  it("BaggageholdBagLocatedRow", () => {
    const { rerender } = render(<BaggageholdBagLocatedRow />);
    expect(screen.getByText("Not located")).toBeTruthy();
    rerender(<BaggageholdBagLocatedRow located />);
    expect(screen.getByText("Located")).toBeTruthy();
  });
  it("BaggageholdBagForwardedRow", () => {
    const { rerender } = render(<BaggageholdBagForwardedRow />);
    expect(screen.getByText("Not forwarded")).toBeTruthy();
    rerender(<BaggageholdBagForwardedRow forwarded />);
    expect(screen.getByText("Forwarded")).toBeTruthy();
  });
  it("BaggageholdAddressConfirmedRow", () => {
    const { rerender } = render(<BaggageholdAddressConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<BaggageholdAddressConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("BaggageholdCourierBookedRow", () => {
    const { rerender } = render(<BaggageholdCourierBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<BaggageholdCourierBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("BaggageholdEssentialsKitGivenRow", () => {
    const { rerender } = render(<BaggageholdEssentialsKitGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<BaggageholdEssentialsKitGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("BaggageholdReceiptsCollectedRow", () => {
    const { rerender } = render(<BaggageholdReceiptsCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<BaggageholdReceiptsCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("BaggageholdBagScannedInRow", () => {
    const { rerender } = render(<BaggageholdBagScannedInRow />);
    expect(screen.getByText("Not scanned")).toBeTruthy();
    rerender(<BaggageholdBagScannedInRow scanned />);
    expect(screen.getByText("Scanned")).toBeTruthy();
  });
  it("BaggageholdCaseNumberGivenRow", () => {
    const { rerender } = render(<BaggageholdCaseNumberGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<BaggageholdCaseNumberGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
});
