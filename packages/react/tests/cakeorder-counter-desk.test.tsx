import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CakeorderEventDateNotedRow } from "../src/components/cakeorder-event-date-noted-row";
import { CakeorderCandlesIncludedRow } from "../src/components/cakeorder-candles-included-row";
import { CakeorderTopperChosenRow } from "../src/components/cakeorder-topper-chosen-row";
import { CakeorderDesignSketchApprovedRow } from "../src/components/cakeorder-design-sketch-approved-row";
import { CakeorderReferencePhotoReceivedRow } from "../src/components/cakeorder-reference-photo-received-row";
import { CakeorderColourSchemeNotedRow } from "../src/components/cakeorder-colour-scheme-noted-row";
import { CakeorderCakeBoardSizedRow } from "../src/components/cakeorder-cake-board-sized-row";
import { CakeorderBoxReservedRow } from "../src/components/cakeorder-box-reserved-row";
import { CakeorderOrderFormSignedRow } from "../src/components/cakeorder-order-form-signed-row";
import { CakeorderBalanceInvoiceSentRow } from "../src/components/cakeorder-balance-invoice-sent-row";
import { CakeorderDeliveryPostcodeCheckedRow } from "../src/components/cakeorder-delivery-postcode-checked-row";
import { CakeorderTicketPinnedRow } from "../src/components/cakeorder-ticket-pinned-row";

describe("celebration cake order counter desk", () => {
  it("CakeorderEventDateNotedRow", () => {
    const { rerender } = render(<CakeorderEventDateNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<CakeorderEventDateNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("CakeorderCandlesIncludedRow", () => {
    const { rerender } = render(<CakeorderCandlesIncludedRow />);
    expect(screen.getByText("Not included")).toBeTruthy();
    rerender(<CakeorderCandlesIncludedRow included />);
    expect(screen.getByText("Included")).toBeTruthy();
  });
  it("CakeorderTopperChosenRow", () => {
    const { rerender } = render(<CakeorderTopperChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<CakeorderTopperChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("CakeorderDesignSketchApprovedRow", () => {
    const { rerender } = render(<CakeorderDesignSketchApprovedRow />);
    expect(screen.getByText("Not approved")).toBeTruthy();
    rerender(<CakeorderDesignSketchApprovedRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("CakeorderReferencePhotoReceivedRow", () => {
    const { rerender } = render(<CakeorderReferencePhotoReceivedRow />);
    expect(screen.getByText("Not received")).toBeTruthy();
    rerender(<CakeorderReferencePhotoReceivedRow received />);
    expect(screen.getByText("Received")).toBeTruthy();
  });
  it("CakeorderColourSchemeNotedRow", () => {
    const { rerender } = render(<CakeorderColourSchemeNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<CakeorderColourSchemeNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("CakeorderCakeBoardSizedRow", () => {
    const { rerender } = render(<CakeorderCakeBoardSizedRow />);
    expect(screen.getByText("Not sized")).toBeTruthy();
    rerender(<CakeorderCakeBoardSizedRow sized />);
    expect(screen.getByText("Sized")).toBeTruthy();
  });
  it("CakeorderBoxReservedRow", () => {
    const { rerender } = render(<CakeorderBoxReservedRow />);
    expect(screen.getByText("Not reserved")).toBeTruthy();
    rerender(<CakeorderBoxReservedRow reserved />);
    expect(screen.getByText("Reserved")).toBeTruthy();
  });
  it("CakeorderOrderFormSignedRow", () => {
    const { rerender } = render(<CakeorderOrderFormSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<CakeorderOrderFormSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("CakeorderBalanceInvoiceSentRow", () => {
    const { rerender } = render(<CakeorderBalanceInvoiceSentRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<CakeorderBalanceInvoiceSentRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("CakeorderDeliveryPostcodeCheckedRow", () => {
    const { rerender } = render(<CakeorderDeliveryPostcodeCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<CakeorderDeliveryPostcodeCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("CakeorderTicketPinnedRow", () => {
    const { rerender } = render(<CakeorderTicketPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<CakeorderTicketPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
});
