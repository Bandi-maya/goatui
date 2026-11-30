import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { WashdropLintTrapClearedRow } from "../src/components/washdrop-lint-trap-cleared-row";
import { WashdropColoursSortedRow } from "../src/components/washdrop-colours-sorted-row";
import { WashdropColourfastTestedRow } from "../src/components/washdrop-colourfast-tested-row";
import { WashdropStainsPretreatedRow } from "../src/components/washdrop-stains-pretreated-row";
import { WashdropTemperatureSetRow } from "../src/components/washdrop-temperature-set-row";
import { WashdropDetergentDosedRow } from "../src/components/washdrop-detergent-dosed-row";
import { WashdropDelicatesSeparatedRow } from "../src/components/washdrop-delicates-separated-row";
import { WashdropDryerTimedRow } from "../src/components/washdrop-dryer-timed-row";
import { WashdropCycleStartedRow } from "../src/components/washdrop-cycle-started-row";
import { WashdropShirtsPressedRow } from "../src/components/washdrop-shirts-pressed-row";
import { WashdropBagZippedRow } from "../src/components/washdrop-bag-zipped-row";
import { WashdropReadyTextQueuedRow } from "../src/components/washdrop-ready-text-queued-row";

describe("wash drop-off desk", () => {
  it("WashdropLintTrapClearedRow", () => {
    const { rerender } = render(<WashdropLintTrapClearedRow />);
    expect(screen.getByText("Not cleared")).toBeTruthy();
    rerender(<WashdropLintTrapClearedRow cleared />);
    expect(screen.getByText("Cleared")).toBeTruthy();
  });
  it("WashdropColoursSortedRow", () => {
    const { rerender } = render(<WashdropColoursSortedRow />);
    expect(screen.getByText("Not sorted")).toBeTruthy();
    rerender(<WashdropColoursSortedRow sorted />);
    expect(screen.getByText("Sorted")).toBeTruthy();
  });
  it("WashdropColourfastTestedRow", () => {
    const { rerender } = render(<WashdropColourfastTestedRow />);
    expect(screen.getByText("Not tested")).toBeTruthy();
    rerender(<WashdropColourfastTestedRow tested />);
    expect(screen.getByText("Tested")).toBeTruthy();
  });
  it("WashdropStainsPretreatedRow", () => {
    const { rerender } = render(<WashdropStainsPretreatedRow />);
    expect(screen.getByText("Not pretreated")).toBeTruthy();
    rerender(<WashdropStainsPretreatedRow pretreated />);
    expect(screen.getByText("Pretreated")).toBeTruthy();
  });
  it("WashdropTemperatureSetRow", () => {
    const { rerender } = render(<WashdropTemperatureSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<WashdropTemperatureSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("WashdropDetergentDosedRow", () => {
    const { rerender } = render(<WashdropDetergentDosedRow />);
    expect(screen.getByText("Not dosed")).toBeTruthy();
    rerender(<WashdropDetergentDosedRow dosed />);
    expect(screen.getByText("Dosed")).toBeTruthy();
  });
  it("WashdropDelicatesSeparatedRow", () => {
    const { rerender } = render(<WashdropDelicatesSeparatedRow />);
    expect(screen.getByText("Not separated")).toBeTruthy();
    rerender(<WashdropDelicatesSeparatedRow separated />);
    expect(screen.getByText("Separated")).toBeTruthy();
  });
  it("WashdropDryerTimedRow", () => {
    const { rerender } = render(<WashdropDryerTimedRow />);
    expect(screen.getByText("Not timed")).toBeTruthy();
    rerender(<WashdropDryerTimedRow timed />);
    expect(screen.getByText("Timed")).toBeTruthy();
  });
  it("WashdropCycleStartedRow", () => {
    const { rerender } = render(<WashdropCycleStartedRow />);
    expect(screen.getByText("Not started")).toBeTruthy();
    rerender(<WashdropCycleStartedRow started />);
    expect(screen.getByText("Started")).toBeTruthy();
  });
  it("WashdropShirtsPressedRow", () => {
    const { rerender } = render(<WashdropShirtsPressedRow />);
    expect(screen.getByText("Not pressed")).toBeTruthy();
    rerender(<WashdropShirtsPressedRow pressed />);
    expect(screen.getByText("Pressed")).toBeTruthy();
  });
  it("WashdropBagZippedRow", () => {
    const { rerender } = render(<WashdropBagZippedRow />);
    expect(screen.getByText("Not zipped")).toBeTruthy();
    rerender(<WashdropBagZippedRow zipped />);
    expect(screen.getByText("Zipped")).toBeTruthy();
  });
  it("WashdropReadyTextQueuedRow", () => {
    const { rerender } = render(<WashdropReadyTextQueuedRow />);
    expect(screen.getByText("Not queued")).toBeTruthy();
    rerender(<WashdropReadyTextQueuedRow queued />);
    expect(screen.getByText("Queued")).toBeTruthy();
  });
});
