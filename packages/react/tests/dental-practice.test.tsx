import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { NewPatientFormProgressRow } from "../src/components/new-patient-form-progress-row";
import { CheckUpIntervalRow } from "../src/components/check-up-interval-row";
import { FeeBandRow } from "../src/components/fee-band-row";
import { PreferredDentistRow } from "../src/components/preferred-dentist-row";
import { SurgeryRoomAssignmentRow } from "../src/components/surgery-room-assignment-row";
import { MedicalHistoryUpdatedRow } from "../src/components/medical-history-updated-row";
import { PhotoIdCheckRow } from "../src/components/photo-id-check-row";
import { InterpreterRequestRow } from "../src/components/interpreter-request-row";
import { ReceptionDeskNoteRow } from "../src/components/reception-desk-note-row";
import { AccessibilityNeedsNoteRow } from "../src/components/accessibility-needs-note-row";
import { SedationEscortArrangedRow } from "../src/components/sedation-escort-arranged-row";
import { NextOfKinOnFileRow } from "../src/components/next-of-kin-on-file-row";

describe("dental practice", () => {
  it("NewPatientFormProgressRow", () => {
    const { rerender } = render(<NewPatientFormProgressRow />);
    expect(screen.getByText("In progress")).toBeTruthy();
    rerender(<NewPatientFormProgressRow complete />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("FeeBandRow", () => {
    const { rerender } = render(<FeeBandRow />);
    expect(screen.getByText("NHS")).toBeTruthy();
    rerender(<FeeBandRow nhs={false} />);
    expect(screen.getByText("Private")).toBeTruthy();
  });
  it("SurgeryRoomAssignmentRow", () => {
    const { rerender } = render(<SurgeryRoomAssignmentRow />);
    expect(screen.getByText("Pending")).toBeTruthy();
    rerender(<SurgeryRoomAssignmentRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("MedicalHistoryUpdatedRow", () => {
    const { rerender } = render(<MedicalHistoryUpdatedRow />);
    expect(screen.getByText("Due")).toBeTruthy();
    rerender(<MedicalHistoryUpdatedRow updated />);
    expect(screen.getByText("Updated")).toBeTruthy();
  });
  it("PhotoIdCheckRow", () => {
    const { rerender } = render(<PhotoIdCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<PhotoIdCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("InterpreterRequestRow", () => {
    const { rerender } = render(<InterpreterRequestRow />);
    expect(screen.getByText("Requested")).toBeTruthy();
    rerender(<InterpreterRequestRow arranged />);
    expect(screen.getByText("Arranged")).toBeTruthy();
  });
  it("ReceptionDeskNoteRow", () => {
    const { rerender } = render(<ReceptionDeskNoteRow />);
    expect(screen.getByText("Unread")).toBeTruthy();
    rerender(<ReceptionDeskNoteRow read />);
    expect(screen.getByText("Read")).toBeTruthy();
  });
  it("AccessibilityNeedsNoteRow", () => {
    const { rerender } = render(<AccessibilityNeedsNoteRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<AccessibilityNeedsNoteRow inPlace />);
    expect(screen.getByText("In place")).toBeTruthy();
  });
  it("SedationEscortArrangedRow", () => {
    const { rerender } = render(<SedationEscortArrangedRow />);
    expect(screen.getByText("Not named")).toBeTruthy();
    rerender(<SedationEscortArrangedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("NextOfKinOnFileRow", () => {
    const { rerender } = render(<NextOfKinOnFileRow />);
    expect(screen.getByText("Missing")).toBeTruthy();
    rerender(<NextOfKinOnFileRow onFile />);
    expect(screen.getByText("On file")).toBeTruthy();
  });
  it("CheckUpIntervalRow", () => {
    render(<CheckUpIntervalRow interval="Every 12 months" />);
    expect(screen.getByText("Every 12 months")).toBeTruthy();
  });
  it("PreferredDentistRow", () => {
    const fn = vi.fn();
    render(<PreferredDentistRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
});
