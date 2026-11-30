import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SwimKickboardIssuedRow } from "../src/components/swim-kickboard-issued-row";
import { SwimHairTiedBackRow } from "../src/components/swim-hair-tied-back-row";
import { SwimTowelPackedRow } from "../src/components/swim-towel-packed-row";
import { SwimMedicalFormRow } from "../src/components/swim-medical-form-row";
import { SwimEmergencyContactRow } from "../src/components/swim-emergency-contact-row";
import { SwimLockerKeyRow } from "../src/components/swim-locker-key-row";
import { SwimGogglesRuleRow } from "../src/components/swim-goggles-rule-row";
import { SwimParentViewingRow } from "../src/components/swim-parent-viewing-row";
import { SwimTermFeeRow } from "../src/components/swim-term-fee-row";
import { SwimGalaEntryRow } from "../src/components/swim-gala-entry-row";
import { SwimMakeUpLessonRow } from "../src/components/swim-make-up-lesson-row";
import { SwimWaterTemperatureRow } from "../src/components/swim-water-temperature-row";

describe("vet clinic visit", () => {
  it("SwimKickboardIssuedRow", () => {
    const { rerender } = render(<SwimKickboardIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<SwimKickboardIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("SwimHairTiedBackRow", () => {
    const { rerender } = render(<SwimHairTiedBackRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<SwimHairTiedBackRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("SwimTowelPackedRow", () => {
    const { rerender } = render(<SwimTowelPackedRow />);
    expect(screen.getByText("Not packed")).toBeTruthy();
    rerender(<SwimTowelPackedRow packed />);
    expect(screen.getByText("Packed")).toBeTruthy();
  });
  it("SwimMedicalFormRow", () => {
    const { rerender } = render(<SwimMedicalFormRow />);
    expect(screen.getByText("Not received")).toBeTruthy();
    rerender(<SwimMedicalFormRow received />);
    expect(screen.getByText("Received")).toBeTruthy();
  });
  it("SwimEmergencyContactRow", () => {
    const { rerender } = render(<SwimEmergencyContactRow />);
    expect(screen.getByText("Not on file")).toBeTruthy();
    rerender(<SwimEmergencyContactRow onFile />);
    expect(screen.getByText("On file")).toBeTruthy();
  });
  it("SwimLockerKeyRow", () => {
    const { rerender } = render(<SwimLockerKeyRow />);
    expect(screen.getByText("Held")).toBeTruthy();
    rerender(<SwimLockerKeyRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("SwimGogglesRuleRow", () => {
    const { rerender } = render(<SwimGogglesRuleRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<SwimGogglesRuleRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("SwimParentViewingRow", () => {
    const { rerender } = render(<SwimParentViewingRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<SwimParentViewingRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("SwimTermFeeRow", () => {
    const { rerender } = render(<SwimTermFeeRow />);
    expect(screen.getByText("Not paid")).toBeTruthy();
    rerender(<SwimTermFeeRow paid />);
    expect(screen.getByText("Paid")).toBeTruthy();
  });
  it("SwimGalaEntryRow", () => {
    const { rerender } = render(<SwimGalaEntryRow />);
    expect(screen.getByText("Not entered")).toBeTruthy();
    rerender(<SwimGalaEntryRow entered />);
    expect(screen.getByText("Entered")).toBeTruthy();
  });
  it("SwimMakeUpLessonRow", () => {
    const { rerender } = render(<SwimMakeUpLessonRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<SwimMakeUpLessonRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("SwimWaterTemperatureRow", () => {
    const { rerender } = render(<SwimWaterTemperatureRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<SwimWaterTemperatureRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
});
