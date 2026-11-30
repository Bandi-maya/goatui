import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ScoopFlavourTubRow } from "../src/components/scoop-flavour-tub-row";
import { ScoopConeStockedRow } from "../src/components/scoop-cone-stocked-row";
import { ScoopToppingBarRow } from "../src/components/scoop-topping-bar-row";
import { ScoopSauceWarmedRow } from "../src/components/scoop-sauce-warmed-row";
import { ScoopSprinklesRefilledRow } from "../src/components/scoop-sprinkles-refilled-row";
import { ScoopFreezerLidRow } from "../src/components/scoop-freezer-lid-row";
import { ScoopWafersFreshRow } from "../src/components/scoop-wafers-fresh-row";
import { ScoopMilkshakeMachineRow } from "../src/components/scoop-milkshake-machine-row";
import { ScoopVeganOptionRow } from "../src/components/scoop-vegan-option-row";
import { ScoopSampleSpoonRow } from "../src/components/scoop-sample-spoon-row";
import { ScoopSundaeAssembledRow } from "../src/components/scoop-sundae-assembled-row";
import { ScoopFlavourBoardRow } from "../src/components/scoop-flavour-board-row";

describe("vet clinic visit", () => {
  it("ScoopFlavourTubRow", () => {
    const { rerender } = render(<ScoopFlavourTubRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<ScoopFlavourTubRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("ScoopConeStockedRow", () => {
    const { rerender } = render(<ScoopConeStockedRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<ScoopConeStockedRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("ScoopToppingBarRow", () => {
    const { rerender } = render(<ScoopToppingBarRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<ScoopToppingBarRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("ScoopSauceWarmedRow", () => {
    const { rerender } = render(<ScoopSauceWarmedRow />);
    expect(screen.getByText("Cold")).toBeTruthy();
    rerender(<ScoopSauceWarmedRow warm />);
    expect(screen.getByText("Warm")).toBeTruthy();
  });
  it("ScoopSprinklesRefilledRow", () => {
    const { rerender } = render(<ScoopSprinklesRefilledRow />);
    expect(screen.getByText("Not refilled")).toBeTruthy();
    rerender(<ScoopSprinklesRefilledRow refilled />);
    expect(screen.getByText("Refilled")).toBeTruthy();
  });
  it("ScoopFreezerLidRow", () => {
    const { rerender } = render(<ScoopFreezerLidRow />);
    expect(screen.getByText("Open")).toBeTruthy();
    rerender(<ScoopFreezerLidRow closed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("ScoopWafersFreshRow", () => {
    const { rerender } = render(<ScoopWafersFreshRow />);
    expect(screen.getByText("Stale")).toBeTruthy();
    rerender(<ScoopWafersFreshRow fresh />);
    expect(screen.getByText("Fresh")).toBeTruthy();
  });
  it("ScoopMilkshakeMachineRow", () => {
    const { rerender } = render(<ScoopMilkshakeMachineRow />);
    expect(screen.getByText("Not clean")).toBeTruthy();
    rerender(<ScoopMilkshakeMachineRow clean />);
    expect(screen.getByText("Clean")).toBeTruthy();
  });
  it("ScoopVeganOptionRow", () => {
    const { rerender } = render(<ScoopVeganOptionRow />);
    expect(screen.getByText("Sold out")).toBeTruthy();
    rerender(<ScoopVeganOptionRow available />);
    expect(screen.getByText("Available")).toBeTruthy();
  });
  it("ScoopSampleSpoonRow", () => {
    const { rerender } = render(<ScoopSampleSpoonRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<ScoopSampleSpoonRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("ScoopSundaeAssembledRow", () => {
    const { rerender } = render(<ScoopSundaeAssembledRow />);
    expect(screen.getByText("Not assembled")).toBeTruthy();
    rerender(<ScoopSundaeAssembledRow assembled />);
    expect(screen.getByText("Assembled")).toBeTruthy();
  });
  it("ScoopFlavourBoardRow", () => {
    const { rerender } = render(<ScoopFlavourBoardRow />);
    expect(screen.getByText("Out of date")).toBeTruthy();
    rerender(<ScoopFlavourBoardRow updated />);
    expect(screen.getByText("Updated")).toBeTruthy();
  });
});
