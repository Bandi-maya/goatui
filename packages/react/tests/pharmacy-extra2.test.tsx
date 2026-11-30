import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RepeatRequestStatusRow } from "../src/components/repeat-request-status-row";
import { ExemptionOrPrepaymentRow } from "../src/components/exemption-or-prepayment-row";
import { OutOfStockSubstituteRow } from "../src/components/out-of-stock-substitute-row";
import { NominatedPharmacyRow } from "../src/components/nominated-pharmacy-row";
import { DispensingStageRow } from "../src/components/dispensing-stage-row";
import { CollectionProxyNamedRow } from "../src/components/collection-proxy-named-row";
import { PrescriberApprovalRow } from "../src/components/prescriber-approval-row";
import { RepeatCycleLengthRow } from "../src/components/repeat-cycle-length-row";
import { PrescriptionTokenRow } from "../src/components/prescription-token-row";
import { LargePrintLabelRow } from "../src/components/large-print-label-row";
import { CounterPaymentTakenRow } from "../src/components/counter-payment-taken-row";
import { CounselRoomAvailableRow } from "../src/components/counsel-room-available-row";


describe("pharmacy", () => {
  it("RepeatRequestStatusRow", () => {
    const { rerender } = render(<RepeatRequestStatusRow />);
    expect(screen.getByText("Sent")).toBeTruthy();
    rerender(<RepeatRequestStatusRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("ExemptionOrPrepaymentRow", () => {
    const { rerender } = render(<ExemptionOrPrepaymentRow />);
    expect(screen.getByText("Not on file")).toBeTruthy();
    rerender(<ExemptionOrPrepaymentRow onFile />);
    expect(screen.getByText("On file")).toBeTruthy();
  });
  it("OutOfStockSubstituteRow", () => {
    const { rerender } = render(<OutOfStockSubstituteRow />);
    expect(screen.getByText("Offered")).toBeTruthy();
    rerender(<OutOfStockSubstituteRow accepted />);
    expect(screen.getByText("Accepted")).toBeTruthy();
  });
  it("NominatedPharmacyRow", () => {
    const { rerender } = render(<NominatedPharmacyRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<NominatedPharmacyRow active />);
    expect(screen.getByText("Active")).toBeTruthy();
  });
  it("DispensingStageRow", () => {
    const { rerender } = render(<DispensingStageRow />);
    expect(screen.getByText("In progress")).toBeTruthy();
    rerender(<DispensingStageRow ready />);
    expect(screen.getByText("Ready")).toBeTruthy();
  });
  it("CollectionProxyNamedRow", () => {
    const { rerender } = render(<CollectionProxyNamedRow />);
    expect(screen.getByText("Not named")).toBeTruthy();
    rerender(<CollectionProxyNamedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("PrescriberApprovalRow", () => {
    const { rerender } = render(<PrescriberApprovalRow />);
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<PrescriberApprovalRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("PrescriptionTokenRow", () => {
    const { rerender } = render(<PrescriptionTokenRow />);
    expect(screen.getByText("Not scanned")).toBeTruthy();
    rerender(<PrescriptionTokenRow scanned />);
    expect(screen.getByText("Scanned")).toBeTruthy();
  });
  it("LargePrintLabelRow", () => {
    const { rerender } = render(<LargePrintLabelRow />);
    expect(screen.getByText("Off")).toBeTruthy();
    rerender(<LargePrintLabelRow enabled />);
    expect(screen.getByText("On")).toBeTruthy();
  });
  it("CounterPaymentTakenRow", () => {
    const { rerender } = render(<CounterPaymentTakenRow />);
    expect(screen.getByText("Due")).toBeTruthy();
    rerender(<CounterPaymentTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("CounselRoomAvailableRow", () => {
    const { rerender } = render(<CounselRoomAvailableRow />);
    expect(screen.getByText("Free")).toBeTruthy();
    rerender(<CounselRoomAvailableRow free={false} />);
    expect(screen.getByText("In use")).toBeTruthy();
  });
  it("RepeatCycleLengthRow", () => {
    render(<RepeatCycleLengthRow cycle="Every 56 days" />);
    expect(screen.getByText("Every 56 days")).toBeTruthy();
  });
});
