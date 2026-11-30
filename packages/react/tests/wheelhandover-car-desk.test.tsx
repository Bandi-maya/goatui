import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WheelhandoverKeysHandedRow } from "../src/components/wheelhandover-keys-handed-row";
import { WheelhandoverFuelLevelNotedRow } from "../src/components/wheelhandover-fuel-level-noted-row";
import { WheelhandoverMileageRecordedRow } from "../src/components/wheelhandover-mileage-recorded-row";
import { WheelhandoverLPlatesFittedRow } from "../src/components/wheelhandover-l-plates-fitted-row";
import { WheelhandoverTyrePressureCheckedRow } from "../src/components/wheelhandover-tyre-pressure-checked-row";
import { WheelhandoverDamageSheetSignedRow } from "../src/components/wheelhandover-damage-sheet-signed-row";
import { WheelhandoverLessonLogUpdatedRow } from "../src/components/wheelhandover-lesson-log-updated-row";
import { WheelhandoverDiscDisplayedRow } from "../src/components/wheelhandover-disc-displayed-row";
import { WheelhandoverNextPupilNotedRow } from "../src/components/wheelhandover-next-pupil-noted-row";
import { WheelhandoverConeBagReturnedRow } from "../src/components/wheelhandover-cone-bag-returned-row";
import { WheelhandoverCarParkedInBayRow } from "../src/components/wheelhandover-car-parked-in-bay-row";
import { WheelhandoverWarningLightsClearRow } from "../src/components/wheelhandover-warning-lights-clear-row";

describe("car handover desk", () => {
  it("WheelhandoverKeysHandedRow", () => {
    const { rerender } = render(<WheelhandoverKeysHandedRow />);
    expect(screen.getByText("Not handed over")).toBeTruthy();
    rerender(<WheelhandoverKeysHandedRow handed />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
  it("WheelhandoverFuelLevelNotedRow", () => {
    const { rerender } = render(<WheelhandoverFuelLevelNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<WheelhandoverFuelLevelNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("WheelhandoverMileageRecordedRow", () => {
    const { rerender } = render(<WheelhandoverMileageRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<WheelhandoverMileageRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("WheelhandoverLPlatesFittedRow", () => {
    const { rerender } = render(<WheelhandoverLPlatesFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<WheelhandoverLPlatesFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("WheelhandoverTyrePressureCheckedRow", () => {
    const { rerender } = render(<WheelhandoverTyrePressureCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<WheelhandoverTyrePressureCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("WheelhandoverDamageSheetSignedRow", () => {
    const { rerender } = render(<WheelhandoverDamageSheetSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<WheelhandoverDamageSheetSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("WheelhandoverLessonLogUpdatedRow", () => {
    const { rerender } = render(<WheelhandoverLessonLogUpdatedRow />);
    expect(screen.getByText("Not updated")).toBeTruthy();
    rerender(<WheelhandoverLessonLogUpdatedRow updated />);
    expect(screen.getByText("Updated")).toBeTruthy();
  });
  it("WheelhandoverDiscDisplayedRow", () => {
    const { rerender } = render(<WheelhandoverDiscDisplayedRow />);
    expect(screen.getByText("Not displayed")).toBeTruthy();
    rerender(<WheelhandoverDiscDisplayedRow displayed />);
    expect(screen.getByText("Displayed")).toBeTruthy();
  });
  it("WheelhandoverNextPupilNotedRow", () => {
    const { rerender } = render(<WheelhandoverNextPupilNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<WheelhandoverNextPupilNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("WheelhandoverConeBagReturnedRow", () => {
    const { rerender } = render(<WheelhandoverConeBagReturnedRow />);
    expect(screen.getByText("Not returned")).toBeTruthy();
    rerender(<WheelhandoverConeBagReturnedRow returned />);
    expect(screen.getByText("Returned")).toBeTruthy();
  });
  it("WheelhandoverCarParkedInBayRow", () => {
    const { rerender } = render(<WheelhandoverCarParkedInBayRow />);
    expect(screen.getByText("Not parked")).toBeTruthy();
    rerender(<WheelhandoverCarParkedInBayRow parked />);
    expect(screen.getByText("Parked")).toBeTruthy();
  });
  it("WheelhandoverWarningLightsClearRow", () => {
    const { rerender } = render(<WheelhandoverWarningLightsClearRow />);
    expect(screen.getByText("Lit")).toBeTruthy();
    rerender(<WheelhandoverWarningLightsClearRow clear />);
    expect(screen.getByText("Clear")).toBeTruthy();
  });
});
