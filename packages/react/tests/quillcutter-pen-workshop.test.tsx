import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { QuillcutterFeathersCuredRow } from "../src/components/quillcutter-feathers-cured-row";
import { QuillcutterShaftsHardenedRow } from "../src/components/quillcutter-shafts-hardened-row";
import { QuillcutterBarrelsClearedRow } from "../src/components/quillcutter-barrels-cleared-row";
import { QuillcutterNibsSlitRow } from "../src/components/quillcutter-nibs-slit-row";
import { QuillcutterTipsShapedRow } from "../src/components/quillcutter-tips-shaped-row";
import { QuillcutterInkWellsFilledRow } from "../src/components/quillcutter-ink-wells-filled-row";
import { QuillcutterTestStrokesDrawnRow } from "../src/components/quillcutter-test-strokes-drawn-row";
import { QuillcutterPenHoldersTurnedRow } from "../src/components/quillcutter-pen-holders-turned-row";
import { QuillcutterBlotterSandRefilledRow } from "../src/components/quillcutter-blotter-sand-refilled-row";
import { QuillcutterPenKnifeCappedRow } from "../src/components/quillcutter-pen-knife-capped-row";
import { QuillcutterSpiritLampPutOutRow } from "../src/components/quillcutter-spirit-lamp-put-out-row";
import { QuillcutterGiftBoxesLinedRow } from "../src/components/quillcutter-gift-boxes-lined-row";

describe("quillcutter pen workshop", () => {
  it("QuillcutterFeathersCuredRow", () => {
    const { rerender } = render(<QuillcutterFeathersCuredRow />);
    expect(screen.getByText("Not cured")).toBeTruthy();
    rerender(<QuillcutterFeathersCuredRow cured />);
    expect(screen.getByText("Cured")).toBeTruthy();
  });
  it("QuillcutterShaftsHardenedRow", () => {
    const { rerender } = render(<QuillcutterShaftsHardenedRow />);
    expect(screen.getByText("Not hardened")).toBeTruthy();
    rerender(<QuillcutterShaftsHardenedRow hardened />);
    expect(screen.getByText("Hardened")).toBeTruthy();
  });
  it("QuillcutterBarrelsClearedRow", () => {
    const { rerender } = render(<QuillcutterBarrelsClearedRow />);
    expect(screen.getByText("Not cleared")).toBeTruthy();
    rerender(<QuillcutterBarrelsClearedRow cleared />);
    expect(screen.getByText("Cleared")).toBeTruthy();
  });
  it("QuillcutterNibsSlitRow", () => {
    const { rerender } = render(<QuillcutterNibsSlitRow />);
    expect(screen.getByText("Not slit")).toBeTruthy();
    rerender(<QuillcutterNibsSlitRow slit />);
    expect(screen.getByText("Slit")).toBeTruthy();
  });
  it("QuillcutterTipsShapedRow", () => {
    const { rerender } = render(<QuillcutterTipsShapedRow />);
    expect(screen.getByText("Not shaped")).toBeTruthy();
    rerender(<QuillcutterTipsShapedRow shaped />);
    expect(screen.getByText("Shaped")).toBeTruthy();
  });
  it("QuillcutterInkWellsFilledRow", () => {
    const { rerender } = render(<QuillcutterInkWellsFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<QuillcutterInkWellsFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("QuillcutterTestStrokesDrawnRow", () => {
    const { rerender } = render(<QuillcutterTestStrokesDrawnRow />);
    expect(screen.getByText("Not drawn")).toBeTruthy();
    rerender(<QuillcutterTestStrokesDrawnRow drawn />);
    expect(screen.getByText("Drawn")).toBeTruthy();
  });
  it("QuillcutterPenHoldersTurnedRow", () => {
    const { rerender } = render(<QuillcutterPenHoldersTurnedRow />);
    expect(screen.getByText("Not turned")).toBeTruthy();
    rerender(<QuillcutterPenHoldersTurnedRow turned />);
    expect(screen.getByText("Turned")).toBeTruthy();
  });
  it("QuillcutterBlotterSandRefilledRow", () => {
    const { rerender } = render(<QuillcutterBlotterSandRefilledRow />);
    expect(screen.getByText("Not refilled")).toBeTruthy();
    rerender(<QuillcutterBlotterSandRefilledRow refilled />);
    expect(screen.getByText("Refilled")).toBeTruthy();
  });
  it("QuillcutterPenKnifeCappedRow", () => {
    const { rerender } = render(<QuillcutterPenKnifeCappedRow />);
    expect(screen.getByText("Not capped")).toBeTruthy();
    rerender(<QuillcutterPenKnifeCappedRow capped />);
    expect(screen.getByText("Capped")).toBeTruthy();
  });
  it("QuillcutterSpiritLampPutOutRow", () => {
    const { rerender } = render(<QuillcutterSpiritLampPutOutRow />);
    expect(screen.getByText("Not put out")).toBeTruthy();
    rerender(<QuillcutterSpiritLampPutOutRow out />);
    expect(screen.getByText("Put out")).toBeTruthy();
  });
  it("QuillcutterGiftBoxesLinedRow", () => {
    const { rerender } = render(<QuillcutterGiftBoxesLinedRow />);
    expect(screen.getByText("Not lined")).toBeTruthy();
    rerender(<QuillcutterGiftBoxesLinedRow lined />);
    expect(screen.getByText("Lined")).toBeTruthy();
  });
});
