import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PaintmixBaseTypeSelectedRow } from "../src/components/paintmix-base-type-selected-row";
import { PaintmixTinSizeChosenRow } from "../src/components/paintmix-tin-size-chosen-row";
import { PaintmixColourantsDispensedRow } from "../src/components/paintmix-colourants-dispensed-row";
import { PaintmixShakerRunRow } from "../src/components/paintmix-shaker-run-row";
import { PaintmixNozzlesCleanedRow } from "../src/components/paintmix-nozzles-cleaned-row";
import { PaintmixTinLabelStuckRow } from "../src/components/paintmix-tin-label-stuck-row";
import { PaintmixDrawdownCardMadeRow } from "../src/components/paintmix-drawdown-card-made-row";
import { PaintmixFormulaSavedRow } from "../src/components/paintmix-formula-saved-row";
import { PaintmixBatchNumberNotedRow } from "../src/components/paintmix-batch-number-noted-row";
import { PaintmixSpillWipedRow } from "../src/components/paintmix-spill-wiped-row";
import { PaintmixOrderPaidRow } from "../src/components/paintmix-order-paid-row";
import { PaintmixTinsBaggedRow } from "../src/components/paintmix-tins-bagged-row";

describe("paint mixing counter desk", () => {
  it("PaintmixBaseTypeSelectedRow", () => {
    const { rerender } = render(<PaintmixBaseTypeSelectedRow />);
    expect(screen.getByText("Not selected")).toBeTruthy();
    rerender(<PaintmixBaseTypeSelectedRow selected />);
    expect(screen.getByText("Selected")).toBeTruthy();
  });
  it("PaintmixTinSizeChosenRow", () => {
    const { rerender } = render(<PaintmixTinSizeChosenRow />);
    expect(screen.getByText("Not chosen")).toBeTruthy();
    rerender(<PaintmixTinSizeChosenRow chosen />);
    expect(screen.getByText("Chosen")).toBeTruthy();
  });
  it("PaintmixColourantsDispensedRow", () => {
    const { rerender } = render(<PaintmixColourantsDispensedRow />);
    expect(screen.getByText("Not dispensed")).toBeTruthy();
    rerender(<PaintmixColourantsDispensedRow dispensed />);
    expect(screen.getByText("Dispensed")).toBeTruthy();
  });
  it("PaintmixShakerRunRow", () => {
    const { rerender } = render(<PaintmixShakerRunRow />);
    expect(screen.getByText("Not shaken")).toBeTruthy();
    rerender(<PaintmixShakerRunRow shaken />);
    expect(screen.getByText("Shaken")).toBeTruthy();
  });
  it("PaintmixNozzlesCleanedRow", () => {
    const { rerender } = render(<PaintmixNozzlesCleanedRow />);
    expect(screen.getByText("Not cleaned")).toBeTruthy();
    rerender(<PaintmixNozzlesCleanedRow cleaned />);
    expect(screen.getByText("Cleaned")).toBeTruthy();
  });
  it("PaintmixTinLabelStuckRow", () => {
    const { rerender } = render(<PaintmixTinLabelStuckRow />);
    expect(screen.getByText("Not labelled")).toBeTruthy();
    rerender(<PaintmixTinLabelStuckRow labelled />);
    expect(screen.getByText("Labelled")).toBeTruthy();
  });
  it("PaintmixDrawdownCardMadeRow", () => {
    const { rerender } = render(<PaintmixDrawdownCardMadeRow />);
    expect(screen.getByText("Card not made")).toBeTruthy();
    rerender(<PaintmixDrawdownCardMadeRow cardMade />);
    expect(screen.getByText("Card made")).toBeTruthy();
  });
  it("PaintmixFormulaSavedRow", () => {
    const { rerender } = render(<PaintmixFormulaSavedRow />);
    expect(screen.getByText("Not saved")).toBeTruthy();
    rerender(<PaintmixFormulaSavedRow saved />);
    expect(screen.getByText("Saved")).toBeTruthy();
  });
  it("PaintmixBatchNumberNotedRow", () => {
    const { rerender } = render(<PaintmixBatchNumberNotedRow />);
    expect(screen.getByText("Not noted")).toBeTruthy();
    rerender(<PaintmixBatchNumberNotedRow noted />);
    expect(screen.getByText("Noted")).toBeTruthy();
  });
  it("PaintmixSpillWipedRow", () => {
    const { rerender } = render(<PaintmixSpillWipedRow />);
    expect(screen.getByText("Not wiped")).toBeTruthy();
    rerender(<PaintmixSpillWipedRow wiped />);
    expect(screen.getByText("Wiped")).toBeTruthy();
  });
  it("PaintmixOrderPaidRow", () => {
    const { rerender } = render(<PaintmixOrderPaidRow />);
    expect(screen.getByText("Not paid")).toBeTruthy();
    rerender(<PaintmixOrderPaidRow paid />);
    expect(screen.getByText("Paid")).toBeTruthy();
  });
  it("PaintmixTinsBaggedRow", () => {
    const { rerender } = render(<PaintmixTinsBaggedRow />);
    expect(screen.getByText("Not bagged")).toBeTruthy();
    rerender(<PaintmixTinsBaggedRow bagged />);
    expect(screen.getByText("Bagged")).toBeTruthy();
  });
});
