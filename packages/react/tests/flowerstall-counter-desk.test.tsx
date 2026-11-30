import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FlowerstallPitchSetUpRow } from "../src/components/flowerstall-pitch-set-up-row";
import { FlowerstallDisplayTableDressedRow } from "../src/components/flowerstall-display-table-dressed-row";
import { FlowerstallParasolPeggedRow } from "../src/components/flowerstall-parasol-pegged-row";
import { FlowerstallPriceBoardWrittenRow } from "../src/components/flowerstall-price-board-written-row";
import { FlowerstallPaperConesStackedRow } from "../src/components/flowerstall-paper-cones-stacked-row";
import { FlowerstallStemsBunchedRow } from "../src/components/flowerstall-stems-bunched-row";
import { FlowerstallCashFloatCountedRow } from "../src/components/flowerstall-cash-float-counted-row";
import { FlowerstallCardReaderChargedRow } from "../src/components/flowerstall-card-reader-charged-row";
import { FlowerstallFlowerFoodGivenRow } from "../src/components/flowerstall-flower-food-given-row";
import { FlowerstallUnsoldBunchesMarkedDownRow } from "../src/components/flowerstall-unsold-bunches-marked-down-row";
import { FlowerstallPitchFeePaidRow } from "../src/components/flowerstall-pitch-fee-paid-row";
import { FlowerstallVanPackedDownRow } from "../src/components/flowerstall-van-packed-down-row";

describe("market flower stall counter desk", () => {
  it("FlowerstallPitchSetUpRow", () => {
    const { rerender } = render(<FlowerstallPitchSetUpRow />);
    expect(screen.getByText("Not set up")).toBeTruthy();
    rerender(<FlowerstallPitchSetUpRow setUp />);
    expect(screen.getByText("Set up")).toBeTruthy();
  });
  it("FlowerstallDisplayTableDressedRow", () => {
    const { rerender } = render(<FlowerstallDisplayTableDressedRow />);
    expect(screen.getByText("Not dressed")).toBeTruthy();
    rerender(<FlowerstallDisplayTableDressedRow dressed />);
    expect(screen.getByText("Dressed")).toBeTruthy();
  });
  it("FlowerstallParasolPeggedRow", () => {
    const { rerender } = render(<FlowerstallParasolPeggedRow />);
    expect(screen.getByText("Not pegged")).toBeTruthy();
    rerender(<FlowerstallParasolPeggedRow pegged />);
    expect(screen.getByText("Pegged")).toBeTruthy();
  });
  it("FlowerstallPriceBoardWrittenRow", () => {
    const { rerender } = render(<FlowerstallPriceBoardWrittenRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<FlowerstallPriceBoardWrittenRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("FlowerstallPaperConesStackedRow", () => {
    const { rerender } = render(<FlowerstallPaperConesStackedRow />);
    expect(screen.getByText("Not stacked")).toBeTruthy();
    rerender(<FlowerstallPaperConesStackedRow stacked />);
    expect(screen.getByText("Stacked")).toBeTruthy();
  });
  it("FlowerstallStemsBunchedRow", () => {
    const { rerender } = render(<FlowerstallStemsBunchedRow />);
    expect(screen.getByText("Not bunched")).toBeTruthy();
    rerender(<FlowerstallStemsBunchedRow bunched />);
    expect(screen.getByText("Bunched")).toBeTruthy();
  });
  it("FlowerstallCashFloatCountedRow", () => {
    const { rerender } = render(<FlowerstallCashFloatCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<FlowerstallCashFloatCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("FlowerstallCardReaderChargedRow", () => {
    const { rerender } = render(<FlowerstallCardReaderChargedRow />);
    expect(screen.getByText("Not charged")).toBeTruthy();
    rerender(<FlowerstallCardReaderChargedRow charged />);
    expect(screen.getByText("Charged")).toBeTruthy();
  });
  it("FlowerstallFlowerFoodGivenRow", () => {
    const { rerender } = render(<FlowerstallFlowerFoodGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<FlowerstallFlowerFoodGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("FlowerstallUnsoldBunchesMarkedDownRow", () => {
    const { rerender } = render(<FlowerstallUnsoldBunchesMarkedDownRow />);
    expect(screen.getByText("Not marked down")).toBeTruthy();
    rerender(<FlowerstallUnsoldBunchesMarkedDownRow markedDown />);
    expect(screen.getByText("Marked down")).toBeTruthy();
  });
  it("FlowerstallPitchFeePaidRow", () => {
    const { rerender } = render(<FlowerstallPitchFeePaidRow />);
    expect(screen.getByText("Not paid")).toBeTruthy();
    rerender(<FlowerstallPitchFeePaidRow paid />);
    expect(screen.getByText("Paid")).toBeTruthy();
  });
  it("FlowerstallVanPackedDownRow", () => {
    const { rerender } = render(<FlowerstallVanPackedDownRow />);
    expect(screen.getByText("Not packed down")).toBeTruthy();
    rerender(<FlowerstallVanPackedDownRow packedDown />);
    expect(screen.getByText("Packed down")).toBeTruthy();
  });
});
