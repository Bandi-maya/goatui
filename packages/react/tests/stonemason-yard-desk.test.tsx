import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StonemasonSlabMeasuredRow } from "../src/components/stonemason-slab-measured-row";
import { StonemasonPaperTemplateCutRow } from "../src/components/stonemason-paper-template-cut-row";
import { StonemasonChiselsSharpenedRow } from "../src/components/stonemason-chisels-sharpened-row";
import { StonemasonLettersMarkedOutRow } from "../src/components/stonemason-letters-marked-out-row";
import { StonemasonMortarMixedRow } from "../src/components/stonemason-mortar-mixed-row";
import { StonemasonLimeBucketCoveredRow } from "../src/components/stonemason-lime-bucket-covered-row";
import { StonemasonDustMaskFittedRow } from "../src/components/stonemason-dust-mask-fitted-row";
import { StonemasonLiftingStrapsCheckedRow } from "../src/components/stonemason-lifting-straps-checked-row";
import { StonemasonBenchLevelledRow } from "../src/components/stonemason-bench-levelled-row";
import { StonemasonBlockWrappedRow } from "../src/components/stonemason-block-wrapped-row";
import { StonemasonPalletLoadedRow } from "../src/components/stonemason-pallet-loaded-row";
import { StonemasonYardSweptRow } from "../src/components/stonemason-yard-swept-row";

describe("windscreen repair workshop desk", () => {
  it("StonemasonSlabMeasuredRow", () => {
    const { rerender } = render(<StonemasonSlabMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<StonemasonSlabMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("StonemasonPaperTemplateCutRow", () => {
    const { rerender } = render(<StonemasonPaperTemplateCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<StonemasonPaperTemplateCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("StonemasonChiselsSharpenedRow", () => {
    const { rerender } = render(<StonemasonChiselsSharpenedRow />);
    expect(screen.getByText("Not sharpened")).toBeTruthy();
    rerender(<StonemasonChiselsSharpenedRow sharpened />);
    expect(screen.getByText("Sharpened")).toBeTruthy();
  });
  it("StonemasonLettersMarkedOutRow", () => {
    const { rerender } = render(<StonemasonLettersMarkedOutRow />);
    expect(screen.getByText("Not marked")).toBeTruthy();
    rerender(<StonemasonLettersMarkedOutRow marked />);
    expect(screen.getByText("Marked")).toBeTruthy();
  });
  it("StonemasonMortarMixedRow", () => {
    const { rerender } = render(<StonemasonMortarMixedRow />);
    expect(screen.getByText("Not mixed")).toBeTruthy();
    rerender(<StonemasonMortarMixedRow mixed />);
    expect(screen.getByText("Mixed")).toBeTruthy();
  });
  it("StonemasonLimeBucketCoveredRow", () => {
    const { rerender } = render(<StonemasonLimeBucketCoveredRow />);
    expect(screen.getByText("Not covered")).toBeTruthy();
    rerender(<StonemasonLimeBucketCoveredRow covered />);
    expect(screen.getByText("Covered")).toBeTruthy();
  });
  it("StonemasonDustMaskFittedRow", () => {
    const { rerender } = render(<StonemasonDustMaskFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<StonemasonDustMaskFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("StonemasonLiftingStrapsCheckedRow", () => {
    const { rerender } = render(<StonemasonLiftingStrapsCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<StonemasonLiftingStrapsCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("StonemasonBenchLevelledRow", () => {
    const { rerender } = render(<StonemasonBenchLevelledRow />);
    expect(screen.getByText("Not levelled")).toBeTruthy();
    rerender(<StonemasonBenchLevelledRow levelled />);
    expect(screen.getByText("Levelled")).toBeTruthy();
  });
  it("StonemasonBlockWrappedRow", () => {
    const { rerender } = render(<StonemasonBlockWrappedRow />);
    expect(screen.getByText("Not wrapped")).toBeTruthy();
    rerender(<StonemasonBlockWrappedRow wrapped />);
    expect(screen.getByText("Wrapped")).toBeTruthy();
  });
  it("StonemasonPalletLoadedRow", () => {
    const { rerender } = render(<StonemasonPalletLoadedRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<StonemasonPalletLoadedRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("StonemasonYardSweptRow", () => {
    const { rerender } = render(<StonemasonYardSweptRow />);
    expect(screen.getByText("Not swept")).toBeTruthy();
    rerender(<StonemasonYardSweptRow swept />);
    expect(screen.getByText("Swept")).toBeTruthy();
  });
});
