import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CabChildSeatFittedRow } from "../src/components/cab-child-seat-fitted-row";
import { CabWheelchairAccessibleRow } from "../src/components/cab-wheelchair-accessible-row";
import { CabMeterStartedRow } from "../src/components/cab-meter-started-row";
import { CabDispatchAcceptedRow } from "../src/components/cab-dispatch-accepted-row";
import { CabVehicleCleanedRow } from "../src/components/cab-vehicle-cleaned-row";
import { CabLicenceDisplayedRow } from "../src/components/cab-licence-displayed-row";
import { CabCardReaderWorkingRow } from "../src/components/cab-card-reader-working-row";
import { CabRadioCheckRow } from "../src/components/cab-radio-check-row";
import { CabNoShowWaitedRow } from "../src/components/cab-no-show-waited-row";
import { CabReceiptEmailedRow } from "../src/components/cab-receipt-emailed-row";
import { CabPetFriendlyRow } from "../src/components/cab-pet-friendly-row";
import { CabSeatbeltCheckRow } from "../src/components/cab-seatbelt-check-row";

describe("vet clinic visit", () => {
  it("CabChildSeatFittedRow", () => {
    const { rerender } = render(<CabChildSeatFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<CabChildSeatFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("CabWheelchairAccessibleRow", () => {
    const { rerender } = render(<CabWheelchairAccessibleRow />);
    expect(screen.getByText("Not ready")).toBeTruthy();
    rerender(<CabWheelchairAccessibleRow ready />);
    expect(screen.getByText("Ready")).toBeTruthy();
  });
  it("CabMeterStartedRow", () => {
    const { rerender } = render(<CabMeterStartedRow />);
    expect(screen.getByText("Not started")).toBeTruthy();
    rerender(<CabMeterStartedRow started />);
    expect(screen.getByText("Started")).toBeTruthy();
  });
  it("CabDispatchAcceptedRow", () => {
    const { rerender } = render(<CabDispatchAcceptedRow />);
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<CabDispatchAcceptedRow accepted />);
    expect(screen.getByText("Accepted")).toBeTruthy();
  });
  it("CabVehicleCleanedRow", () => {
    const { rerender } = render(<CabVehicleCleanedRow />);
    expect(screen.getByText("Not cleaned")).toBeTruthy();
    rerender(<CabVehicleCleanedRow cleaned />);
    expect(screen.getByText("Cleaned")).toBeTruthy();
  });
  it("CabLicenceDisplayedRow", () => {
    const { rerender } = render(<CabLicenceDisplayedRow />);
    expect(screen.getByText("Not displayed")).toBeTruthy();
    rerender(<CabLicenceDisplayedRow displayed />);
    expect(screen.getByText("Displayed")).toBeTruthy();
  });
  it("CabCardReaderWorkingRow", () => {
    const { rerender } = render(<CabCardReaderWorkingRow />);
    expect(screen.getByText("Not working")).toBeTruthy();
    rerender(<CabCardReaderWorkingRow working />);
    expect(screen.getByText("Working")).toBeTruthy();
  });
  it("CabRadioCheckRow", () => {
    const { rerender } = render(<CabRadioCheckRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<CabRadioCheckRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("CabNoShowWaitedRow", () => {
    const { rerender } = render(<CabNoShowWaitedRow />);
    expect(screen.getByText("Not waited")).toBeTruthy();
    rerender(<CabNoShowWaitedRow waited />);
    expect(screen.getByText("Waited")).toBeTruthy();
  });
  it("CabReceiptEmailedRow", () => {
    const { rerender } = render(<CabReceiptEmailedRow />);
    expect(screen.getByText("Not emailed")).toBeTruthy();
    rerender(<CabReceiptEmailedRow emailed />);
    expect(screen.getByText("Emailed")).toBeTruthy();
  });
  it("CabPetFriendlyRow", () => {
    const { rerender } = render(<CabPetFriendlyRow />);
    expect(screen.getByText("Not accepted")).toBeTruthy();
    rerender(<CabPetFriendlyRow accepted />);
    expect(screen.getByText("Accepted")).toBeTruthy();
  });
  it("CabSeatbeltCheckRow", () => {
    const { rerender } = render(<CabSeatbeltCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<CabSeatbeltCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
});
