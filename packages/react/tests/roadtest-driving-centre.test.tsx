import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RoadtestEyesightCheckRow } from "../src/components/roadtest-eyesight-check-row";
import { RoadtestShowMeQuestionRow } from "../src/components/roadtest-show-me-question-row";
import { RoadtestTellMeQuestionRow } from "../src/components/roadtest-tell-me-question-row";
import { RoadtestReversingManoeuvreRow } from "../src/components/roadtest-reversing-manoeuvre-row";
import { RoadtestEmergencyStopRow } from "../src/components/roadtest-emergency-stop-row";
import { RoadtestIndependentDrivingRow } from "../src/components/roadtest-independent-driving-row";
import { RoadtestExaminerSeatedRow } from "../src/components/roadtest-examiner-seated-row";
import { RoadtestMirrorFittedRow } from "../src/components/roadtest-mirror-fitted-row";
import { RoadtestFaultSheetRow } from "../src/components/roadtest-fault-sheet-row";
import { RoadtestFeePaidRow } from "../src/components/roadtest-fee-paid-row";
import { RoadtestCarCheckedRow } from "../src/components/roadtest-car-checked-row";
import { RoadtestBayParkRow } from "../src/components/roadtest-bay-park-row";

describe("driving test centre", () => {
  it("RoadtestEyesightCheckRow", () => {
    const { rerender } = render(<RoadtestEyesightCheckRow />);
    expect(screen.getByText("Not passed")).toBeTruthy();
    rerender(<RoadtestEyesightCheckRow passed />);
    expect(screen.getByText("Passed")).toBeTruthy();
  });
  it("RoadtestShowMeQuestionRow", () => {
    const { rerender } = render(<RoadtestShowMeQuestionRow />);
    expect(screen.getByText("Not answered")).toBeTruthy();
    rerender(<RoadtestShowMeQuestionRow answered />);
    expect(screen.getByText("Answered")).toBeTruthy();
  });
  it("RoadtestTellMeQuestionRow", () => {
    const { rerender } = render(<RoadtestTellMeQuestionRow />);
    expect(screen.getByText("Not answered")).toBeTruthy();
    rerender(<RoadtestTellMeQuestionRow answered />);
    expect(screen.getByText("Answered")).toBeTruthy();
  });
  it("RoadtestReversingManoeuvreRow", () => {
    const { rerender } = render(<RoadtestReversingManoeuvreRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<RoadtestReversingManoeuvreRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("RoadtestEmergencyStopRow", () => {
    const { rerender } = render(<RoadtestEmergencyStopRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<RoadtestEmergencyStopRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("RoadtestIndependentDrivingRow", () => {
    const { rerender } = render(<RoadtestIndependentDrivingRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<RoadtestIndependentDrivingRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("RoadtestExaminerSeatedRow", () => {
    const { rerender } = render(<RoadtestExaminerSeatedRow />);
    expect(screen.getByText("Not seated")).toBeTruthy();
    rerender(<RoadtestExaminerSeatedRow seated />);
    expect(screen.getByText("Seated")).toBeTruthy();
  });
  it("RoadtestMirrorFittedRow", () => {
    const { rerender } = render(<RoadtestMirrorFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<RoadtestMirrorFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("RoadtestFaultSheetRow", () => {
    const { rerender } = render(<RoadtestFaultSheetRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<RoadtestFaultSheetRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("RoadtestFeePaidRow", () => {
    const { rerender } = render(<RoadtestFeePaidRow />);
    expect(screen.getByText("Not paid")).toBeTruthy();
    rerender(<RoadtestFeePaidRow paid />);
    expect(screen.getByText("Paid")).toBeTruthy();
  });
  it("RoadtestCarCheckedRow", () => {
    const { rerender } = render(<RoadtestCarCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<RoadtestCarCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("RoadtestBayParkRow", () => {
    const { rerender } = render(<RoadtestBayParkRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<RoadtestBayParkRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
});
