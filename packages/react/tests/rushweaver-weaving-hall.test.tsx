import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RushweaverRushLengthsMeasuredRow } from "../src/components/rushweaver-rush-lengths-measured-row";
import { RushweaverBundlesSortedRow } from "../src/components/rushweaver-bundles-sorted-row";
import { RushweaverLoomStrungRow } from "../src/components/rushweaver-loom-strung-row";
import { RushweaverWarpCordTensionedRow } from "../src/components/rushweaver-warp-cord-tensioned-row";
import { RushweaverWeftLaidRow } from "../src/components/rushweaver-weft-laid-row";
import { RushweaverEdgesTurnedInRow } from "../src/components/rushweaver-edges-turned-in-row";
import { RushweaverCordTwistMadeRow } from "../src/components/rushweaver-cord-twist-made-row";
import { RushweaverBorderPlaitedRow } from "../src/components/rushweaver-border-plaited-row";
import { RushweaverMatTrimmedRow } from "../src/components/rushweaver-mat-trimmed-row";
import { RushweaverPatternCardProppedRow } from "../src/components/rushweaver-pattern-card-propped-row";
import { RushweaverMatPressedFlatRow } from "../src/components/rushweaver-mat-pressed-flat-row";
import { RushweaverCoastersStackedRow } from "../src/components/rushweaver-coasters-stacked-row";

describe("windscreen repair workshop desk", () => {
  it("RushweaverRushLengthsMeasuredRow", () => {
    const { rerender } = render(<RushweaverRushLengthsMeasuredRow />);
    expect(screen.getByText("Not measured")).toBeTruthy();
    rerender(<RushweaverRushLengthsMeasuredRow measured />);
    expect(screen.getByText("Measured")).toBeTruthy();
  });
  it("RushweaverBundlesSortedRow", () => {
    const { rerender } = render(<RushweaverBundlesSortedRow />);
    expect(screen.getByText("Not sorted")).toBeTruthy();
    rerender(<RushweaverBundlesSortedRow sorted />);
    expect(screen.getByText("Sorted")).toBeTruthy();
  });
  it("RushweaverLoomStrungRow", () => {
    const { rerender } = render(<RushweaverLoomStrungRow />);
    expect(screen.getByText("Not strung")).toBeTruthy();
    rerender(<RushweaverLoomStrungRow strung />);
    expect(screen.getByText("Strung")).toBeTruthy();
  });
  it("RushweaverWarpCordTensionedRow", () => {
    const { rerender } = render(<RushweaverWarpCordTensionedRow />);
    expect(screen.getByText("Not tensioned")).toBeTruthy();
    rerender(<RushweaverWarpCordTensionedRow tensioned />);
    expect(screen.getByText("Tensioned")).toBeTruthy();
  });
  it("RushweaverWeftLaidRow", () => {
    const { rerender } = render(<RushweaverWeftLaidRow />);
    expect(screen.getByText("Not laid")).toBeTruthy();
    rerender(<RushweaverWeftLaidRow laid />);
    expect(screen.getByText("Laid")).toBeTruthy();
  });
  it("RushweaverEdgesTurnedInRow", () => {
    const { rerender } = render(<RushweaverEdgesTurnedInRow />);
    expect(screen.getByText("Not turned in")).toBeTruthy();
    rerender(<RushweaverEdgesTurnedInRow turned />);
    expect(screen.getByText("Turned in")).toBeTruthy();
  });
  it("RushweaverCordTwistMadeRow", () => {
    const { rerender } = render(<RushweaverCordTwistMadeRow />);
    expect(screen.getByText("Not made")).toBeTruthy();
    rerender(<RushweaverCordTwistMadeRow made />);
    expect(screen.getByText("Made")).toBeTruthy();
  });
  it("RushweaverBorderPlaitedRow", () => {
    const { rerender } = render(<RushweaverBorderPlaitedRow />);
    expect(screen.getByText("Not plaited")).toBeTruthy();
    rerender(<RushweaverBorderPlaitedRow plaited />);
    expect(screen.getByText("Plaited")).toBeTruthy();
  });
  it("RushweaverMatTrimmedRow", () => {
    const { rerender } = render(<RushweaverMatTrimmedRow />);
    expect(screen.getByText("Not trimmed")).toBeTruthy();
    rerender(<RushweaverMatTrimmedRow trimmed />);
    expect(screen.getByText("Trimmed")).toBeTruthy();
  });
  it("RushweaverPatternCardProppedRow", () => {
    const { rerender } = render(<RushweaverPatternCardProppedRow />);
    expect(screen.getByText("Not propped")).toBeTruthy();
    rerender(<RushweaverPatternCardProppedRow propped />);
    expect(screen.getByText("Propped")).toBeTruthy();
  });
  it("RushweaverMatPressedFlatRow", () => {
    const { rerender } = render(<RushweaverMatPressedFlatRow />);
    expect(screen.getByText("Not pressed flat")).toBeTruthy();
    rerender(<RushweaverMatPressedFlatRow pressed />);
    expect(screen.getByText("Pressed flat")).toBeTruthy();
  });
  it("RushweaverCoastersStackedRow", () => {
    const { rerender } = render(<RushweaverCoastersStackedRow />);
    expect(screen.getByText("Not stacked")).toBeTruthy();
    rerender(<RushweaverCoastersStackedRow stacked />);
    expect(screen.getByText("Stacked")).toBeTruthy();
  });
});
