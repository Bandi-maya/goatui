import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { FairstallJarsFilledRow } from "../src/components/fairstall-jars-filled-row";
import { FairstallCandyFlossSpunRow } from "../src/components/fairstall-candy-floss-spun-row";
import { FairstallToffeeApplesDippedRow } from "../src/components/fairstall-toffee-apples-dipped-row";
import { FairstallPaperBagsCountedRow } from "../src/components/fairstall-paper-bags-counted-row";
import { FairstallWeighScaleZeroedRow } from "../src/components/fairstall-weigh-scale-zeroed-row";
import { FairstallPriceBoardChalkedRow } from "../src/components/fairstall-price-board-chalked-row";
import { FairstallSugarFreeBasketSetRow } from "../src/components/fairstall-sugar-free-basket-set-row";
import { FairstallTongsWashedRow } from "../src/components/fairstall-tongs-washed-row";
import { FairstallPopcornPoppedRow } from "../src/components/fairstall-popcorn-popped-row";
import { FairstallCashBoxLockedRow } from "../src/components/fairstall-cash-box-locked-row";
import { FairstallCanopyPeggedRow } from "../src/components/fairstall-canopy-pegged-row";
import { FairstallBinPlacedRow } from "../src/components/fairstall-bin-placed-row";

describe("windscreen repair workshop desk", () => {
  it("FairstallJarsFilledRow", () => {
    const { rerender } = render(<FairstallJarsFilledRow />);
    expect(screen.getByText("Not filled")).toBeTruthy();
    rerender(<FairstallJarsFilledRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("FairstallCandyFlossSpunRow", () => {
    const { rerender } = render(<FairstallCandyFlossSpunRow />);
    expect(screen.getByText("Not spun")).toBeTruthy();
    rerender(<FairstallCandyFlossSpunRow spun />);
    expect(screen.getByText("Spun")).toBeTruthy();
  });
  it("FairstallToffeeApplesDippedRow", () => {
    const { rerender } = render(<FairstallToffeeApplesDippedRow />);
    expect(screen.getByText("Not dipped")).toBeTruthy();
    rerender(<FairstallToffeeApplesDippedRow dipped />);
    expect(screen.getByText("Dipped")).toBeTruthy();
  });
  it("FairstallPaperBagsCountedRow", () => {
    const { rerender } = render(<FairstallPaperBagsCountedRow />);
    expect(screen.getByText("Not counted")).toBeTruthy();
    rerender(<FairstallPaperBagsCountedRow counted />);
    expect(screen.getByText("Counted")).toBeTruthy();
  });
  it("FairstallWeighScaleZeroedRow", () => {
    const { rerender } = render(<FairstallWeighScaleZeroedRow />);
    expect(screen.getByText("Not zeroed")).toBeTruthy();
    rerender(<FairstallWeighScaleZeroedRow zeroed />);
    expect(screen.getByText("Zeroed")).toBeTruthy();
  });
  it("FairstallPriceBoardChalkedRow", () => {
    const { rerender } = render(<FairstallPriceBoardChalkedRow />);
    expect(screen.getByText("Not chalked")).toBeTruthy();
    rerender(<FairstallPriceBoardChalkedRow chalked />);
    expect(screen.getByText("Chalked")).toBeTruthy();
  });
  it("FairstallSugarFreeBasketSetRow", () => {
    const { rerender } = render(<FairstallSugarFreeBasketSetRow />);
    expect(screen.getByText("Not set")).toBeTruthy();
    rerender(<FairstallSugarFreeBasketSetRow set />);
    expect(screen.getByText("Set")).toBeTruthy();
  });
  it("FairstallTongsWashedRow", () => {
    const { rerender } = render(<FairstallTongsWashedRow />);
    expect(screen.getByText("Not washed")).toBeTruthy();
    rerender(<FairstallTongsWashedRow washed />);
    expect(screen.getByText("Washed")).toBeTruthy();
  });
  it("FairstallPopcornPoppedRow", () => {
    const { rerender } = render(<FairstallPopcornPoppedRow />);
    expect(screen.getByText("Not popped")).toBeTruthy();
    rerender(<FairstallPopcornPoppedRow popped />);
    expect(screen.getByText("Popped")).toBeTruthy();
  });
  it("FairstallCashBoxLockedRow", () => {
    const { rerender } = render(<FairstallCashBoxLockedRow />);
    expect(screen.getByText("Not locked")).toBeTruthy();
    rerender(<FairstallCashBoxLockedRow locked />);
    expect(screen.getByText("Locked")).toBeTruthy();
  });
  it("FairstallCanopyPeggedRow", () => {
    const { rerender } = render(<FairstallCanopyPeggedRow />);
    expect(screen.getByText("Not pegged")).toBeTruthy();
    rerender(<FairstallCanopyPeggedRow pegged />);
    expect(screen.getByText("Pegged")).toBeTruthy();
  });
  it("FairstallBinPlacedRow", () => {
    const { rerender } = render(<FairstallBinPlacedRow />);
    expect(screen.getByText("Not placed")).toBeTruthy();
    rerender(<FairstallBinPlacedRow placed />);
    expect(screen.getByText("Placed")).toBeTruthy();
  });
});
