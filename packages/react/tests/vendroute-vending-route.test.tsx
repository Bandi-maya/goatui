import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { VendrouteCoilsFilledRow } from "../src/components/vendroute-coils-filled-row";
import { VendrouteExpiryCheckedRow } from "../src/components/vendroute-expiry-checked-row";
import { VendrouteCoinBoxEmptiedRow } from "../src/components/vendroute-coin-box-emptied-row";
import { VendroutePriceLabelsFittedRow } from "../src/components/vendroute-price-labels-fitted-row";
import { VendrouteJamClearedRow } from "../src/components/vendroute-jam-cleared-row";
import { VendrouteRefundLogSignedRow } from "../src/components/vendroute-refund-log-signed-row";
import { VendrouteMachineWipedRow } from "../src/components/vendroute-machine-wiped-row";
import { VendrouteCoolingRunningRow } from "../src/components/vendroute-cooling-running-row";
import { VendroutePlanogramMatchedRow } from "../src/components/vendroute-planogram-matched-row";
import { VendrouteDoorLockedRow } from "../src/components/vendroute-door-locked-row";
import { VendrouteSalesCountRecordedRow } from "../src/components/vendroute-sales-count-recorded-row";
import { VendrouteSpoiledRemovedRow } from "../src/components/vendroute-spoiled-removed-row";

describe("vending route", () => {
  it("VendrouteCoilsFilledRow", () => {
    const { rerender } = render(<VendrouteCoilsFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<VendrouteCoilsFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("VendrouteExpiryCheckedRow", () => {
    const { rerender } = render(<VendrouteExpiryCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<VendrouteExpiryCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("VendrouteCoinBoxEmptiedRow", () => {
    const { rerender } = render(<VendrouteCoinBoxEmptiedRow />);
    expect(screen.getByText("Not emptied")).toBeTruthy();
    rerender(<VendrouteCoinBoxEmptiedRow emptied />);
    expect(screen.getByText("Emptied")).toBeTruthy();
  });
  it("VendroutePriceLabelsFittedRow", () => {
    const { rerender } = render(<VendroutePriceLabelsFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<VendroutePriceLabelsFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("VendrouteJamClearedRow", () => {
    const { rerender } = render(<VendrouteJamClearedRow />);
    expect(screen.getByText("Not cleared")).toBeTruthy();
    rerender(<VendrouteJamClearedRow cleared />);
    expect(screen.getByText("Cleared")).toBeTruthy();
  });
  it("VendrouteRefundLogSignedRow", () => {
    const { rerender } = render(<VendrouteRefundLogSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<VendrouteRefundLogSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("VendrouteMachineWipedRow", () => {
    const { rerender } = render(<VendrouteMachineWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<VendrouteMachineWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("VendrouteCoolingRunningRow", () => {
    const { rerender } = render(<VendrouteCoolingRunningRow />);
    expect(screen.getByText("Not running")).toBeTruthy();
    rerender(<VendrouteCoolingRunningRow running />);
    expect(screen.getByText("Running")).toBeTruthy();
  });
  it("VendroutePlanogramMatchedRow", () => {
    const { rerender } = render(<VendroutePlanogramMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<VendroutePlanogramMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("VendrouteDoorLockedRow", () => {
    const { rerender } = render(<VendrouteDoorLockedRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<VendrouteDoorLockedRow locked />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("VendrouteSalesCountRecordedRow", () => {
    const { rerender } = render(<VendrouteSalesCountRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<VendrouteSalesCountRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("VendrouteSpoiledRemovedRow", () => {
    const { rerender } = render(<VendrouteSpoiledRemovedRow />);
    expect(screen.getByText("Not removed")).toBeTruthy();
    rerender(<VendrouteSpoiledRemovedRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
});
