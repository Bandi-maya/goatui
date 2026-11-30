import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { AddressChangeRequestRow } from "../src/components/address-change-request-row";
import { SignatureRequiredNoticeRow } from "../src/components/signature-required-notice-row";
import { ParcelWeightSizeRow } from "../src/components/parcel-weight-size-row";
import { DeliveryAttemptFailedRow } from "../src/components/delivery-attempt-failed-row";
import { CustomsDutyDueRow } from "../src/components/customs-duty-due-row";
import { ReturnLabelRow } from "../src/components/return-label-row";
import { HubScanEventRow } from "../src/components/hub-scan-event-row";
import { ParcelHandlingFlagChip } from "../src/components/parcel-handling-flag-chip";
import { ParcelDeclaredValueTile } from "../src/components/parcel-declared-value-tile";
import { RedeliveryOptionRow } from "../src/components/redelivery-option-row";
import { TrackingNumberCopyRow } from "../src/components/tracking-number-copy-row";
import { DeliveryInstructionNoteRow } from "../src/components/delivery-instruction-note-row";

describe("courier tracking", () => {
  it("address change status", () => {
    render(<AddressChangeRequestRow status="approved" />);
    expect(screen.getByText("approved")).toBeTruthy();
  });
  it("signature notice id", () => {
    const { rerender } = render(<SignatureRequiredNoticeRow />);
    expect(screen.getByRole("note").textContent).toContain("Photo ID will be checked.");
    rerender(<SignatureRequiredNoticeRow idRequired={false} />);
    expect(screen.getByRole("note").textContent).not.toContain("Photo ID");
  });
  it("oversize flag by weight and by length", () => {
    const { rerender } = render(<ParcelWeightSizeRow />);
    expect(screen.queryByText("Oversize")).toBeNull();
    rerender(<ParcelWeightSizeRow weightKg={35} />);
    expect(screen.getByText("Oversize")).toBeTruthy();
    rerender(<ParcelWeightSizeRow lengthCm={120} />);
    expect(screen.getByText("Oversize")).toBeTruthy();
  });
  it("failed attempt rebook", () => {
    const fn = vi.fn();
    render(<DeliveryAttemptFailedRow attempt={2} onRebook={fn} />);
    expect(screen.getByText("Attempt 2 failed")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Rebook" }));
    expect(fn).toHaveBeenCalledOnce();
  });
  it("customs pay then paid", () => {
    const fn = vi.fn();
    const { rerender } = render(<CustomsDutyDueRow amount={12500} onPay={fn} />);
    expect(screen.getByText("12,500")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Pay duty" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<CustomsDutyDueRow paid />);
    expect(screen.getByText("Paid")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("return label download", () => {
    const fn = vi.fn();
    render(<ReturnLabelRow onDownload={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Download" }));
    expect(fn).toHaveBeenCalledOnce();
  });
  it("hub scan", () => {
    render(<HubScanEventRow event="Out for delivery" latest />);
    expect(screen.getByText("Out for delivery")).toBeTruthy();
  });
  it("handling flag", () => {
    render(<ParcelHandlingFlagChip flag="keep-dry" />);
    expect(screen.getByText("Keep dry")).toBeTruthy();
  });
  it("declared value over limit", () => {
    const { rerender } = render(<ParcelDeclaredValueTile declared={10000} coverLimit={25000} />);
    expect(screen.getByText("Covered up to 25,000")).toBeTruthy();
    rerender(<ParcelDeclaredValueTile declared={30000} coverLimit={25000} />);
    expect(screen.getByText("5,000 above the cover limit of 25,000")).toBeTruthy();
  });
  it("redelivery select", () => {
    const fn = vi.fn();
    render(<RedeliveryOptionRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Select" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Selected" })).toBeTruthy();
  });
  it("copy tracking number", () => {
    const fn = vi.fn();
    render(<TrackingNumberCopyRow number="AB 1" onCopyNumber={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    expect(fn).toHaveBeenCalledWith("AB 1");
    expect(screen.getByRole("button", { name: "Copied" })).toBeTruthy();
  });
  it("instruction edit", () => {
    const fn = vi.fn();
    render(<DeliveryInstructionNoteRow onEdit={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(fn).toHaveBeenCalledOnce();
  });
});
