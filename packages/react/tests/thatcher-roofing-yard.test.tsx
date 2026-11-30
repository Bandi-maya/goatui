import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThatcherSparsSplitRow } from "../src/components/thatcher-spars-split-row";
import { ThatcherHazelPointedRow } from "../src/components/thatcher-hazel-pointed-row";
import { ThatcherYealmsWettedRow } from "../src/components/thatcher-yealms-wetted-row";
import { ThatcherLeggettsSharpenedRow } from "../src/components/thatcher-leggetts-sharpened-row";
import { ThatcherRidgeRollMadeRow } from "../src/components/thatcher-ridge-roll-made-row";
import { ThatcherWireNettingUnrolledRow } from "../src/components/thatcher-wire-netting-unrolled-row";
import { ThatcherEavesLineStrungRow } from "../src/components/thatcher-eaves-line-strung-row";
import { ThatcherFlashingLeadCutRow } from "../src/components/thatcher-flashing-lead-cut-row";
import { ThatcherRoofLadderTiedRow } from "../src/components/thatcher-roof-ladder-tied-row";
import { ThatcherTarpWeightedRow } from "../src/components/thatcher-tarp-weighted-row";
import { ThatcherStrawStackCoveredRow } from "../src/components/thatcher-straw-stack-covered-row";
import { ThatcherSitePhotosFiledRow } from "../src/components/thatcher-site-photos-filed-row";

describe("windscreen repair workshop desk", () => {
  it("ThatcherSparsSplitRow", () => {
    const { rerender } = render(<ThatcherSparsSplitRow />);
    expect(screen.getByText("Not split")).toBeTruthy();
    rerender(<ThatcherSparsSplitRow split />);
    expect(screen.getByText("Split")).toBeTruthy();
  });
  it("ThatcherHazelPointedRow", () => {
    const { rerender } = render(<ThatcherHazelPointedRow />);
    expect(screen.getByText("Not pointed")).toBeTruthy();
    rerender(<ThatcherHazelPointedRow pointed />);
    expect(screen.getByText("Pointed")).toBeTruthy();
  });
  it("ThatcherYealmsWettedRow", () => {
    const { rerender } = render(<ThatcherYealmsWettedRow />);
    expect(screen.getByText("Not wetted")).toBeTruthy();
    rerender(<ThatcherYealmsWettedRow wetted />);
    expect(screen.getByText("Wetted")).toBeTruthy();
  });
  it("ThatcherLeggettsSharpenedRow", () => {
    const { rerender } = render(<ThatcherLeggettsSharpenedRow />);
    expect(screen.getByText("Not sharpened")).toBeTruthy();
    rerender(<ThatcherLeggettsSharpenedRow sharpened />);
    expect(screen.getByText("Sharpened")).toBeTruthy();
  });
  it("ThatcherRidgeRollMadeRow", () => {
    const { rerender } = render(<ThatcherRidgeRollMadeRow />);
    expect(screen.getByText("Not made")).toBeTruthy();
    rerender(<ThatcherRidgeRollMadeRow made />);
    expect(screen.getByText("Made")).toBeTruthy();
  });
  it("ThatcherWireNettingUnrolledRow", () => {
    const { rerender } = render(<ThatcherWireNettingUnrolledRow />);
    expect(screen.getByText("Not unrolled")).toBeTruthy();
    rerender(<ThatcherWireNettingUnrolledRow unrolled />);
    expect(screen.getByText("Unrolled")).toBeTruthy();
  });
  it("ThatcherEavesLineStrungRow", () => {
    const { rerender } = render(<ThatcherEavesLineStrungRow />);
    expect(screen.getByText("Not strung")).toBeTruthy();
    rerender(<ThatcherEavesLineStrungRow strung />);
    expect(screen.getByText("Strung")).toBeTruthy();
  });
  it("ThatcherFlashingLeadCutRow", () => {
    const { rerender } = render(<ThatcherFlashingLeadCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<ThatcherFlashingLeadCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("ThatcherRoofLadderTiedRow", () => {
    const { rerender } = render(<ThatcherRoofLadderTiedRow />);
    expect(screen.getByText("Not tied")).toBeTruthy();
    rerender(<ThatcherRoofLadderTiedRow tied />);
    expect(screen.getByText("Tied")).toBeTruthy();
  });
  it("ThatcherTarpWeightedRow", () => {
    const { rerender } = render(<ThatcherTarpWeightedRow />);
    expect(screen.getByText("Not weighted")).toBeTruthy();
    rerender(<ThatcherTarpWeightedRow weighted />);
    expect(screen.getByText("Weighted")).toBeTruthy();
  });
  it("ThatcherStrawStackCoveredRow", () => {
    const { rerender } = render(<ThatcherStrawStackCoveredRow />);
    expect(screen.getByText("Not covered")).toBeTruthy();
    rerender(<ThatcherStrawStackCoveredRow covered />);
    expect(screen.getByText("Covered")).toBeTruthy();
  });
  it("ThatcherSitePhotosFiledRow", () => {
    const { rerender } = render(<ThatcherSitePhotosFiledRow />);
    expect(screen.getByText("Not filed")).toBeTruthy();
    rerender(<ThatcherSitePhotosFiledRow filed />);
    expect(screen.getByText("Filed")).toBeTruthy();
  });
});
