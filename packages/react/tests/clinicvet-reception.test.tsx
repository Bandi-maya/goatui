import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ClinicvetOwnerDetailsRow } from "../src/components/clinicvet-owner-details-row";
import { ClinicvetPetLeadOnRow } from "../src/components/clinicvet-pet-lead-on-row";
import { ClinicvetPhoneMessageRow } from "../src/components/clinicvet-phone-message-row";
import { ClinicvetInsuranceClaimRow } from "../src/components/clinicvet-insurance-claim-row";
import { ClinicvetMedicineCollectedRow } from "../src/components/clinicvet-medicine-collected-row";
import { ClinicvetVaccineReminderRow } from "../src/components/clinicvet-vaccine-reminder-row";
import { ClinicvetTreatmentEstimateRow } from "../src/components/clinicvet-treatment-estimate-row";
import { ClinicvetReceiptPrintedRow } from "../src/components/clinicvet-receipt-printed-row";
import { ClinicvetWaterBowlRow } from "../src/components/clinicvet-water-bowl-row";
import { ClinicvetCatRoomRow } from "../src/components/clinicvet-cat-room-row";
import { ClinicvetPuppyPackRow } from "../src/components/clinicvet-puppy-pack-row";
import { ClinicvetDoorLatchedRow } from "../src/components/clinicvet-door-latched-row";

describe("vet reception", () => {
  it("ClinicvetOwnerDetailsRow", () => {
    const { rerender } = render(<ClinicvetOwnerDetailsRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<ClinicvetOwnerDetailsRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("ClinicvetPetLeadOnRow", () => {
    const { rerender } = render(<ClinicvetPetLeadOnRow />);
    expect(screen.getByText("Not secured")).toBeTruthy();
    rerender(<ClinicvetPetLeadOnRow secured />);
    expect(screen.getByText("Secured")).toBeTruthy();
  });
  it("ClinicvetPhoneMessageRow", () => {
    const { rerender } = render(<ClinicvetPhoneMessageRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<ClinicvetPhoneMessageRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("ClinicvetInsuranceClaimRow", () => {
    const { rerender } = render(<ClinicvetInsuranceClaimRow />);
    expect(screen.getByText("Not filed")).toBeTruthy();
    rerender(<ClinicvetInsuranceClaimRow filed />);
    expect(screen.getByText("Filed")).toBeTruthy();
  });
  it("ClinicvetMedicineCollectedRow", () => {
    const { rerender } = render(<ClinicvetMedicineCollectedRow />);
    expect(screen.getByText("Not collected")).toBeTruthy();
    rerender(<ClinicvetMedicineCollectedRow collected />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("ClinicvetVaccineReminderRow", () => {
    const { rerender } = render(<ClinicvetVaccineReminderRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<ClinicvetVaccineReminderRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("ClinicvetTreatmentEstimateRow", () => {
    const { rerender } = render(<ClinicvetTreatmentEstimateRow />);
    expect(screen.getByText("Not explained")).toBeTruthy();
    rerender(<ClinicvetTreatmentEstimateRow explained />);
    expect(screen.getByText("Explained")).toBeTruthy();
  });
  it("ClinicvetReceiptPrintedRow", () => {
    const { rerender } = render(<ClinicvetReceiptPrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<ClinicvetReceiptPrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("ClinicvetWaterBowlRow", () => {
    const { rerender } = render(<ClinicvetWaterBowlRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<ClinicvetWaterBowlRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("ClinicvetCatRoomRow", () => {
    const { rerender } = render(<ClinicvetCatRoomRow />);
    expect(screen.getByText("Not ready")).toBeTruthy();
    rerender(<ClinicvetCatRoomRow ready />);
    expect(screen.getByText("Ready")).toBeTruthy();
  });
  it("ClinicvetPuppyPackRow", () => {
    const { rerender } = render(<ClinicvetPuppyPackRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<ClinicvetPuppyPackRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("ClinicvetDoorLatchedRow", () => {
    const { rerender } = render(<ClinicvetDoorLatchedRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<ClinicvetDoorLatchedRow latched />);
    expect(screen.getByText("Latched")).toBeTruthy();
  });
});
