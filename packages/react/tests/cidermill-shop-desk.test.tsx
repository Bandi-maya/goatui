import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CidermillApplesWashedRow } from "../src/components/cidermill-apples-washed-row";
import { CidermillPressClothsLaidRow } from "../src/components/cidermill-press-cloths-laid-row";
import { CidermillPulpBinEmptiedRow } from "../src/components/cidermill-pulp-bin-emptied-row";
import { CidermillBottlesRinsedRow } from "../src/components/cidermill-bottles-rinsed-row";
import { CidermillCrownCapsCountedRow } from "../src/components/cidermill-crown-caps-counted-row";
import { CidermillBarrelsRolledInRow } from "../src/components/cidermill-barrels-rolled-in-row";
import { CidermillAirlockFittedRow } from "../src/components/cidermill-airlock-fitted-row";
import { CidermillVarietyBoardWrittenRow } from "../src/components/cidermill-variety-board-written-row";
import { CidermillFlagonRefillsSetOutRow } from "../src/components/cidermill-flagon-refills-set-out-row";
import { CidermillWaspTrapsHungRow } from "../src/components/cidermill-wasp-traps-hung-row";
import { CidermillShopSignTurnedRow } from "../src/components/cidermill-shop-sign-turned-row";
import { CidermillOrchardMapPinnedRow } from "../src/components/cidermill-orchard-map-pinned-row";

describe("windscreen repair workshop desk", () => {
  it("CidermillApplesWashedRow", () => {
    const { rerender } = render(<CidermillApplesWashedRow />);
    expect(screen.getByText("Not washed")).toBeTruthy();
    rerender(<CidermillApplesWashedRow washed />);
    expect(screen.getByText("Washed")).toBeTruthy();
  });
  it("CidermillPressClothsLaidRow", () => {
    const { rerender } = render(<CidermillPressClothsLaidRow />);
    expect(screen.getByText("Not laid")).toBeTruthy();
    rerender(<CidermillPressClothsLaidRow laid />);
    expect(screen.getByText("Laid")).toBeTruthy();
  });
  it("CidermillPulpBinEmptiedRow", () => {
    const { rerender } = render(<CidermillPulpBinEmptiedRow />);
    expect(screen.getByText("Not emptied")).toBeTruthy();
    rerender(<CidermillPulpBinEmptiedRow emptied />);
    expect(screen.getByText("Emptied")).toBeTruthy();
  });
  it("CidermillBottlesRinsedRow", () => {
    const { rerender } = render(<CidermillBottlesRinsedRow />);
    expect(screen.getByText("Not rinsed")).toBeTruthy();
    rerender(<CidermillBottlesRinsedRow rinsed />);
    expect(screen.getByText("Rinsed")).toBeTruthy();
  });
  it("CidermillCrownCapsCountedRow", () => {
    const { rerender } = render(<CidermillCrownCapsCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<CidermillCrownCapsCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("CidermillBarrelsRolledInRow", () => {
    const { rerender } = render(<CidermillBarrelsRolledInRow />);
    expect(screen.getByText("Not rolled in")).toBeTruthy();
    rerender(<CidermillBarrelsRolledInRow rolled />);
    expect(screen.getByText("Rolled in")).toBeTruthy();
  });
  it("CidermillAirlockFittedRow", () => {
    const { rerender } = render(<CidermillAirlockFittedRow />);
    expect(screen.getByText("Not fitted")).toBeTruthy();
    rerender(<CidermillAirlockFittedRow fitted />);
    expect(screen.getByText("Fitted")).toBeTruthy();
  });
  it("CidermillVarietyBoardWrittenRow", () => {
    const { rerender } = render(<CidermillVarietyBoardWrittenRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<CidermillVarietyBoardWrittenRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("CidermillFlagonRefillsSetOutRow", () => {
    const { rerender } = render(<CidermillFlagonRefillsSetOutRow />);
    expect(screen.getByText("Not set out")).toBeTruthy();
    rerender(<CidermillFlagonRefillsSetOutRow set />);
    expect(screen.getByText("Set out")).toBeTruthy();
  });
  it("CidermillWaspTrapsHungRow", () => {
    const { rerender } = render(<CidermillWaspTrapsHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<CidermillWaspTrapsHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("CidermillShopSignTurnedRow", () => {
    const { rerender } = render(<CidermillShopSignTurnedRow />);
    expect(screen.getByText("Not turned")).toBeTruthy();
    rerender(<CidermillShopSignTurnedRow turned />);
    expect(screen.getByText("Turned")).toBeTruthy();
  });
  it("CidermillOrchardMapPinnedRow", () => {
    const { rerender } = render(<CidermillOrchardMapPinnedRow />);
    expect(screen.getByText("Not pinned")).toBeTruthy();
    rerender(<CidermillOrchardMapPinnedRow pinned />);
    expect(screen.getByText("Pinned")).toBeTruthy();
  });
});
