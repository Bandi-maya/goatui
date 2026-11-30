import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { InstructorRow } from "../src/components/instructor-row";
import { TheoryTestStatusRow } from "../src/components/theory-test-status-row";
import { PracticalTestDateRow } from "../src/components/practical-test-date-row";
import { CarTransmissionRow } from "../src/components/car-transmission-row";
import { LogbookHoursRow } from "../src/components/logbook-hours-row";
import { TestCentreRow } from "../src/components/test-centre-row";
import { PassCertificateRow } from "../src/components/pass-certificate-row";
import { DualControlCarRow } from "../src/components/dual-control-car-row";
import { ProvisionalLicenceCheckRow } from "../src/components/provisional-licence-check-row";
import { LessonLengthRow } from "../src/components/lesson-length-row";
import { HazardPerceptionPracticeRow } from "../src/components/hazard-perception-practice-row";
import { LessonPaymentReceivedRow } from "../src/components/lesson-payment-received-row";

describe("driving lessons", () => {
  it("InstructorRow", () => {
    const { rerender } = render(<InstructorRow />);
    expect(screen.getByText("Requested")).toBeTruthy();
    rerender(<InstructorRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("TheoryTestStatusRow", () => {
    const { rerender } = render(<TheoryTestStatusRow />);
    expect(screen.getByText("Booked")).toBeTruthy();
    rerender(<TheoryTestStatusRow passed />);
    expect(screen.getByText("Passed")).toBeTruthy();
  });
  it("CarTransmissionRow", () => {
    const { rerender } = render(<CarTransmissionRow />);
    expect(screen.getByText("Manual")).toBeTruthy();
    rerender(<CarTransmissionRow manual={false} />);
    expect(screen.getByText("Automatic")).toBeTruthy();
  });
  it("TestCentreRow", () => {
    const { rerender } = render(<TestCentreRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<TestCentreRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("PassCertificateRow", () => {
    const { rerender } = render(<PassCertificateRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<PassCertificateRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("DualControlCarRow", () => {
    const { rerender } = render(<DualControlCarRow />);
    expect(screen.getByText("Dual controls")).toBeTruthy();
    rerender(<DualControlCarRow dual={false} />);
    expect(screen.getByText("Standard")).toBeTruthy();
  });
  it("ProvisionalLicenceCheckRow", () => {
    const { rerender } = render(<ProvisionalLicenceCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<ProvisionalLicenceCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("HazardPerceptionPracticeRow", () => {
    const { rerender } = render(<HazardPerceptionPracticeRow />);
    expect(screen.getByText("To do")).toBeTruthy();
    rerender(<HazardPerceptionPracticeRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("LessonPaymentReceivedRow", () => {
    const { rerender } = render(<LessonPaymentReceivedRow />);
    expect(screen.getByText("Due")).toBeTruthy();
    rerender(<LessonPaymentReceivedRow received />);
    expect(screen.getByText("Received")).toBeTruthy();
  });
  it("PracticalTestDateRow", () => {
    render(<PracticalTestDateRow date="Practical test, 2 Feb 2027" />);
    expect(screen.getByText("Practical test, 2 Feb 2027")).toBeTruthy();
  });
  it("LogbookHoursRow", () => {
    render(<LogbookHoursRow hours="20 of 40 hours logged" />);
    expect(screen.getByText("20 of 40 hours logged")).toBeTruthy();
  });
  it("LessonLengthRow", () => {
    render(<LessonLengthRow length="One hour lessons" />);
    expect(screen.getByText("One hour lessons")).toBeTruthy();
  });
});
