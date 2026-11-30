import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WoodturnerBlanksMountedRow } from "../src/components/woodturner-blanks-mounted-row";
import { WoodturnerToolRestSetRow } from "../src/components/woodturner-tool-rest-set-row";
import { WoodturnerGougesHonedRow } from "../src/components/woodturner-gouges-honed-row";
import { WoodturnerLatheSpeedSetRow } from "../src/components/woodturner-lathe-speed-set-row";
import { WoodturnerBowlsSandedRow } from "../src/components/woodturner-bowls-sanded-row";
import { WoodturnerFinishOilWipedRow } from "../src/components/woodturner-finish-oil-wiped-row";
import { WoodturnerEndGrainSealedRow } from "../src/components/woodturner-end-grain-sealed-row";
import { WoodturnerChuckJawsTightenedRow } from "../src/components/woodturner-chuck-jaws-tightened-row";
import { WoodturnerFaceShieldWornRow } from "../src/components/woodturner-face-shield-worn-row";
import { WoodturnerDustExtractorEmptiedRow } from "../src/components/woodturner-dust-extractor-emptied-row";
import { WoodturnerShavingsBaggedRow } from "../src/components/woodturner-shavings-bagged-row";
import { WoodturnerLatheGuardLoweredRow } from "../src/components/woodturner-lathe-guard-lowered-row";

describe("woodturner lathe shop", () => {
  it("WoodturnerBlanksMountedRow", () => {
    const { rerender } = render(<WoodturnerBlanksMountedRow />);
    expect(screen.getByText("Not mounted")).toBeTruthy();
    rerender(<WoodturnerBlanksMountedRow mounted />);
    expect(screen.getByText("Mounted")).toBeTruthy();
  });
  it("WoodturnerToolRestSetRow", () => {
    const { rerender } = render(<WoodturnerToolRestSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<WoodturnerToolRestSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("WoodturnerGougesHonedRow", () => {
    const { rerender } = render(<WoodturnerGougesHonedRow />);
    expect(screen.getByText("Not honed")).toBeTruthy();
    rerender(<WoodturnerGougesHonedRow honed />);
    expect(screen.getByText("Honed")).toBeTruthy();
  });
  it("WoodturnerLatheSpeedSetRow", () => {
    const { rerender } = render(<WoodturnerLatheSpeedSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<WoodturnerLatheSpeedSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("WoodturnerBowlsSandedRow", () => {
    const { rerender } = render(<WoodturnerBowlsSandedRow />);
    expect(screen.getByText("Not sanded")).toBeTruthy();
    rerender(<WoodturnerBowlsSandedRow sanded />);
    expect(screen.getByText("Sanded")).toBeTruthy();
  });
  it("WoodturnerFinishOilWipedRow", () => {
    const { rerender } = render(<WoodturnerFinishOilWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<WoodturnerFinishOilWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("WoodturnerEndGrainSealedRow", () => {
    const { rerender } = render(<WoodturnerEndGrainSealedRow />);
    expect(screen.getByText("Not sealed")).toBeTruthy();
    rerender(<WoodturnerEndGrainSealedRow sealed />);
    expect(screen.getByText("Sealed")).toBeTruthy();
  });
  it("WoodturnerChuckJawsTightenedRow", () => {
    const { rerender } = render(<WoodturnerChuckJawsTightenedRow />);
    expect(screen.getByText("Not tightened")).toBeTruthy();
    rerender(<WoodturnerChuckJawsTightenedRow tightened />);
    expect(screen.getByText("Tightened")).toBeTruthy();
  });
  it("WoodturnerFaceShieldWornRow", () => {
    const { rerender } = render(<WoodturnerFaceShieldWornRow />);
    expect(screen.getByText("Not worn")).toBeTruthy();
    rerender(<WoodturnerFaceShieldWornRow worn />);
    expect(screen.getByText("Worn")).toBeTruthy();
  });
  it("WoodturnerDustExtractorEmptiedRow", () => {
    const { rerender } = render(<WoodturnerDustExtractorEmptiedRow />);
    expect(screen.getByText("Not emptied")).toBeTruthy();
    rerender(<WoodturnerDustExtractorEmptiedRow emptied />);
    expect(screen.getByText("Emptied")).toBeTruthy();
  });
  it("WoodturnerShavingsBaggedRow", () => {
    const { rerender } = render(<WoodturnerShavingsBaggedRow />);
    expect(screen.getByText("Not bagged")).toBeTruthy();
    rerender(<WoodturnerShavingsBaggedRow bagged />);
    expect(screen.getByText("Bagged")).toBeTruthy();
  });
  it("WoodturnerLatheGuardLoweredRow", () => {
    const { rerender } = render(<WoodturnerLatheGuardLoweredRow />);
    expect(screen.getByText("Not lowered")).toBeTruthy();
    rerender(<WoodturnerLatheGuardLoweredRow lowered />);
    expect(screen.getByText("Lowered")).toBeTruthy();
  });
});
