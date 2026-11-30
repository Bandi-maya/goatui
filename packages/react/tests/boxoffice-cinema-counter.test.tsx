import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BoxofficeShowtimeConfirmedRow } from "../src/components/boxoffice-showtime-confirmed-row";
import { BoxofficeScreenAnnouncedRow } from "../src/components/boxoffice-screen-announced-row";
import { BoxofficeTicketsPrintedRow } from "../src/components/boxoffice-tickets-printed-row";
import { BoxofficeGlassesHandedRow } from "../src/components/boxoffice-glasses-handed-row";
import { BoxofficeAgeRatingCheckedRow } from "../src/components/boxoffice-age-rating-checked-row";
import { BoxofficeComboAddedRow } from "../src/components/boxoffice-combo-added-row";
import { BoxofficeCardPaymentApprovedRow } from "../src/components/boxoffice-card-payment-approved-row";
import { BoxofficeBookingCodeReadRow } from "../src/components/boxoffice-booking-code-read-row";
import { BoxofficeReceiptEmailedRow } from "../src/components/boxoffice-receipt-emailed-row";
import { BoxofficeChangeCountedRow } from "../src/components/boxoffice-change-counted-row";
import { BoxofficeDoorsOpenNotedRow } from "../src/components/boxoffice-doors-open-noted-row";
import { BoxofficeTillFloatReconciledRow } from "../src/components/boxoffice-till-float-reconciled-row";

describe("cinema box office counter", () => {
  it("BoxofficeShowtimeConfirmedRow", () => {
    const { rerender } = render(<BoxofficeShowtimeConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<BoxofficeShowtimeConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("BoxofficeScreenAnnouncedRow", () => {
    const { rerender } = render(<BoxofficeScreenAnnouncedRow />);
    expect(screen.getByText("Not announced")).toBeTruthy();
    rerender(<BoxofficeScreenAnnouncedRow announced />);
    expect(screen.getByText("Announced")).toBeTruthy();
  });
  it("BoxofficeTicketsPrintedRow", () => {
    const { rerender } = render(<BoxofficeTicketsPrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<BoxofficeTicketsPrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("BoxofficeGlassesHandedRow", () => {
    const { rerender } = render(<BoxofficeGlassesHandedRow />);
    expect(screen.getByText("Not handed over")).toBeTruthy();
    rerender(<BoxofficeGlassesHandedRow handed />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
  it("BoxofficeAgeRatingCheckedRow", () => {
    const { rerender } = render(<BoxofficeAgeRatingCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<BoxofficeAgeRatingCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("BoxofficeComboAddedRow", () => {
    const { rerender } = render(<BoxofficeComboAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<BoxofficeComboAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("BoxofficeCardPaymentApprovedRow", () => {
    const { rerender } = render(<BoxofficeCardPaymentApprovedRow />);
    expect(screen.getByText("Not approved")).toBeTruthy();
    rerender(<BoxofficeCardPaymentApprovedRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("BoxofficeBookingCodeReadRow", () => {
    const { rerender } = render(<BoxofficeBookingCodeReadRow />);
    expect(screen.getByText("Not read")).toBeTruthy();
    rerender(<BoxofficeBookingCodeReadRow read />);
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("BoxofficeReceiptEmailedRow", () => {
    const { rerender } = render(<BoxofficeReceiptEmailedRow />);
    expect(screen.getByText("Not emailed")).toBeTruthy();
    rerender(<BoxofficeReceiptEmailedRow emailed />);
    expect(screen.getByText("Emailed")).toBeTruthy();
  });
  it("BoxofficeChangeCountedRow", () => {
    const { rerender } = render(<BoxofficeChangeCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<BoxofficeChangeCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("BoxofficeDoorsOpenNotedRow", () => {
    const { rerender } = render(<BoxofficeDoorsOpenNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<BoxofficeDoorsOpenNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("BoxofficeTillFloatReconciledRow", () => {
    const { rerender } = render(<BoxofficeTillFloatReconciledRow />);
    expect(screen.getByText("Not reconciled")).toBeTruthy();
    rerender(<BoxofficeTillFloatReconciledRow reconciled />);
    expect(screen.getByText("Reconciled")).toBeTruthy();
  });
});
