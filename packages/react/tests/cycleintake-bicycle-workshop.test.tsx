import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CycleintakeSerialRecordedRow } from "../src/components/cycleintake-serial-recorded-row";
import { CycleintakeMarksPhotographedRow } from "../src/components/cycleintake-marks-photographed-row";
import { CycleintakeAccessoriesListedRow } from "../src/components/cycleintake-accessories-listed-row";
import { CycleintakeFaultDescribedRow } from "../src/components/cycleintake-fault-described-row";
import { CycleintakeEstimateApprovedRow } from "../src/components/cycleintake-estimate-approved-row";
import { CycleintakeDepositLoggedRow } from "../src/components/cycleintake-deposit-logged-row";
import { CycleintakeContactConfirmedRow } from "../src/components/cycleintake-contact-confirmed-row";
import { CycleintakePickupPromisedRow } from "../src/components/cycleintake-pickup-promised-row";
import { CycleintakeBrakesTestedRow } from "../src/components/cycleintake-brakes-tested-row";
import { CycleintakeBikeRackedRow } from "../src/components/cycleintake-bike-racked-row";
import { CycleintakeBatteryRemovedRow } from "../src/components/cycleintake-battery-removed-row";
import { CycleintakeJobCardPrintedRow } from "../src/components/cycleintake-job-card-printed-row";

describe("bicycle intake desk", () => {
  it("CycleintakeSerialRecordedRow", () => {
    const { rerender } = render(<CycleintakeSerialRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<CycleintakeSerialRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("CycleintakeMarksPhotographedRow", () => {
    const { rerender } = render(<CycleintakeMarksPhotographedRow />);
    expect(screen.getByText("Not photographed")).toBeTruthy();
    rerender(<CycleintakeMarksPhotographedRow photographed />);
    expect(screen.getByText("Photographed")).toBeTruthy();
  });
  it("CycleintakeAccessoriesListedRow", () => {
    const { rerender } = render(<CycleintakeAccessoriesListedRow />);
    expect(screen.getByText("Not listed")).toBeTruthy();
    rerender(<CycleintakeAccessoriesListedRow listed />);
    expect(screen.getByText("Listed")).toBeTruthy();
  });
  it("CycleintakeFaultDescribedRow", () => {
    const { rerender } = render(<CycleintakeFaultDescribedRow />);
    expect(screen.getByText("Not described")).toBeTruthy();
    rerender(<CycleintakeFaultDescribedRow described />);
    expect(screen.getByText("Described")).toBeTruthy();
  });
  it("CycleintakeEstimateApprovedRow", () => {
    const { rerender } = render(<CycleintakeEstimateApprovedRow />);
    expect(screen.getByText("Not approved")).toBeTruthy();
    rerender(<CycleintakeEstimateApprovedRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("CycleintakeDepositLoggedRow", () => {
    const { rerender } = render(<CycleintakeDepositLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<CycleintakeDepositLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("CycleintakeContactConfirmedRow", () => {
    const { rerender } = render(<CycleintakeContactConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<CycleintakeContactConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("CycleintakePickupPromisedRow", () => {
    const { rerender } = render(<CycleintakePickupPromisedRow />);
    expect(screen.getByText("Not promised")).toBeTruthy();
    rerender(<CycleintakePickupPromisedRow promised />);
    expect(screen.getByText("Promised")).toBeTruthy();
  });
  it("CycleintakeBrakesTestedRow", () => {
    const { rerender } = render(<CycleintakeBrakesTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<CycleintakeBrakesTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("CycleintakeBikeRackedRow", () => {
    const { rerender } = render(<CycleintakeBikeRackedRow />);
    expect(screen.getByText("Not racked")).toBeTruthy();
    rerender(<CycleintakeBikeRackedRow racked />);
    expect(screen.getByText("Racked")).toBeTruthy();
  });
  it("CycleintakeBatteryRemovedRow", () => {
    const { rerender } = render(<CycleintakeBatteryRemovedRow />);
    expect(screen.getByText("Not removed")).toBeTruthy();
    rerender(<CycleintakeBatteryRemovedRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
  it("CycleintakeJobCardPrintedRow", () => {
    const { rerender } = render(<CycleintakeJobCardPrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<CycleintakeJobCardPrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
});
