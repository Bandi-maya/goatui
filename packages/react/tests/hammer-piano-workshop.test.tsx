import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HammerPitchRaisedRow } from "../src/components/hammer-pitch-raised-row";
import { HammerStringReplacedRow } from "../src/components/hammer-string-replaced-row";
import { HammerFeltsReplacedRow } from "../src/components/hammer-felts-replaced-row";
import { HammerDampersRegulatedRow } from "../src/components/hammer-dampers-regulated-row";
import { HammerKeysLevelledRow } from "../src/components/hammer-keys-levelled-row";
import { HammerPedalsAdjustedRow } from "../src/components/hammer-pedals-adjusted-row";
import { HammerActionRegulatedRow } from "../src/components/hammer-action-regulated-row";
import { HammerHumidityCheckedRow } from "../src/components/hammer-humidity-checked-row";
import { HammerStoolSuppliedRow } from "../src/components/hammer-stool-supplied-row";
import { HammerTuningVisitRow } from "../src/components/hammer-tuning-visit-row";
import { HammerCastersSetRow } from "../src/components/hammer-casters-set-row";
import { HammerLidHingeRow } from "../src/components/hammer-lid-hinge-row";

describe("vet clinic visit", () => {
  it("HammerPitchRaisedRow", () => {
    const { rerender } = render(<HammerPitchRaisedRow />);
    expect(screen.getByText("Not raised")).toBeTruthy();
    rerender(<HammerPitchRaisedRow raised />);
    expect(screen.getByText("Raised")).toBeTruthy();
  });
  it("HammerStringReplacedRow", () => {
    const { rerender } = render(<HammerStringReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<HammerStringReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("HammerFeltsReplacedRow", () => {
    const { rerender } = render(<HammerFeltsReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<HammerFeltsReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("HammerDampersRegulatedRow", () => {
    const { rerender } = render(<HammerDampersRegulatedRow />);
    expect(screen.getByText("Not regulated")).toBeTruthy();
    rerender(<HammerDampersRegulatedRow regulated />);
    expect(screen.getByText("Regulated")).toBeTruthy();
  });
  it("HammerKeysLevelledRow", () => {
    const { rerender } = render(<HammerKeysLevelledRow />);
    expect(screen.getByText("Not levelled")).toBeTruthy();
    rerender(<HammerKeysLevelledRow levelled />);
    expect(screen.getByText("Levelled")).toBeTruthy();
  });
  it("HammerPedalsAdjustedRow", () => {
    const { rerender } = render(<HammerPedalsAdjustedRow />);
    expect(screen.getByText("Not adjusted")).toBeTruthy();
    rerender(<HammerPedalsAdjustedRow adjusted />);
    expect(screen.getByText("Adjusted")).toBeTruthy();
  });
  it("HammerActionRegulatedRow", () => {
    const { rerender } = render(<HammerActionRegulatedRow />);
    expect(screen.getByText("Not regulated")).toBeTruthy();
    rerender(<HammerActionRegulatedRow regulated />);
    expect(screen.getByText("Regulated")).toBeTruthy();
  });
  it("HammerHumidityCheckedRow", () => {
    const { rerender } = render(<HammerHumidityCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<HammerHumidityCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("HammerStoolSuppliedRow", () => {
    const { rerender } = render(<HammerStoolSuppliedRow />);
    expect(screen.getByText("Not supplied")).toBeTruthy();
    rerender(<HammerStoolSuppliedRow supplied />);
    expect(screen.getByText("Supplied")).toBeTruthy();
  });
  it("HammerTuningVisitRow", () => {
    const { rerender } = render(<HammerTuningVisitRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<HammerTuningVisitRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("HammerCastersSetRow", () => {
    const { rerender } = render(<HammerCastersSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<HammerCastersSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("HammerLidHingeRow", () => {
    const { rerender } = render(<HammerLidHingeRow />);
    expect(screen.getByText("Loose")).toBeTruthy();
    rerender(<HammerLidHingeRow fixed />);
    expect(screen.getByText("Fixed")).toBeTruthy();
  });
});
