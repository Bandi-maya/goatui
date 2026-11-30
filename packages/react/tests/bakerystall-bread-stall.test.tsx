import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BakerystallTrestleClothLaidRow } from "../src/components/bakerystall-trestle-cloth-laid-row";
import { BakerystallSourdoughLoavesLinedRow } from "../src/components/bakerystall-sourdough-loaves-lined-row";
import { BakerystallRollsBasketFilledRow } from "../src/components/bakerystall-rolls-basket-filled-row";
import { BakerystallFlourDustingDoneRow } from "../src/components/bakerystall-flour-dusting-done-row";
import { BakerystallBreadKnifeWashedRow } from "../src/components/bakerystall-bread-knife-washed-row";
import { BakerystallPaperBagsFoldedRow } from "../src/components/bakerystall-paper-bags-folded-row";
import { BakerystallChalkboardPricesWrittenRow } from "../src/components/bakerystall-chalkboard-prices-written-row";
import { BakerystallSamplesPlatePreparedRow } from "../src/components/bakerystall-samples-plate-prepared-row";
import { BakerystallWindWeightsAttachedRow } from "../src/components/bakerystall-wind-weights-attached-row";
import { BakerystallDayOldBasketMarkedRow } from "../src/components/bakerystall-day-old-basket-marked-row";
import { BakerystallToteBagsHungRow } from "../src/components/bakerystall-tote-bags-hung-row";
import { BakerystallCrumbTrayEmptiedRow } from "../src/components/bakerystall-crumb-tray-emptied-row";

describe("windscreen repair workshop desk", () => {
  it("BakerystallTrestleClothLaidRow", () => {
    const { rerender } = render(<BakerystallTrestleClothLaidRow />);
    expect(screen.getByText("Not laid")).toBeTruthy();
    rerender(<BakerystallTrestleClothLaidRow laid />);
    expect(screen.getByText("Laid")).toBeTruthy();
  });
  it("BakerystallSourdoughLoavesLinedRow", () => {
    const { rerender } = render(<BakerystallSourdoughLoavesLinedRow />);
    expect(screen.getByText("Not lined up")).toBeTruthy();
    rerender(<BakerystallSourdoughLoavesLinedRow lined />);
    expect(screen.getByText("Lined up")).toBeTruthy();
  });
  it("BakerystallRollsBasketFilledRow", () => {
    const { rerender } = render(<BakerystallRollsBasketFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<BakerystallRollsBasketFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("BakerystallFlourDustingDoneRow", () => {
    const { rerender } = render(<BakerystallFlourDustingDoneRow />);
    expect(screen.getByText("Not done")).toBeTruthy();
    rerender(<BakerystallFlourDustingDoneRow done />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("BakerystallBreadKnifeWashedRow", () => {
    const { rerender } = render(<BakerystallBreadKnifeWashedRow />);
    expect(screen.getByText("Not washed")).toBeTruthy();
    rerender(<BakerystallBreadKnifeWashedRow washed />);
    expect(screen.getByText("Washed")).toBeTruthy();
  });
  it("BakerystallPaperBagsFoldedRow", () => {
    const { rerender } = render(<BakerystallPaperBagsFoldedRow />);
    expect(screen.getByText("Not folded")).toBeTruthy();
    rerender(<BakerystallPaperBagsFoldedRow folded />);
    expect(screen.getByText("Folded")).toBeTruthy();
  });
  it("BakerystallChalkboardPricesWrittenRow", () => {
    const { rerender } = render(<BakerystallChalkboardPricesWrittenRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<BakerystallChalkboardPricesWrittenRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("BakerystallSamplesPlatePreparedRow", () => {
    const { rerender } = render(<BakerystallSamplesPlatePreparedRow />);
    expect(screen.getByText("Not prepared")).toBeTruthy();
    rerender(<BakerystallSamplesPlatePreparedRow prepared />);
    expect(screen.getByText("Prepared")).toBeTruthy();
  });
  it("BakerystallWindWeightsAttachedRow", () => {
    const { rerender } = render(<BakerystallWindWeightsAttachedRow />);
    expect(screen.getByText("Not attached")).toBeTruthy();
    rerender(<BakerystallWindWeightsAttachedRow attached />);
    expect(screen.getByText("Attached")).toBeTruthy();
  });
  it("BakerystallDayOldBasketMarkedRow", () => {
    const { rerender } = render(<BakerystallDayOldBasketMarkedRow />);
    expect(screen.getByText("Not marked")).toBeTruthy();
    rerender(<BakerystallDayOldBasketMarkedRow marked />);
    expect(screen.getByText("Marked")).toBeTruthy();
  });
  it("BakerystallToteBagsHungRow", () => {
    const { rerender } = render(<BakerystallToteBagsHungRow />);
    expect(screen.getByText("Not hung")).toBeTruthy();
    rerender(<BakerystallToteBagsHungRow hung />);
    expect(screen.getByText("Hung")).toBeTruthy();
  });
  it("BakerystallCrumbTrayEmptiedRow", () => {
    const { rerender } = render(<BakerystallCrumbTrayEmptiedRow />);
    expect(screen.getByText("Not emptied")).toBeTruthy();
    rerender(<BakerystallCrumbTrayEmptiedRow emptied />);
    expect(screen.getByText("Emptied")).toBeTruthy();
  });
});
