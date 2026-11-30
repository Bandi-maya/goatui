import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BeachhutNumberAssignedRow } from "../src/components/beachhut-number-assigned-row";
import { BeachhutSweptOutRow } from "../src/components/beachhut-swept-out-row";
import { BeachhutDeckchairsSetOutRow } from "../src/components/beachhut-deckchairs-set-out-row";
import { BeachhutWindbreakFittedRow } from "../src/components/beachhut-windbreak-fitted-row";
import { BeachhutPadlockCodeChosenRow } from "../src/components/beachhut-padlock-code-chosen-row";
import { BeachhutKettleTestedRow } from "../src/components/beachhut-kettle-tested-row";
import { BeachhutBinBagsRefreshedRow } from "../src/components/beachhut-bin-bags-refreshed-row";
import { BeachhutSunshadeRaisedRow } from "../src/components/beachhut-sunshade-raised-row";
import { BeachhutSandToysCrateStockedRow } from "../src/components/beachhut-sand-toys-crate-stocked-row";
import { BeachhutHireEndTimeMarkedRow } from "../src/components/beachhut-hire-end-time-marked-row";
import { BeachhutBoardwalkBrushedRow } from "../src/components/beachhut-boardwalk-brushed-row";
import { BeachhutLostPropBoxEmptiedRow } from "../src/components/beachhut-lost-prop-box-emptied-row";

describe("windscreen repair workshop desk", () => {
  it("BeachhutNumberAssignedRow", () => {
    const { rerender } = render(<BeachhutNumberAssignedRow />);
    expect(screen.getByText("Not assigned")).toBeTruthy();
    rerender(<BeachhutNumberAssignedRow assigned />);
    expect(screen.getByText("Assigned")).toBeTruthy();
  });
  it("BeachhutSweptOutRow", () => {
    const { rerender } = render(<BeachhutSweptOutRow />);
    expect(screen.getByText("Not swept")).toBeTruthy();
    rerender(<BeachhutSweptOutRow swept />);
    expect(screen.getByText("Swept")).toBeTruthy();
  });
  it("BeachhutDeckchairsSetOutRow", () => {
    const { rerender } = render(<BeachhutDeckchairsSetOutRow />);
    expect(screen.getByText("Not set out")).toBeTruthy();
    rerender(<BeachhutDeckchairsSetOutRow set />);
    expect(screen.getByText("Set out")).toBeTruthy();
  });
  it("BeachhutWindbreakFittedRow", () => {
    const { rerender } = render(<BeachhutWindbreakFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<BeachhutWindbreakFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("BeachhutPadlockCodeChosenRow", () => {
    const { rerender } = render(<BeachhutPadlockCodeChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<BeachhutPadlockCodeChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("BeachhutKettleTestedRow", () => {
    const { rerender } = render(<BeachhutKettleTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<BeachhutKettleTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("BeachhutBinBagsRefreshedRow", () => {
    const { rerender } = render(<BeachhutBinBagsRefreshedRow />);
    expect(screen.getByText("Not refreshed")).toBeTruthy();
    rerender(<BeachhutBinBagsRefreshedRow refreshed />);
    expect(screen.getByText("Refreshed")).toBeTruthy();
  });
  it("BeachhutSunshadeRaisedRow", () => {
    const { rerender } = render(<BeachhutSunshadeRaisedRow />);
    expect(screen.getByText("Not raised")).toBeTruthy();
    rerender(<BeachhutSunshadeRaisedRow raised />);
    expect(screen.getByText("Raised")).toBeTruthy();
  });
  it("BeachhutSandToysCrateStockedRow", () => {
    const { rerender } = render(<BeachhutSandToysCrateStockedRow />);
    expect(screen.getByText("Not stocked")).toBeTruthy();
    rerender(<BeachhutSandToysCrateStockedRow stocked />);
    expect(screen.getByText("Stocked")).toBeTruthy();
  });
  it("BeachhutHireEndTimeMarkedRow", () => {
    const { rerender } = render(<BeachhutHireEndTimeMarkedRow />);
    expect(screen.getByText("Not marked")).toBeTruthy();
    rerender(<BeachhutHireEndTimeMarkedRow marked />);
    expect(screen.getByText("Marked")).toBeTruthy();
  });
  it("BeachhutBoardwalkBrushedRow", () => {
    const { rerender } = render(<BeachhutBoardwalkBrushedRow />);
    expect(screen.getByText("Not brushed")).toBeTruthy();
    rerender(<BeachhutBoardwalkBrushedRow brushed />);
    expect(screen.getByText("Brushed")).toBeTruthy();
  });
  it("BeachhutLostPropBoxEmptiedRow", () => {
    const { rerender } = render(<BeachhutLostPropBoxEmptiedRow />);
    expect(screen.getByText("Not emptied")).toBeTruthy();
    rerender(<BeachhutLostPropBoxEmptiedRow emptied />);
    expect(screen.getByText("Emptied")).toBeTruthy();
  });
});
