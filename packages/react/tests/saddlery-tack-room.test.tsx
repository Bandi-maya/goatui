import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SaddlerySaddlesRackedRow } from "../src/components/saddlery-saddles-racked-row";
import { SaddleryBridlesHungRow } from "../src/components/saddlery-bridles-hung-row";
import { SaddleryStirrupIronsPolishedRow } from "../src/components/saddlery-stirrup-irons-polished-row";
import { SaddleryGirthsWashedRow } from "../src/components/saddlery-girths-washed-row";
import { SaddleryBitsRinsedRow } from "../src/components/saddlery-bits-rinsed-row";
import { SaddleryNumnahsDriedRow } from "../src/components/saddlery-numnahs-dried-row";
import { SaddleryRugsFoldedRow } from "../src/components/saddlery-rugs-folded-row";
import { SaddleryHoofPicksCountedRow } from "../src/components/saddlery-hoof-picks-counted-row";
import { SaddleryStitchingInspectedRow } from "../src/components/saddlery-stitching-inspected-row";
import { SaddleryTackRoomSweptRow } from "../src/components/saddlery-tack-room-swept-row";
import { SaddleryLoanBookSignedRow } from "../src/components/saddlery-loan-book-signed-row";
import { SaddleryFeedChartPinnedRow } from "../src/components/saddlery-feed-chart-pinned-row";

describe("saddlery tack room", () => {
  it("SaddlerySaddlesRackedRow", () => {
    const { rerender } = render(<SaddlerySaddlesRackedRow />);
    expect(screen.getByText("Not racked")).toBeTruthy();
    rerender(<SaddlerySaddlesRackedRow racked />);
    expect(screen.getByText("Racked")).toBeTruthy();
  });
  it("SaddleryBridlesHungRow", () => {
    const { rerender } = render(<SaddleryBridlesHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<SaddleryBridlesHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("SaddleryStirrupIronsPolishedRow", () => {
    const { rerender } = render(<SaddleryStirrupIronsPolishedRow />);
    expect(screen.getByText("Not polished")).toBeTruthy();
    rerender(<SaddleryStirrupIronsPolishedRow polished />);
    expect(screen.getByText("Polished")).toBeTruthy();
  });
  it("SaddleryGirthsWashedRow", () => {
    const { rerender } = render(<SaddleryGirthsWashedRow />);
    expect(screen.getByText("Not washed")).toBeTruthy();
    rerender(<SaddleryGirthsWashedRow washed />);
    expect(screen.getByText("Washed")).toBeTruthy();
  });
  it("SaddleryBitsRinsedRow", () => {
    const { rerender } = render(<SaddleryBitsRinsedRow />);
    expect(screen.getByText("Not rinsed")).toBeTruthy();
    rerender(<SaddleryBitsRinsedRow rinsed />);
    expect(screen.getByText("Rinsed")).toBeTruthy();
  });
  it("SaddleryNumnahsDriedRow", () => {
    const { rerender } = render(<SaddleryNumnahsDriedRow />);
    expect(screen.getByText("Not dried")).toBeTruthy();
    rerender(<SaddleryNumnahsDriedRow dried />);
    expect(screen.getByText("Dried")).toBeTruthy();
  });
  it("SaddleryRugsFoldedRow", () => {
    const { rerender } = render(<SaddleryRugsFoldedRow />);
    expect(screen.getByText("Not folded")).toBeTruthy();
    rerender(<SaddleryRugsFoldedRow folded />);
    expect(screen.getByText("Folded")).toBeTruthy();
  });
  it("SaddleryHoofPicksCountedRow", () => {
    const { rerender } = render(<SaddleryHoofPicksCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<SaddleryHoofPicksCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("SaddleryStitchingInspectedRow", () => {
    const { rerender } = render(<SaddleryStitchingInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<SaddleryStitchingInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("SaddleryTackRoomSweptRow", () => {
    const { rerender } = render(<SaddleryTackRoomSweptRow />);
    expect(screen.getByText("Not swept")).toBeTruthy();
    rerender(<SaddleryTackRoomSweptRow swept />);
    expect(screen.getByText("Swept")).toBeTruthy();
  });
  it("SaddleryLoanBookSignedRow", () => {
    const { rerender } = render(<SaddleryLoanBookSignedRow />);
    expect(screen.getByText("Not signed")).toBeTruthy();
    rerender(<SaddleryLoanBookSignedRow signed />);
    expect(screen.getByText("Signed")).toBeTruthy();
  });
  it("SaddleryFeedChartPinnedRow", () => {
    const { rerender } = render(<SaddleryFeedChartPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<SaddleryFeedChartPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
});
