import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { DairyparlourMilkChurnsScaldedRow } from "../src/components/dairyparlour-milk-churns-scalded-row";
import { DairyparlourCreamSkimmedRow } from "../src/components/dairyparlour-cream-skimmed-row";
import { DairyparlourButterPatsMarkedRow } from "../src/components/dairyparlour-butter-pats-marked-row";
import { DairyparlourButtermilkJugsFilledRow } from "../src/components/dairyparlour-buttermilk-jugs-filled-row";
import { DairyparlourSeparatorDiscsWashedRow } from "../src/components/dairyparlour-separator-discs-washed-row";
import { DairyparlourCoolerTempLoggedRow } from "../src/components/dairyparlour-cooler-temp-logged-row";
import { DairyparlourPailsScrubbedRow } from "../src/components/dairyparlour-pails-scrubbed-row";
import { DairyparlourYoghurtPotsLabelledRow } from "../src/components/dairyparlour-yoghurt-pots-labelled-row";
import { DairyparlourSlateShelvesWipedRow } from "../src/components/dairyparlour-slate-shelves-wiped-row";
import { DairyparlourWetFloorSignPlacedRow } from "../src/components/dairyparlour-wet-floor-sign-placed-row";
import { DairyparlourHerdBookEnteredRow } from "../src/components/dairyparlour-herd-book-entered-row";
import { DairyparlourSampleVialsSealedRow } from "../src/components/dairyparlour-sample-vials-sealed-row";

describe("dairyparlour cream room", () => {
  it("DairyparlourMilkChurnsScaldedRow", () => {
    const { rerender } = render(<DairyparlourMilkChurnsScaldedRow />);
    expect(screen.getByText("Not scalded")).toBeTruthy();
    rerender(<DairyparlourMilkChurnsScaldedRow scalded />);
    expect(screen.getByText("Scalded")).toBeTruthy();
  });
  it("DairyparlourCreamSkimmedRow", () => {
    const { rerender } = render(<DairyparlourCreamSkimmedRow />);
    expect(screen.getByText("Not skimmed")).toBeTruthy();
    rerender(<DairyparlourCreamSkimmedRow skimmed />);
    expect(screen.getByText("Skimmed")).toBeTruthy();
  });
  it("DairyparlourButterPatsMarkedRow", () => {
    const { rerender } = render(<DairyparlourButterPatsMarkedRow />);
    expect(screen.getByText("Not marked")).toBeTruthy();
    rerender(<DairyparlourButterPatsMarkedRow marked />);
    expect(screen.getByText("Marked")).toBeTruthy();
  });
  it("DairyparlourButtermilkJugsFilledRow", () => {
    const { rerender } = render(<DairyparlourButtermilkJugsFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<DairyparlourButtermilkJugsFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("DairyparlourSeparatorDiscsWashedRow", () => {
    const { rerender } = render(<DairyparlourSeparatorDiscsWashedRow />);
    expect(screen.getByText("Not washed")).toBeTruthy();
    rerender(<DairyparlourSeparatorDiscsWashedRow washed />);
    expect(screen.getByText("Washed")).toBeTruthy();
  });
  it("DairyparlourCoolerTempLoggedRow", () => {
    const { rerender } = render(<DairyparlourCoolerTempLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<DairyparlourCoolerTempLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("DairyparlourPailsScrubbedRow", () => {
    const { rerender } = render(<DairyparlourPailsScrubbedRow />);
    expect(screen.getByText("Not scrubbed")).toBeTruthy();
    rerender(<DairyparlourPailsScrubbedRow scrubbed />);
    expect(screen.getByText("Scrubbed")).toBeTruthy();
  });
  it("DairyparlourYoghurtPotsLabelledRow", () => {
    const { rerender } = render(<DairyparlourYoghurtPotsLabelledRow />);
    expect(screen.getByText("Not labelled")).toBeTruthy();
    rerender(<DairyparlourYoghurtPotsLabelledRow labelled />);
    expect(screen.getByText("Labelled")).toBeTruthy();
  });
  it("DairyparlourSlateShelvesWipedRow", () => {
    const { rerender } = render(<DairyparlourSlateShelvesWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<DairyparlourSlateShelvesWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("DairyparlourWetFloorSignPlacedRow", () => {
    const { rerender } = render(<DairyparlourWetFloorSignPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<DairyparlourWetFloorSignPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
  it("DairyparlourHerdBookEnteredRow", () => {
    const { rerender } = render(<DairyparlourHerdBookEnteredRow />);
    expect(screen.getByText("Not entered")).toBeTruthy();
    rerender(<DairyparlourHerdBookEnteredRow entered />);
    expect(screen.getByText("Entered")).toBeTruthy();
  });
  it("DairyparlourSampleVialsSealedRow", () => {
    const { rerender } = render(<DairyparlourSampleVialsSealedRow />);
    expect(screen.getByText("Not sealed")).toBeTruthy();
    rerender(<DairyparlourSampleVialsSealedRow sealed />);
    expect(screen.getByText("Sealed")).toBeTruthy();
  });
});
