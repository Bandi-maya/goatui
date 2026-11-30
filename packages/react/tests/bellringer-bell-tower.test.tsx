import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BellringerSalliesInspectedRow } from "../src/components/bellringer-sallies-inspected-row";
import { BellringerBellsSetUpRow } from "../src/components/bellringer-bells-set-up-row";
import { BellringerClappersOiledRow } from "../src/components/bellringer-clappers-oiled-row";
import { BellringerPulleyWheelsGreasedRow } from "../src/components/bellringer-pulley-wheels-greased-row";
import { BellringerPealBoardUpdatedRow } from "../src/components/bellringer-peal-board-updated-row";
import { BellringerMuffleLeathersFittedRow } from "../src/components/bellringer-muffle-leathers-fitted-row";
import { BellringerTowerStairsSweptRow } from "../src/components/bellringer-tower-stairs-swept-row";
import { BellringerRingingChamberOpenedRow } from "../src/components/bellringer-ringing-chamber-opened-row";
import { BellringerTrapdoorLatchedRow } from "../src/components/bellringer-trapdoor-latched-row";
import { BellringerBandRollCalledRow } from "../src/components/bellringer-band-roll-called-row";
import { BellringerPracticeNightLoggedRow } from "../src/components/bellringer-practice-night-logged-row";
import { BellringerEarDefendersLaidOutRow } from "../src/components/bellringer-ear-defenders-laid-out-row";

describe("bellringer bell tower", () => {
  it("BellringerSalliesInspectedRow", () => {
    const { rerender } = render(<BellringerSalliesInspectedRow />);
    expect(screen.getByText("Not inspected")).toBeTruthy();
    rerender(<BellringerSalliesInspectedRow inspected />);
    expect(screen.getByText("Inspected")).toBeTruthy();
  });
  it("BellringerBellsSetUpRow", () => {
    const { rerender } = render(<BellringerBellsSetUpRow />);
    expect(screen.getByText("Not set up")).toBeTruthy();
    rerender(<BellringerBellsSetUpRow up />);
    expect(screen.getByText("Set up")).toBeTruthy();
  });
  it("BellringerClappersOiledRow", () => {
    const { rerender } = render(<BellringerClappersOiledRow />);
    expect(screen.getByText("Not oiled")).toBeTruthy();
    rerender(<BellringerClappersOiledRow oiled />);
    expect(screen.getByText("Oiled")).toBeTruthy();
  });
  it("BellringerPulleyWheelsGreasedRow", () => {
    const { rerender } = render(<BellringerPulleyWheelsGreasedRow />);
    expect(screen.getByText("Not greased")).toBeTruthy();
    rerender(<BellringerPulleyWheelsGreasedRow greased />);
    expect(screen.getByText("Greased")).toBeTruthy();
  });
  it("BellringerPealBoardUpdatedRow", () => {
    const { rerender } = render(<BellringerPealBoardUpdatedRow />);
    expect(screen.getByText("Not updated")).toBeTruthy();
    rerender(<BellringerPealBoardUpdatedRow updated />);
    expect(screen.getByText("Updated")).toBeTruthy();
  });
  it("BellringerMuffleLeathersFittedRow", () => {
    const { rerender } = render(<BellringerMuffleLeathersFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<BellringerMuffleLeathersFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("BellringerTowerStairsSweptRow", () => {
    const { rerender } = render(<BellringerTowerStairsSweptRow />);
    expect(screen.getByText("Not swept")).toBeTruthy();
    rerender(<BellringerTowerStairsSweptRow swept />);
    expect(screen.getByText("Swept")).toBeTruthy();
  });
  it("BellringerRingingChamberOpenedRow", () => {
    const { rerender } = render(<BellringerRingingChamberOpenedRow />);
    expect(screen.getByText("Not opened")).toBeTruthy();
    rerender(<BellringerRingingChamberOpenedRow opened />);
    expect(screen.getByText("Opened")).toBeTruthy();
  });
  it("BellringerTrapdoorLatchedRow", () => {
    const { rerender } = render(<BellringerTrapdoorLatchedRow />);
    expect(screen.getByText("Not latched")).toBeTruthy();
    rerender(<BellringerTrapdoorLatchedRow latched />);
    expect(screen.getByText("Latched")).toBeTruthy();
  });
  it("BellringerBandRollCalledRow", () => {
    const { rerender } = render(<BellringerBandRollCalledRow />);
    expect(screen.getByText("Not called")).toBeTruthy();
    rerender(<BellringerBandRollCalledRow called />);
    expect(screen.getByText("Called")).toBeTruthy();
  });
  it("BellringerPracticeNightLoggedRow", () => {
    const { rerender } = render(<BellringerPracticeNightLoggedRow />);
    expect(screen.getByText("Not logged")).toBeTruthy();
    rerender(<BellringerPracticeNightLoggedRow logged />);
    expect(screen.getByText("Logged")).toBeTruthy();
  });
  it("BellringerEarDefendersLaidOutRow", () => {
    const { rerender } = render(<BellringerEarDefendersLaidOutRow />);
    expect(screen.getByText("Not laid out")).toBeTruthy();
    rerender(<BellringerEarDefendersLaidOutRow laid />);
    expect(screen.getByText("Laid out")).toBeTruthy();
  });
});
