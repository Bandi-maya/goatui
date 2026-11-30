import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PianoshopServiceTagAttachedRow } from "../src/components/pianoshop-service-tag-attached-row";
import { PianoshopSerialNumberRecordedRow } from "../src/components/pianoshop-serial-number-recorded-row";
import { PianoshopConditionPhotosTakenRow } from "../src/components/pianoshop-condition-photos-taken-row";
import { PianoshopKeyTopsCleanedRow } from "../src/components/pianoshop-key-tops-cleaned-row";
import { PianoshopMusicDeskRepairedRow } from "../src/components/pianoshop-music-desk-repaired-row";
import { PianoshopSoundboardInspectedRow } from "../src/components/pianoshop-soundboard-inspected-row";
import { PianoshopTuningPinsTestedRow } from "../src/components/pianoshop-tuning-pins-tested-row";
import { PianoshopEstimateSignedRow } from "../src/components/pianoshop-estimate-signed-row";
import { PianoshopMovingStrapsLoadedRow } from "../src/components/pianoshop-moving-straps-loaded-row";
import { PianoshopPickupSlotBookedRow } from "../src/components/pianoshop-pickup-slot-booked-row";
import { PianoshopTuningForkCalibratedRow } from "../src/components/pianoshop-tuning-fork-calibrated-row";
import { PianoshopInvoiceEmailedRow } from "../src/components/pianoshop-invoice-emailed-row";

describe("piano tuning and repair workshop desk", () => {
  it("PianoshopServiceTagAttachedRow", () => {
    const { rerender } = render(<PianoshopServiceTagAttachedRow />);
    expect(screen.getByText("Not tagged")).toBeTruthy();
    rerender(<PianoshopServiceTagAttachedRow tagged />);
    expect(screen.getByText("Tagged")).toBeTruthy();
  });
  it("PianoshopSerialNumberRecordedRow", () => {
    const { rerender } = render(<PianoshopSerialNumberRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<PianoshopSerialNumberRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("PianoshopConditionPhotosTakenRow", () => {
    const { rerender } = render(<PianoshopConditionPhotosTakenRow />);
    expect(screen.getByText("Photos not taken")).toBeTruthy();
    rerender(<PianoshopConditionPhotosTakenRow photosTaken />);
    expect(screen.getByText("Photos taken")).toBeTruthy();
  });
  it("PianoshopKeyTopsCleanedRow", () => {
    const { rerender } = render(<PianoshopKeyTopsCleanedRow />);
    expect(screen.getByText("Not cleaned")).toBeTruthy();
    rerender(<PianoshopKeyTopsCleanedRow cleaned />);
    expect(screen.getByText("Cleaned")).toBeTruthy();
  });
  it("PianoshopMusicDeskRepairedRow", () => {
    const { rerender } = render(<PianoshopMusicDeskRepairedRow />);
    expect(screen.getByText("Not repaired")).toBeTruthy();
    rerender(<PianoshopMusicDeskRepairedRow repaired />);
    expect(screen.getByText("Repaired")).toBeTruthy();
  });
  it("PianoshopSoundboardInspectedRow", () => {
    const { rerender } = render(<PianoshopSoundboardInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<PianoshopSoundboardInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("PianoshopTuningPinsTestedRow", () => {
    const { rerender } = render(<PianoshopTuningPinsTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<PianoshopTuningPinsTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("PianoshopEstimateSignedRow", () => {
    const { rerender } = render(<PianoshopEstimateSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<PianoshopEstimateSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("PianoshopMovingStrapsLoadedRow", () => {
    const { rerender } = render(<PianoshopMovingStrapsLoadedRow />);
    expect(screen.getByText("Straps not loaded")).toBeTruthy();
    rerender(<PianoshopMovingStrapsLoadedRow strapsLoaded />);
    expect(screen.getByText("Straps loaded")).toBeTruthy();
  });
  it("PianoshopPickupSlotBookedRow", () => {
    const { rerender } = render(<PianoshopPickupSlotBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<PianoshopPickupSlotBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("PianoshopTuningForkCalibratedRow", () => {
    const { rerender } = render(<PianoshopTuningForkCalibratedRow />);
    expect(screen.getByText("Not calibrated")).toBeTruthy();
    rerender(<PianoshopTuningForkCalibratedRow calibrated />);
    expect(screen.getByText("Calibrated")).toBeTruthy();
  });
  it("PianoshopInvoiceEmailedRow", () => {
    const { rerender } = render(<PianoshopInvoiceEmailedRow />);
    expect(screen.getByText("Not emailed")).toBeTruthy();
    rerender(<PianoshopInvoiceEmailedRow emailed />);
    expect(screen.getByText("Emailed")).toBeTruthy();
  });
});
