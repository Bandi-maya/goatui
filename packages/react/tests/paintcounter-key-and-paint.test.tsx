import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PaintcounterKeyBlankMatchedRow } from "../src/components/paintcounter-key-blank-matched-row";
import { PaintcounterKeyCutTestedRow } from "../src/components/paintcounter-key-cut-tested-row";
import { PaintcounterKeyRingAddedRow } from "../src/components/paintcounter-key-ring-added-row";
import { PaintcounterKeyCodeRecordedRow } from "../src/components/paintcounter-key-code-recorded-row";
import { PaintcounterSheenChosenRow } from "../src/components/paintcounter-sheen-chosen-row";
import { PaintcounterCoverageEstimatedRow } from "../src/components/paintcounter-coverage-estimated-row";
import { PaintcounterSamplePotGivenRow } from "../src/components/paintcounter-sample-pot-given-row";
import { PaintcounterPrimerAddedRow } from "../src/components/paintcounter-primer-added-row";
import { PaintcounterRollerSleevePickedRow } from "../src/components/paintcounter-roller-sleeve-picked-row";
import { PaintcounterMaskingTapeAddedRow } from "../src/components/paintcounter-masking-tape-added-row";
import { PaintcounterColourScanDoneRow } from "../src/components/paintcounter-colour-scan-done-row";
import { PaintcounterStirrerSuppliedRow } from "../src/components/paintcounter-stirrer-supplied-row";

describe("key and paint counter", () => {
  it("PaintcounterKeyBlankMatchedRow", () => {
    const { rerender } = render(<PaintcounterKeyBlankMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<PaintcounterKeyBlankMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("PaintcounterKeyCutTestedRow", () => {
    const { rerender } = render(<PaintcounterKeyCutTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<PaintcounterKeyCutTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("PaintcounterKeyRingAddedRow", () => {
    const { rerender } = render(<PaintcounterKeyRingAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<PaintcounterKeyRingAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("PaintcounterKeyCodeRecordedRow", () => {
    const { rerender } = render(<PaintcounterKeyCodeRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<PaintcounterKeyCodeRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("PaintcounterSheenChosenRow", () => {
    const { rerender } = render(<PaintcounterSheenChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<PaintcounterSheenChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("PaintcounterCoverageEstimatedRow", () => {
    const { rerender } = render(<PaintcounterCoverageEstimatedRow />);
    expect(screen.getByText("Not estimated")).toBeTruthy();
    rerender(<PaintcounterCoverageEstimatedRow estimated />);
    expect(screen.getByText("Estimated")).toBeTruthy();
  });
  it("PaintcounterSamplePotGivenRow", () => {
    const { rerender } = render(<PaintcounterSamplePotGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<PaintcounterSamplePotGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("PaintcounterPrimerAddedRow", () => {
    const { rerender } = render(<PaintcounterPrimerAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<PaintcounterPrimerAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("PaintcounterRollerSleevePickedRow", () => {
    const { rerender } = render(<PaintcounterRollerSleevePickedRow />);
    expect(screen.getByText("Not picked")).toBeTruthy();
    rerender(<PaintcounterRollerSleevePickedRow picked />);
    expect(screen.getByText("Picked")).toBeTruthy();
  });
  it("PaintcounterMaskingTapeAddedRow", () => {
    const { rerender } = render(<PaintcounterMaskingTapeAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<PaintcounterMaskingTapeAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("PaintcounterColourScanDoneRow", () => {
    const { rerender } = render(<PaintcounterColourScanDoneRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<PaintcounterColourScanDoneRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("PaintcounterStirrerSuppliedRow", () => {
    const { rerender } = render(<PaintcounterStirrerSuppliedRow />);
    expect(screen.getByText("Not supplied")).toBeTruthy();
    rerender(<PaintcounterStirrerSuppliedRow supplied />);
    expect(screen.getByText("Supplied")).toBeTruthy();
  });
});
