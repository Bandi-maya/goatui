import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BoltScrewsCountedRow } from "../src/components/bolt-screws-counted-row";
import { BoltTimberCutRow } from "../src/components/bolt-timber-cut-row";
import { BoltPaintMixedRow } from "../src/components/bolt-paint-mixed-row";
import { BoltDrillBitMatchedRow } from "../src/components/bolt-drill-bit-matched-row";
import { BoltWallPlugsRow } from "../src/components/bolt-wall-plugs-row";
import { BoltCableLengthRow } from "../src/components/bolt-cable-length-row";
import { BoltToolHireRow } from "../src/components/bolt-tool-hire-row";
import { BoltTradeAccountRow } from "../src/components/bolt-trade-account-row";
import { BoltAisleSignRow } from "../src/components/bolt-aisle-sign-row";
import { BoltShelfRestockedRow } from "../src/components/bolt-shelf-restocked-row";
import { BoltThreadSizeRow } from "../src/components/bolt-thread-size-row";
import { BoltSafetyGlassesRow } from "../src/components/bolt-safety-glasses-row";

describe("vet clinic visit", () => {
  it("BoltScrewsCountedRow", () => {
    const { rerender } = render(<BoltScrewsCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<BoltScrewsCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("BoltTimberCutRow", () => {
    const { rerender } = render(<BoltTimberCutRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<BoltTimberCutRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("BoltPaintMixedRow", () => {
    const { rerender } = render(<BoltPaintMixedRow />);
    expect(screen.getByText("Not mixed")).toBeTruthy();
    rerender(<BoltPaintMixedRow mixed />);
    expect(screen.getByText("Mixed")).toBeTruthy();
  });
  it("BoltDrillBitMatchedRow", () => {
    const { rerender } = render(<BoltDrillBitMatchedRow />);
    expect(screen.getByText("Not matched")).toBeTruthy();
    rerender(<BoltDrillBitMatchedRow matched />);
    expect(screen.getByText("Matched")).toBeTruthy();
  });
  it("BoltWallPlugsRow", () => {
    const { rerender } = render(<BoltWallPlugsRow />);
    expect(screen.getByText("Not picked")).toBeTruthy();
    rerender(<BoltWallPlugsRow picked />);
    expect(screen.getByText("Picked")).toBeTruthy();
  });
  it("BoltCableLengthRow", () => {
    const { rerender } = render(<BoltCableLengthRow />);
    expect(screen.getByText("Not cut")).toBeTruthy();
    rerender(<BoltCableLengthRow cut />);
    expect(screen.getByText("Cut")).toBeTruthy();
  });
  it("BoltToolHireRow", () => {
    const { rerender } = render(<BoltToolHireRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<BoltToolHireRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("BoltTradeAccountRow", () => {
    const { rerender } = render(<BoltTradeAccountRow />);
    expect(screen.getByText("Inactive")).toBeTruthy();
    rerender(<BoltTradeAccountRow active />);
    expect(screen.getByText("Active")).toBeTruthy();
  });
  it("BoltAisleSignRow", () => {
    const { rerender } = render(<BoltAisleSignRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<BoltAisleSignRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("BoltShelfRestockedRow", () => {
    const { rerender } = render(<BoltShelfRestockedRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<BoltShelfRestockedRow restocked />);
    expect(screen.getByText("Restocked")).toBeTruthy();
  });
  it("BoltThreadSizeRow", () => {
    const { rerender } = render(<BoltThreadSizeRow />);
    expect(screen.getByText("Not checked")).toBeTruthy();
    rerender(<BoltThreadSizeRow checked />);
    expect(screen.getByText("Checked")).toBeTruthy();
  });
  it("BoltSafetyGlassesRow", () => {
    const { rerender } = render(<BoltSafetyGlassesRow />);
    expect(screen.getByText("Not offered")).toBeTruthy();
    rerender(<BoltSafetyGlassesRow offered />);
    expect(screen.getByText("Offered")).toBeTruthy();
  });
});
