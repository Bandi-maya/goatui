import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TuitioncentreLevelCheckBookedRow } from "../src/components/tuitioncentre-level-check-booked-row";
import { TuitioncentreSubjectChosenRow } from "../src/components/tuitioncentre-subject-chosen-row";
import { TuitioncentreTimetableSentRow } from "../src/components/tuitioncentre-timetable-sent-row";
import { TuitioncentreHomeworkFolderIssuedRow } from "../src/components/tuitioncentre-homework-folder-issued-row";
import { TuitioncentreWorksheetsPrintedRow } from "../src/components/tuitioncentre-worksheets-printed-row";
import { TuitioncentreParentContactConfirmedRow } from "../src/components/tuitioncentre-parent-contact-confirmed-row";
import { TuitioncentreTrialSessionDoneRow } from "../src/components/tuitioncentre-trial-session-done-row";
import { TuitioncentreProgressReportEmailedRow } from "../src/components/tuitioncentre-progress-report-emailed-row";
import { TuitioncentreWhiteboardsWipedRow } from "../src/components/tuitioncentre-whiteboards-wiped-row";
import { TuitioncentreBadgeIssuedRow } from "../src/components/tuitioncentre-badge-issued-row";
import { TuitioncentreAbsenceNoticeLoggedRow } from "../src/components/tuitioncentre-absence-notice-logged-row";
import { TuitioncentreFeeReceiptGivenRow } from "../src/components/tuitioncentre-fee-receipt-given-row";

describe("private tuition centre reception desk", () => {
  it("TuitioncentreLevelCheckBookedRow", () => {
    const { rerender } = render(<TuitioncentreLevelCheckBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<TuitioncentreLevelCheckBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("TuitioncentreSubjectChosenRow", () => {
    const { rerender } = render(<TuitioncentreSubjectChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<TuitioncentreSubjectChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("TuitioncentreTimetableSentRow", () => {
    const { rerender } = render(<TuitioncentreTimetableSentRow />);
    expect(screen.getByText("Not sent")).toBeTruthy();
    rerender(<TuitioncentreTimetableSentRow sent />);
    expect(screen.getByText("Sent")).toBeTruthy();
  });
  it("TuitioncentreHomeworkFolderIssuedRow", () => {
    const { rerender } = render(<TuitioncentreHomeworkFolderIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<TuitioncentreHomeworkFolderIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("TuitioncentreWorksheetsPrintedRow", () => {
    const { rerender } = render(<TuitioncentreWorksheetsPrintedRow />);
    expect(screen.getByText("Not printed")).toBeTruthy();
    rerender(<TuitioncentreWorksheetsPrintedRow printed />);
    expect(screen.getByText("Printed")).toBeTruthy();
  });
  it("TuitioncentreParentContactConfirmedRow", () => {
    const { rerender } = render(<TuitioncentreParentContactConfirmedRow />);
    expect(screen.getByText("Not confirmed")).toBeTruthy();
    rerender(<TuitioncentreParentContactConfirmedRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("TuitioncentreTrialSessionDoneRow", () => {
    const { rerender } = render(<TuitioncentreTrialSessionDoneRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<TuitioncentreTrialSessionDoneRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("TuitioncentreProgressReportEmailedRow", () => {
    const { rerender } = render(<TuitioncentreProgressReportEmailedRow />);
    expect(screen.getByText("Not emailed")).toBeTruthy();
    rerender(<TuitioncentreProgressReportEmailedRow emailed />);
    expect(screen.getByText("Emailed")).toBeTruthy();
  });
  it("TuitioncentreWhiteboardsWipedRow", () => {
    const { rerender } = render(<TuitioncentreWhiteboardsWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<TuitioncentreWhiteboardsWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("TuitioncentreBadgeIssuedRow", () => {
    const { rerender } = render(<TuitioncentreBadgeIssuedRow />);
    expect(screen.getByText("Not issued")).toBeTruthy();
    rerender(<TuitioncentreBadgeIssuedRow issued />);
    expect(screen.getByText("Issued")).toBeTruthy();
  });
  it("TuitioncentreAbsenceNoticeLoggedRow", () => {
    const { rerender } = render(<TuitioncentreAbsenceNoticeLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<TuitioncentreAbsenceNoticeLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("TuitioncentreFeeReceiptGivenRow", () => {
    const { rerender } = render(<TuitioncentreFeeReceiptGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<TuitioncentreFeeReceiptGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
});
