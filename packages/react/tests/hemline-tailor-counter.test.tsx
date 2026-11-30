import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HemlineTrouserLegShortenedRow } from "../src/components/hemline-trouser-leg-shortened-row";
import { HemlineSleeveLengthPinnedRow } from "../src/components/hemline-sleeve-length-pinned-row";
import { HemlineWaistTakenInRow } from "../src/components/hemline-waist-taken-in-row";
import { HemlineJacketDartsSewnRow } from "../src/components/hemline-jacket-darts-sewn-row";
import { HemlineCuffTurnedUpRow } from "../src/components/hemline-cuff-turned-up-row";
import { HemlineThreadColourMatchedRow } from "../src/components/hemline-thread-colour-matched-row";
import { HemlineChalkMarksMadeRow } from "../src/components/hemline-chalk-marks-made-row";
import { HemlineSecondFittingBookedRow } from "../src/components/hemline-second-fitting-booked-row";
import { HemlineAlterationQuoteGivenRow } from "../src/components/hemline-alteration-quote-given-row";
import { HemlineRushServiceAddedRow } from "../src/components/hemline-rush-service-added-row";
import { HemlinePinsRemovedRow } from "../src/components/hemline-pins-removed-row";
import { HemlineClaimStubGivenRow } from "../src/components/hemline-claim-stub-given-row";

describe("tailor counter", () => {
  it("HemlineTrouserLegShortenedRow", () => {
    const { rerender } = render(<HemlineTrouserLegShortenedRow />);
    expect(screen.getByText("Not shortened")).toBeTruthy();
    rerender(<HemlineTrouserLegShortenedRow shortened />);
    expect(screen.getByText("Shortened")).toBeTruthy();
  });
  it("HemlineSleeveLengthPinnedRow", () => {
    const { rerender } = render(<HemlineSleeveLengthPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<HemlineSleeveLengthPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
  it("HemlineWaistTakenInRow", () => {
    const { rerender } = render(<HemlineWaistTakenInRow />);
    expect(screen.getByText("Not taken in")).toBeTruthy();
    rerender(<HemlineWaistTakenInRow takenIn />);
    expect(screen.getByText("Taken in")).toBeTruthy();
  });
  it("HemlineJacketDartsSewnRow", () => {
    const { rerender } = render(<HemlineJacketDartsSewnRow />);
    expect(screen.getByText("Not sewn")).toBeTruthy();
    rerender(<HemlineJacketDartsSewnRow sewn />);
    expect(screen.getByText("Sewn")).toBeTruthy();
  });
  it("HemlineCuffTurnedUpRow", () => {
    const { rerender } = render(<HemlineCuffTurnedUpRow />);
    expect(screen.getByText("Not turned up")).toBeTruthy();
    rerender(<HemlineCuffTurnedUpRow turned />);
    expect(screen.getByText("Turned up")).toBeTruthy();
  });
  it("HemlineThreadColourMatchedRow", () => {
    const { rerender } = render(<HemlineThreadColourMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<HemlineThreadColourMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("HemlineChalkMarksMadeRow", () => {
    const { rerender } = render(<HemlineChalkMarksMadeRow />);
    expect(screen.getByText("Not made")).toBeTruthy();
    rerender(<HemlineChalkMarksMadeRow made />);
    expect(screen.getByText("Made")).toBeTruthy();
  });
  it("HemlineSecondFittingBookedRow", () => {
    const { rerender } = render(<HemlineSecondFittingBookedRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<HemlineSecondFittingBookedRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("HemlineAlterationQuoteGivenRow", () => {
    const { rerender } = render(<HemlineAlterationQuoteGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<HemlineAlterationQuoteGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
  it("HemlineRushServiceAddedRow", () => {
    const { rerender } = render(<HemlineRushServiceAddedRow />);
    expect(screen.getByText("Not added")).toBeTruthy();
    rerender(<HemlineRushServiceAddedRow added />);
    expect(screen.getByText("Added")).toBeTruthy();
  });
  it("HemlinePinsRemovedRow", () => {
    const { rerender } = render(<HemlinePinsRemovedRow />);
    expect(screen.getByText("Not removed")).toBeTruthy();
    rerender(<HemlinePinsRemovedRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
  it("HemlineClaimStubGivenRow", () => {
    const { rerender } = render(<HemlineClaimStubGivenRow />);
    expect(screen.getByText("Not given")).toBeTruthy();
    rerender(<HemlineClaimStubGivenRow given />);
    expect(screen.getByText("Given")).toBeTruthy();
  });
});
