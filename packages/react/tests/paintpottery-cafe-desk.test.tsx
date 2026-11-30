import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PaintpotteryPiecePickedRow } from "../src/components/paintpottery-piece-picked-row";
import { PaintpotteryApronsHandedOutRow } from "../src/components/paintpottery-aprons-handed-out-row";
import { PaintpotteryPaintsLaidOutRow } from "../src/components/paintpottery-paints-laid-out-row";
import { PaintpotteryWaterPotsFilledRow } from "../src/components/paintpottery-water-pots-filled-row";
import { PaintpotterySpongesCountedRow } from "../src/components/paintpottery-sponges-counted-row";
import { PaintpotteryNameWrittenOnBaseRow } from "../src/components/paintpottery-name-written-on-base-row";
import { PaintpotteryStencilsLaidOutRow } from "../src/components/paintpottery-stencils-laid-out-row";
import { PaintpotteryGlazeCoatsDoneRow } from "../src/components/paintpottery-glaze-coats-done-row";
import { PaintpotteryKilnShelfLoadedRow } from "../src/components/paintpottery-kiln-shelf-loaded-row";
import { PaintpotteryFiringDateWrittenRow } from "../src/components/paintpottery-firing-date-written-row";
import { PaintpotteryTablesWipedDownRow } from "../src/components/paintpottery-tables-wiped-down-row";
import { PaintpotteryDrinksOrderTakenRow } from "../src/components/paintpottery-drinks-order-taken-row";

describe("windscreen repair workshop desk", () => {
  it("PaintpotteryPiecePickedRow", () => {
    const { rerender } = render(<PaintpotteryPiecePickedRow />);
    expect(screen.getByText("Not picked")).toBeTruthy();
    rerender(<PaintpotteryPiecePickedRow picked />);
    expect(screen.getByText("Picked")).toBeTruthy();
  });
  it("PaintpotteryApronsHandedOutRow", () => {
    const { rerender } = render(<PaintpotteryApronsHandedOutRow />);
    expect(screen.getByText("Not handed out")).toBeTruthy();
    rerender(<PaintpotteryApronsHandedOutRow handed />);
    expect(screen.getByText("Handed out")).toBeTruthy();
  });
  it("PaintpotteryPaintsLaidOutRow", () => {
    const { rerender } = render(<PaintpotteryPaintsLaidOutRow />);
    expect(screen.getByText("Not laid out")).toBeTruthy();
    rerender(<PaintpotteryPaintsLaidOutRow laid />);
    expect(screen.getByText("Laid out")).toBeTruthy();
  });
  it("PaintpotteryWaterPotsFilledRow", () => {
    const { rerender } = render(<PaintpotteryWaterPotsFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<PaintpotteryWaterPotsFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("PaintpotterySpongesCountedRow", () => {
    const { rerender } = render(<PaintpotterySpongesCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<PaintpotterySpongesCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("PaintpotteryNameWrittenOnBaseRow", () => {
    const { rerender } = render(<PaintpotteryNameWrittenOnBaseRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<PaintpotteryNameWrittenOnBaseRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("PaintpotteryStencilsLaidOutRow", () => {
    const { rerender } = render(<PaintpotteryStencilsLaidOutRow />);
    expect(screen.getByText("Not laid out")).toBeTruthy();
    rerender(<PaintpotteryStencilsLaidOutRow laid />);
    expect(screen.getByText("Laid out")).toBeTruthy();
  });
  it("PaintpotteryGlazeCoatsDoneRow", () => {
    const { rerender } = render(<PaintpotteryGlazeCoatsDoneRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<PaintpotteryGlazeCoatsDoneRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("PaintpotteryKilnShelfLoadedRow", () => {
    const { rerender } = render(<PaintpotteryKilnShelfLoadedRow />);
    expect(screen.getByText("Not loaded")).toBeTruthy();
    rerender(<PaintpotteryKilnShelfLoadedRow loaded />);
    expect(screen.getByText("Loaded")).toBeTruthy();
  });
  it("PaintpotteryFiringDateWrittenRow", () => {
    const { rerender } = render(<PaintpotteryFiringDateWrittenRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<PaintpotteryFiringDateWrittenRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("PaintpotteryTablesWipedDownRow", () => {
    const { rerender } = render(<PaintpotteryTablesWipedDownRow />);
    expect(screen.getByText("Not wiped down")).toBeTruthy();
    rerender(<PaintpotteryTablesWipedDownRow wiped />);
    expect(screen.getByText("Wiped down")).toBeTruthy();
  });
  it("PaintpotteryDrinksOrderTakenRow", () => {
    const { rerender } = render(<PaintpotteryDrinksOrderTakenRow />);
    expect(screen.getByText("Not taken")).toBeTruthy();
    rerender(<PaintpotteryDrinksOrderTakenRow taken />);
    expect(screen.getByText("Taken")).toBeTruthy();
  });
});
