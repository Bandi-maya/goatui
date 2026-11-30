import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SeedlingPottedOnRow } from "../src/components/seedling-potted-on-row";
import { SeedlingWateredRow } from "../src/components/seedling-watered-row";
import { SeedlingHardenedOffRow } from "../src/components/seedling-hardened-off-row";
import { SeedlingVentOpenRow } from "../src/components/seedling-vent-open-row";
import { SeedlingHeatMatOnRow } from "../src/components/seedling-heat-mat-on-row";
import { SeedlingSoilMixedRow } from "../src/components/seedling-soil-mixed-row";
import { SeedlingLabelledRow } from "../src/components/seedling-labelled-row";
import { SeedlingPestCheckRow } from "../src/components/seedling-pest-check-row";
import { SeedlingGraftedRow } from "../src/components/seedling-grafted-row";
import { SeedlingPrunedRow } from "../src/components/seedling-pruned-row";
import { SeedlingTrayStockedRow } from "../src/components/seedling-tray-stocked-row";
import { SeedlingShadeClothRow } from "../src/components/seedling-shade-cloth-row";

describe("vet clinic visit", () => {
  it("SeedlingPottedOnRow", () => {
    const { rerender } = render(<SeedlingPottedOnRow />);
    expect(screen.getByText("Not potted on")).toBeTruthy();
    rerender(<SeedlingPottedOnRow potted />);
    expect(screen.getByText("Potted on")).toBeTruthy();
  });
  it("SeedlingWateredRow", () => {
    const { rerender } = render(<SeedlingWateredRow />);
    expect(screen.getByText("Not watered")).toBeTruthy();
    rerender(<SeedlingWateredRow watered />);
    expect(screen.getByText("Watered")).toBeTruthy();
  });
  it("SeedlingHardenedOffRow", () => {
    const { rerender } = render(<SeedlingHardenedOffRow />);
    expect(screen.getByText("Not hardened off")).toBeTruthy();
    rerender(<SeedlingHardenedOffRow hardened />);
    expect(screen.getByText("Hardened off")).toBeTruthy();
  });
  it("SeedlingVentOpenRow", () => {
    const { rerender } = render(<SeedlingVentOpenRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<SeedlingVentOpenRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("SeedlingHeatMatOnRow", () => {
    const { rerender } = render(<SeedlingHeatMatOnRow />);
    expect(screen.getByText("Off")).toBeTruthy();
    rerender(<SeedlingHeatMatOnRow on />);
    expect(screen.getByText("On")).toBeTruthy();
  });
  it("SeedlingSoilMixedRow", () => {
    const { rerender } = render(<SeedlingSoilMixedRow />);
    expect(screen.getByText("Not mixed")).toBeTruthy();
    rerender(<SeedlingSoilMixedRow mixed />);
    expect(screen.getByText("Mixed")).toBeTruthy();
  });
  it("SeedlingLabelledRow", () => {
    const { rerender } = render(<SeedlingLabelledRow />);
    expect(screen.getByText("Not labelled")).toBeTruthy();
    rerender(<SeedlingLabelledRow labelled />);
    expect(screen.getByText("Labelled")).toBeTruthy();
  });
  it("SeedlingPestCheckRow", () => {
    const { rerender } = render(<SeedlingPestCheckRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<SeedlingPestCheckRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("SeedlingGraftedRow", () => {
    const { rerender } = render(<SeedlingGraftedRow />);
    expect(screen.getByText("Not grafted")).toBeTruthy();
    rerender(<SeedlingGraftedRow grafted />);
    expect(screen.getByText("Grafted")).toBeTruthy();
  });
  it("SeedlingPrunedRow", () => {
    const { rerender } = render(<SeedlingPrunedRow />);
    expect(screen.getByText("Not pruned")).toBeTruthy();
    rerender(<SeedlingPrunedRow pruned />);
    expect(screen.getByText("Pruned")).toBeTruthy();
  });
  it("SeedlingTrayStockedRow", () => {
    const { rerender } = render(<SeedlingTrayStockedRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<SeedlingTrayStockedRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("SeedlingShadeClothRow", () => {
    const { rerender } = render(<SeedlingShadeClothRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<SeedlingShadeClothRow drawn />);
    expect(screen.getByText("Drawn")).toBeTruthy();
  });
});
