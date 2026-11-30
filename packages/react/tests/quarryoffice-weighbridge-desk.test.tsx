import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { QuarryofficeTicketBookOpenedRow } from "../src/components/quarryoffice-ticket-book-opened-row";
import { QuarryofficeHaulierAccountCheckedRow } from "../src/components/quarryoffice-haulier-account-checked-row";
import { QuarryofficeTareSlipPrintedRow } from "../src/components/quarryoffice-tare-slip-printed-row";
import { QuarryofficeAggregateGradeLoggedRow } from "../src/components/quarryoffice-aggregate-grade-logged-row";
import { QuarryofficeDeliveryNotesFiledRow } from "../src/components/quarryoffice-delivery-notes-filed-row";
import { QuarryofficeInvoiceRaisedRow } from "../src/components/quarryoffice-invoice-raised-row";
import { QuarryofficeCashSaleBookedRow } from "../src/components/quarryoffice-cash-sale-booked-row";
import { QuarryofficeScaleTestWeightsPlacedRow } from "../src/components/quarryoffice-scale-test-weights-placed-row";
import { QuarryofficeGateBarrierRaisedRow } from "../src/components/quarryoffice-gate-barrier-raised-row";
import { QuarryofficeBlastNoticePostedRow } from "../src/components/quarryoffice-blast-notice-posted-row";
import { QuarryofficeSignInBookSignedRow } from "../src/components/quarryoffice-sign-in-book-signed-row";
import { QuarryofficeSiteMapPinnedRow } from "../src/components/quarryoffice-site-map-pinned-row";

describe("quarryoffice weighbridge desk", () => {
  it("QuarryofficeTicketBookOpenedRow", () => {
    const { rerender } = render(<QuarryofficeTicketBookOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<QuarryofficeTicketBookOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("QuarryofficeHaulierAccountCheckedRow", () => {
    const { rerender } = render(<QuarryofficeHaulierAccountCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<QuarryofficeHaulierAccountCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("QuarryofficeTareSlipPrintedRow", () => {
    const { rerender } = render(<QuarryofficeTareSlipPrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<QuarryofficeTareSlipPrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("QuarryofficeAggregateGradeLoggedRow", () => {
    const { rerender } = render(<QuarryofficeAggregateGradeLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<QuarryofficeAggregateGradeLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("QuarryofficeDeliveryNotesFiledRow", () => {
    const { rerender } = render(<QuarryofficeDeliveryNotesFiledRow />);
    expect(screen.getByText("Not filed")).toBeTruthy();
    rerender(<QuarryofficeDeliveryNotesFiledRow filed />);
    expect(screen.getByText("Filed")).toBeTruthy();
  });
  it("QuarryofficeInvoiceRaisedRow", () => {
    const { rerender } = render(<QuarryofficeInvoiceRaisedRow />);
    expect(screen.getByText("Not raised")).toBeTruthy();
    rerender(<QuarryofficeInvoiceRaisedRow raised />);
    expect(screen.getByText("Raised")).toBeTruthy();
  });
  it("QuarryofficeCashSaleBookedRow", () => {
    const { rerender } = render(<QuarryofficeCashSaleBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<QuarryofficeCashSaleBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("QuarryofficeScaleTestWeightsPlacedRow", () => {
    const { rerender } = render(<QuarryofficeScaleTestWeightsPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<QuarryofficeScaleTestWeightsPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("QuarryofficeGateBarrierRaisedRow", () => {
    const { rerender } = render(<QuarryofficeGateBarrierRaisedRow />);
    expect(screen.getByText("Not raised")).toBeTruthy();
    rerender(<QuarryofficeGateBarrierRaisedRow raised />);
    expect(screen.getByText("Raised")).toBeTruthy();
  });
  it("QuarryofficeBlastNoticePostedRow", () => {
    const { rerender } = render(<QuarryofficeBlastNoticePostedRow />);
    expect(screen.getByText("Not posted")).toBeTruthy();
    rerender(<QuarryofficeBlastNoticePostedRow posted />);
    expect(screen.getByText("Posted")).toBeTruthy();
  });
  it("QuarryofficeSignInBookSignedRow", () => {
    const { rerender } = render(<QuarryofficeSignInBookSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<QuarryofficeSignInBookSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("QuarryofficeSiteMapPinnedRow", () => {
    const { rerender } = render(<QuarryofficeSiteMapPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<QuarryofficeSiteMapPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
});
