import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { GavelBidderRegisteredRow } from "../src/components/gavel-bidder-registered-row";
import { GavelPaddleIssuedRow } from "../src/components/gavel-paddle-issued-row";
import { GavelLotCataloguedRow } from "../src/components/gavel-lot-catalogued-row";
import { GavelEstimatePrintedRow } from "../src/components/gavel-estimate-printed-row";
import { GavelAbsenteeBidLoggedRow } from "../src/components/gavel-absentee-bid-logged-row";
import { GavelPhoneLineBookedRow } from "../src/components/gavel-phone-line-booked-row";
import { GavelPremiumShownRow } from "../src/components/gavel-premium-shown-row";
import { GavelLotSoldRow } from "../src/components/gavel-lot-sold-row";
import { GavelInvoiceSentRow } from "../src/components/gavel-invoice-sent-row";
import { GavelLotWithdrawnRow } from "../src/components/gavel-lot-withdrawn-row";
import { GavelScreenBidShownRow } from "../src/components/gavel-screen-bid-shown-row";
import { GavelShippingQuoteGivenRow } from "../src/components/gavel-shipping-quote-given-row";

describe("auction lot desk", () => {
  it("GavelBidderRegisteredRow", () => {
    const { rerender } = render(<GavelBidderRegisteredRow />);
    expect(screen.getByText("Not registered")).toBeTruthy();
    rerender(<GavelBidderRegisteredRow registered />);
    expect(screen.getByText("Registered")).toBeTruthy();
  });
  it("GavelPaddleIssuedRow", () => {
    const { rerender } = render(<GavelPaddleIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<GavelPaddleIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("GavelLotCataloguedRow", () => {
    const { rerender } = render(<GavelLotCataloguedRow />);
    expect(screen.getByText("Not catalogued")).toBeTruthy();
    rerender(<GavelLotCataloguedRow catalogued />);
    expect(screen.getByText("Catalogued")).toBeTruthy();
  });
  it("GavelEstimatePrintedRow", () => {
    const { rerender } = render(<GavelEstimatePrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<GavelEstimatePrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("GavelAbsenteeBidLoggedRow", () => {
    const { rerender } = render(<GavelAbsenteeBidLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<GavelAbsenteeBidLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("GavelPhoneLineBookedRow", () => {
    const { rerender } = render(<GavelPhoneLineBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<GavelPhoneLineBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("GavelPremiumShownRow", () => {
    const { rerender } = render(<GavelPremiumShownRow />);
    expect(screen.getByText("Not shown")).toBeTruthy();
    rerender(<GavelPremiumShownRow shown />);
    expect(screen.getByText("Shown")).toBeTruthy();
  });
  it("GavelLotSoldRow", () => {
    const { rerender } = render(<GavelLotSoldRow />);
    expect(screen.getByText("Unsold")).toBeTruthy();
    rerender(<GavelLotSoldRow sold />);
    expect(screen.getByText("Sold")).toBeTruthy();
  });
  it("GavelInvoiceSentRow", () => {
    const { rerender } = render(<GavelInvoiceSentRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<GavelInvoiceSentRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("GavelLotWithdrawnRow", () => {
    const { rerender } = render(<GavelLotWithdrawnRow />);
    expect(screen.getByText("Not withdrawn")).toBeTruthy();
    rerender(<GavelLotWithdrawnRow withdrawn />);
    expect(screen.getByText("Withdrawn")).toBeTruthy();
  });
  it("GavelScreenBidShownRow", () => {
    const { rerender } = render(<GavelScreenBidShownRow />);
    expect(screen.getByText("Not shown")).toBeTruthy();
    rerender(<GavelScreenBidShownRow shown />);
    expect(screen.getByText("Shown")).toBeTruthy();
  });
  it("GavelShippingQuoteGivenRow", () => {
    const { rerender } = render(<GavelShippingQuoteGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<GavelShippingQuoteGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
});
