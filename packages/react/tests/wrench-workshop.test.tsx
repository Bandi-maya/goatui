import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WrenchBikeTypeRow } from "../src/components/wrench-bike-type-row";
import { WrenchMechanicRow } from "../src/components/wrench-mechanic-row";
import { WrenchWheelAndTyreSizeRow } from "../src/components/wrench-wheel-and-tyre-size-row";
import { WrenchPuncturePatchRow } from "../src/components/wrench-puncture-patch-row";
import { WrenchCleanAndLubeRow } from "../src/components/wrench-clean-and-lube-row";
import { WrenchSpareTubeRow } from "../src/components/wrench-spare-tube-row";
import { WrenchDropOffTagRow } from "../src/components/wrench-drop-off-tag-row";
import { WrenchLightsFittedRow } from "../src/components/wrench-lights-fitted-row";
import { WrenchWheelTrueingRow } from "../src/components/wrench-wheel-trueing-row";
import { WrenchPedalFitRow } from "../src/components/wrench-pedal-fit-row";
import { WrenchLockAndKeyRow } from "../src/components/wrench-lock-and-key-row";
import { WrenchBellAndMudguardRow } from "../src/components/wrench-bell-and-mudguard-row";

describe("wrench workshop", () => {
  it("WrenchBikeTypeRow", () => {
    const { rerender } = render(<WrenchBikeTypeRow />);
    expect(screen.getByText("Not checked in")).toBeTruthy();
    rerender(<WrenchBikeTypeRow checkedIn />);
    expect(screen.getByText("Checked in")).toBeTruthy();
  });
  it("WrenchMechanicRow", () => {
    const { rerender } = render(<WrenchMechanicRow />);
    expect(screen.getByText("Waiting")).toBeTruthy();
    rerender(<WrenchMechanicRow started />);
    expect(screen.getByText("Started")).toBeTruthy();
  });
  it("WrenchWheelAndTyreSizeRow", () => {
    const { rerender } = render(<WrenchWheelAndTyreSizeRow />);
    expect(screen.getByText("Not verified")).toBeTruthy();
    rerender(<WrenchWheelAndTyreSizeRow verified />);
    expect(screen.getByText("Verified")).toBeTruthy();
  });
  it("WrenchPuncturePatchRow", () => {
    const { rerender } = render(<WrenchPuncturePatchRow />);
    expect(screen.getByText("Not patched")).toBeTruthy();
    rerender(<WrenchPuncturePatchRow patched />);
    expect(screen.getByText("Patched")).toBeTruthy();
  });
  it("WrenchCleanAndLubeRow", () => {
    const { rerender } = render(<WrenchCleanAndLubeRow />);
    expect(screen.getByText("To do")).toBeTruthy();
    rerender(<WrenchCleanAndLubeRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("WrenchSpareTubeRow", () => {
    const { rerender } = render(<WrenchSpareTubeRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<WrenchSpareTubeRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("WrenchDropOffTagRow", () => {
    const { rerender } = render(<WrenchDropOffTagRow />);
    expect(screen.getByText("Not attached")).toBeTruthy();
    rerender(<WrenchDropOffTagRow attached />);
    expect(screen.getByText("Attached")).toBeTruthy();
  });
  it("WrenchLightsFittedRow", () => {
    const { rerender } = render(<WrenchLightsFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<WrenchLightsFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("WrenchWheelTrueingRow", () => {
    const { rerender } = render(<WrenchWheelTrueingRow />);
    expect(screen.getByText("To do")).toBeTruthy();
    rerender(<WrenchWheelTrueingRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("WrenchPedalFitRow", () => {
    const { rerender } = render(<WrenchPedalFitRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<WrenchPedalFitRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("WrenchLockAndKeyRow", () => {
    const { rerender } = render(<WrenchLockAndKeyRow />);
    expect(screen.getByText("Held")).toBeTruthy();
    rerender(<WrenchLockAndKeyRow handedOver />);
    expect(screen.getByText("Handed over")).toBeTruthy();
  });
  it("WrenchBellAndMudguardRow", () => {
    const { rerender } = render(<WrenchBellAndMudguardRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<WrenchBellAndMudguardRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
});
