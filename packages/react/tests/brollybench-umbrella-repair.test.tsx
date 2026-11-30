import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrollybenchCanopyCheckedRow } from "../src/components/brollybench-canopy-checked-row";
import { BrollybenchRibStraightenedRow } from "../src/components/brollybench-rib-straightened-row";
import { BrollybenchSpokeReplacedRow } from "../src/components/brollybench-spoke-replaced-row";
import { BrollybenchHandleGluedRow } from "../src/components/brollybench-handle-glued-row";
import { BrollybenchRunnerFreedRow } from "../src/components/brollybench-runner-freed-row";
import { BrollybenchTipFittedRow } from "../src/components/brollybench-tip-fitted-row";
import { BrollybenchStitchingRedoneRow } from "../src/components/brollybench-stitching-redone-row";
import { BrollybenchCatchSpringFixedRow } from "../src/components/brollybench-catch-spring-fixed-row";
import { BrollybenchTestOpenedRow } from "../src/components/brollybench-test-opened-row";
import { BrollybenchSleeveSuppliedRow } from "../src/components/brollybench-sleeve-supplied-row";
import { BrollybenchQuoteGivenRow } from "../src/components/brollybench-quote-given-row";
import { BrollybenchCollectionDaySetRow } from "../src/components/brollybench-collection-day-set-row";

describe("umbrella repair stall", () => {
  it("BrollybenchCanopyCheckedRow", () => {
    const { rerender } = render(<BrollybenchCanopyCheckedRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<BrollybenchCanopyCheckedRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("BrollybenchRibStraightenedRow", () => {
    const { rerender } = render(<BrollybenchRibStraightenedRow />);
    expect(screen.getByText("Not straightened")).toBeTruthy();
    rerender(<BrollybenchRibStraightenedRow straightened />);
    expect(screen.getByText("Straightened")).toBeTruthy();
  });
  it("BrollybenchSpokeReplacedRow", () => {
    const { rerender } = render(<BrollybenchSpokeReplacedRow />);
    expect(screen.getByText("Not replaced")).toBeTruthy();
    rerender(<BrollybenchSpokeReplacedRow replaced />);
    expect(screen.getByText("Replaced")).toBeTruthy();
  });
  it("BrollybenchHandleGluedRow", () => {
    const { rerender } = render(<BrollybenchHandleGluedRow />);
    expect(screen.getByText("Not glued")).toBeTruthy();
    rerender(<BrollybenchHandleGluedRow glued />);
    expect(screen.getByText("Glued")).toBeTruthy();
  });
  it("BrollybenchRunnerFreedRow", () => {
    const { rerender } = render(<BrollybenchRunnerFreedRow />);
    expect(screen.getByText("Not freed")).toBeTruthy();
    rerender(<BrollybenchRunnerFreedRow freed />);
    expect(screen.getByText("Freed")).toBeTruthy();
  });
  it("BrollybenchTipFittedRow", () => {
    const { rerender } = render(<BrollybenchTipFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<BrollybenchTipFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("BrollybenchStitchingRedoneRow", () => {
    const { rerender } = render(<BrollybenchStitchingRedoneRow />);
    expect(screen.getByText("Not redone")).toBeTruthy();
    rerender(<BrollybenchStitchingRedoneRow redone />);
    expect(screen.getByText("Redone")).toBeTruthy();
  });
  it("BrollybenchCatchSpringFixedRow", () => {
    const { rerender } = render(<BrollybenchCatchSpringFixedRow />);
    expect(screen.getByText("Not fixed")).toBeTruthy();
    rerender(<BrollybenchCatchSpringFixedRow fixed />);
    expect(screen.getByText("Fixed")).toBeTruthy();
  });
  it("BrollybenchTestOpenedRow", () => {
    const { rerender } = render(<BrollybenchTestOpenedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<BrollybenchTestOpenedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("BrollybenchSleeveSuppliedRow", () => {
    const { rerender } = render(<BrollybenchSleeveSuppliedRow />);
    expect(screen.getByText("Not supplied")).toBeTruthy();
    rerender(<BrollybenchSleeveSuppliedRow supplied />);
    expect(screen.getByText("Supplied")).toBeTruthy();
  });
  it("BrollybenchQuoteGivenRow", () => {
    const { rerender } = render(<BrollybenchQuoteGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<BrollybenchQuoteGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("BrollybenchCollectionDaySetRow", () => {
    const { rerender } = render(<BrollybenchCollectionDaySetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<BrollybenchCollectionDaySetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
});
