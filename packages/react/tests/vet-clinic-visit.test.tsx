import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { VetDentalCheckRow } from "../src/components/vet-dental-check-row";
import { VetNeuteringRecoveryRow } from "../src/components/vet-neutering-recovery-row";
import { VetPetPassportRow } from "../src/components/vet-pet-passport-row";
import { VetBloodSampleTakenRow } from "../src/components/vet-blood-sample-taken-row";
import { VetConeFittedRow } from "../src/components/vet-cone-fitted-row";
import { VetSuturesCheckRow } from "../src/components/vet-sutures-check-row";
import { VetClawTrimRow } from "../src/components/vet-claw-trim-row";
import { VetEarCheckRow } from "../src/components/vet-ear-check-row";
import { VetLabSampleSentRow } from "../src/components/vet-lab-sample-sent-row";
import { VetNurseClinicRow } from "../src/components/vet-nurse-clinic-row";
import { VetDietFoodSuppliedRow } from "../src/components/vet-diet-food-supplied-row";
import { VetConsultRoomAssignedRow } from "../src/components/vet-consult-room-assigned-row";

describe("vet clinic visit", () => {
  it("VetDentalCheckRow", () => {
    const { rerender } = render(<VetDentalCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<VetDentalCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("VetNeuteringRecoveryRow", () => {
    const { rerender } = render(<VetNeuteringRecoveryRow />);
    expect(screen.getByText("Healing")).toBeTruthy();
    rerender(<VetNeuteringRecoveryRow healed />);
    expect(screen.getByText("Healed")).toBeTruthy();
  });
  it("VetPetPassportRow", () => {
    const { rerender } = render(<VetPetPassportRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<VetPetPassportRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("VetBloodSampleTakenRow", () => {
    const { rerender } = render(<VetBloodSampleTakenRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<VetBloodSampleTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
  it("VetConeFittedRow", () => {
    const { rerender } = render(<VetConeFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<VetConeFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("VetSuturesCheckRow", () => {
    const { rerender } = render(<VetSuturesCheckRow />);
    expect(screen.getByText("In place")).toBeTruthy();
    rerender(<VetSuturesCheckRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
  it("VetClawTrimRow", () => {
    const { rerender } = render(<VetClawTrimRow />);
    expect(screen.getByText("Not trimmed")).toBeTruthy();
    rerender(<VetClawTrimRow trimmed />);
    expect(screen.getByText("Trimmed")).toBeTruthy();
  });
  it("VetEarCheckRow", () => {
    const { rerender } = render(<VetEarCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<VetEarCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("VetLabSampleSentRow", () => {
    const { rerender } = render(<VetLabSampleSentRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<VetLabSampleSentRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("VetNurseClinicRow", () => {
    const { rerender } = render(<VetNurseClinicRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<VetNurseClinicRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("VetDietFoodSuppliedRow", () => {
    const { rerender } = render(<VetDietFoodSuppliedRow />);
    expect(screen.getByText("Not supplied")).toBeTruthy();
    rerender(<VetDietFoodSuppliedRow supplied />);
    expect(screen.getByText("Supplied")).toBeTruthy();
  });
  it("VetConsultRoomAssignedRow", () => {
    const { rerender } = render(<VetConsultRoomAssignedRow />);
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<VetConsultRoomAssignedRow assigned />);
    expect(screen.getByText("Assigned")).toBeTruthy();
  });
});
