import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FelteryFleeceSortedRow } from "../src/components/feltery-fleece-sorted-row";
import { FelteryWoolCardedRow } from "../src/components/feltery-wool-carded-row";
import { FelteryBattsLayeredRow } from "../src/components/feltery-batts-layered-row";
import { FelteryResistPlacedRow } from "../src/components/feltery-resist-placed-row";
import { FelterySoapSolutionMixedRow } from "../src/components/feltery-soap-solution-mixed-row";
import { FelteryFibresWettedRow } from "../src/components/feltery-fibres-wetted-row";
import { FelterySurfaceRubbedRow } from "../src/components/feltery-surface-rubbed-row";
import { FelteryBundleRolledRow } from "../src/components/feltery-bundle-rolled-row";
import { FelteryEdgesFulledRow } from "../src/components/feltery-edges-fulled-row";
import { FelteryShrinkageRecordedRow } from "../src/components/feltery-shrinkage-recorded-row";
import { FelteryFeltRinsedRow } from "../src/components/feltery-felt-rinsed-row";
import { FelterySheetDriedRow } from "../src/components/feltery-sheet-dried-row";

describe("feltery felt workshop", () => {
  it("FelteryFleeceSortedRow", () => {
    const { rerender } = render(<FelteryFleeceSortedRow />);
    expect(screen.getByText("Not sorted")).toBeTruthy();
    rerender(<FelteryFleeceSortedRow sorted />);
    expect(screen.getByText("Sorted")).toBeTruthy();
  });
  it("FelteryWoolCardedRow", () => {
    const { rerender } = render(<FelteryWoolCardedRow />);
    expect(screen.getByText("Not carded")).toBeTruthy();
    rerender(<FelteryWoolCardedRow carded />);
    expect(screen.getByText("Carded")).toBeTruthy();
  });
  it("FelteryBattsLayeredRow", () => {
    const { rerender } = render(<FelteryBattsLayeredRow />);
    expect(screen.getByText("Not layered")).toBeTruthy();
    rerender(<FelteryBattsLayeredRow layered />);
    expect(screen.getByText("Layered")).toBeTruthy();
  });
  it("FelteryResistPlacedRow", () => {
    const { rerender } = render(<FelteryResistPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<FelteryResistPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("FelterySoapSolutionMixedRow", () => {
    const { rerender } = render(<FelterySoapSolutionMixedRow />);
    expect(screen.getByText("Not mixed")).toBeTruthy();
    rerender(<FelterySoapSolutionMixedRow mixed />);
    expect(screen.getByText("Mixed")).toBeTruthy();
  });
  it("FelteryFibresWettedRow", () => {
    const { rerender } = render(<FelteryFibresWettedRow />);
    expect(screen.getByText("Not wetted")).toBeTruthy();
    rerender(<FelteryFibresWettedRow wetted />);
    expect(screen.getByText("Wetted")).toBeTruthy();
  });
  it("FelterySurfaceRubbedRow", () => {
    const { rerender } = render(<FelterySurfaceRubbedRow />);
    expect(screen.getByText("Not rubbed")).toBeTruthy();
    rerender(<FelterySurfaceRubbedRow rubbed />);
    expect(screen.getByText("Rubbed")).toBeTruthy();
  });
  it("FelteryBundleRolledRow", () => {
    const { rerender } = render(<FelteryBundleRolledRow />);
    expect(screen.getByText("Not rolled")).toBeTruthy();
    rerender(<FelteryBundleRolledRow rolled />);
    expect(screen.getByText("Rolled")).toBeTruthy();
  });
  it("FelteryEdgesFulledRow", () => {
    const { rerender } = render(<FelteryEdgesFulledRow />);
    expect(screen.getByText("Not fulled")).toBeTruthy();
    rerender(<FelteryEdgesFulledRow fulled />);
    expect(screen.getByText("Fulled")).toBeTruthy();
  });
  it("FelteryShrinkageRecordedRow", () => {
    const { rerender } = render(<FelteryShrinkageRecordedRow />);
    expect(screen.getByText("Not recorded")).toBeTruthy();
    rerender(<FelteryShrinkageRecordedRow recorded />);
    expect(screen.getByText("Recorded")).toBeTruthy();
  });
  it("FelteryFeltRinsedRow", () => {
    const { rerender } = render(<FelteryFeltRinsedRow />);
    expect(screen.getByText("Not rinsed")).toBeTruthy();
    rerender(<FelteryFeltRinsedRow rinsed />);
    expect(screen.getByText("Rinsed")).toBeTruthy();
  });
  it("FelterySheetDriedRow", () => {
    const { rerender } = render(<FelterySheetDriedRow />);
    expect(screen.getByText("Not dried")).toBeTruthy();
    rerender(<FelterySheetDriedRow dried />);
    expect(screen.getByText("Dried")).toBeTruthy();
  });
});
