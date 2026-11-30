import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WindmillerSailClothsSpreadRow } from "../src/components/windmiller-sail-cloths-spread-row";
import { WindmillerCapTurnedRow } from "../src/components/windmiller-cap-turned-row";
import { WindmillerBrakeLeverHeldRow } from "../src/components/windmiller-brake-lever-held-row";
import { WindmillerGrainHopperFilledRow } from "../src/components/windmiller-grain-hopper-filled-row";
import { WindmillerStonesDressedRow } from "../src/components/windmiller-stones-dressed-row";
import { WindmillerStoneGapSetRow } from "../src/components/windmiller-stone-gap-set-row";
import { WindmillerMealSampledRow } from "../src/components/windmiller-meal-sampled-row";
import { WindmillerSacksTiedRow } from "../src/components/windmiller-sacks-tied-row";
import { WindmillerBranSiftedRow } from "../src/components/windmiller-bran-sifted-row";
import { WindmillerSailStopLockedRow } from "../src/components/windmiller-sail-stop-locked-row";
import { WindmillerMillBookEnteredRow } from "../src/components/windmiller-mill-book-entered-row";
import { WindmillerVisitorGateClosedRow } from "../src/components/windmiller-visitor-gate-closed-row";

describe("windmiller grain mill", () => {
  it("WindmillerSailClothsSpreadRow", () => {
    const { rerender } = render(<WindmillerSailClothsSpreadRow />);
    expect(screen.getByText("Not spread")).toBeTruthy();
    rerender(<WindmillerSailClothsSpreadRow spread />);
    expect(screen.getByText("Spread")).toBeTruthy();
  });
  it("WindmillerCapTurnedRow", () => {
    const { rerender } = render(<WindmillerCapTurnedRow />);
    expect(screen.getByText("Not turned")).toBeTruthy();
    rerender(<WindmillerCapTurnedRow turned />);
    expect(screen.getByText("Turned")).toBeTruthy();
  });
  it("WindmillerBrakeLeverHeldRow", () => {
    const { rerender } = render(<WindmillerBrakeLeverHeldRow />);
    expect(screen.getByText("Not held")).toBeTruthy();
    rerender(<WindmillerBrakeLeverHeldRow held />);
    expect(screen.getByText("Held")).toBeTruthy();
  });
  it("WindmillerGrainHopperFilledRow", () => {
    const { rerender } = render(<WindmillerGrainHopperFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<WindmillerGrainHopperFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("WindmillerStonesDressedRow", () => {
    const { rerender } = render(<WindmillerStonesDressedRow />);
    expect(screen.getByText("Not dressed")).toBeTruthy();
    rerender(<WindmillerStonesDressedRow dressed />);
    expect(screen.getByText("Dressed")).toBeTruthy();
  });
  it("WindmillerStoneGapSetRow", () => {
    const { rerender } = render(<WindmillerStoneGapSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<WindmillerStoneGapSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("WindmillerMealSampledRow", () => {
    const { rerender } = render(<WindmillerMealSampledRow />);
    expect(screen.getByText("Not sampled")).toBeTruthy();
    rerender(<WindmillerMealSampledRow sampled />);
    expect(screen.getByText("Sampled")).toBeTruthy();
  });
  it("WindmillerSacksTiedRow", () => {
    const { rerender } = render(<WindmillerSacksTiedRow />);
    expect(screen.getByText("Not tied")).toBeTruthy();
    rerender(<WindmillerSacksTiedRow tied />);
    expect(screen.getByText("Tied")).toBeTruthy();
  });
  it("WindmillerBranSiftedRow", () => {
    const { rerender } = render(<WindmillerBranSiftedRow />);
    expect(screen.getByText("Not sifted")).toBeTruthy();
    rerender(<WindmillerBranSiftedRow sifted />);
    expect(screen.getByText("Sifted")).toBeTruthy();
  });
  it("WindmillerSailStopLockedRow", () => {
    const { rerender } = render(<WindmillerSailStopLockedRow />);
    expect(screen.getByText("Not locked")).toBeTruthy();
    rerender(<WindmillerSailStopLockedRow locked />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("WindmillerMillBookEnteredRow", () => {
    const { rerender } = render(<WindmillerMillBookEnteredRow />);
    expect(screen.getByText("Not entered")).toBeTruthy();
    rerender(<WindmillerMillBookEnteredRow entered />);
    expect(screen.getByText("Entered")).toBeTruthy();
  });
  it("WindmillerVisitorGateClosedRow", () => {
    const { rerender } = render(<WindmillerVisitorGateClosedRow />);
    expect(screen.getByText("Not closed")).toBeTruthy();
    rerender(<WindmillerVisitorGateClosedRow closed />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
});
