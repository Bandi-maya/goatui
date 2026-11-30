import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PetalBouquetWrappedRow } from "../src/components/petal-bouquet-wrapped-row";
import { PetalStemsTrimmedRow } from "../src/components/petal-stems-trimmed-row";
import { PetalVaseWaterRow } from "../src/components/petal-vase-water-row";
import { PetalRibbonTiedRow } from "../src/components/petal-ribbon-tied-row";
import { PetalMessageCardRow } from "../src/components/petal-message-card-row";
import { PetalButtonholeRow } from "../src/components/petal-buttonhole-row";
import { PetalWreathBuiltRow } from "../src/components/petal-wreath-built-row";
import { PetalWeddingConsultRow } from "../src/components/petal-wedding-consult-row";
import { PetalFreshStockRow } from "../src/components/petal-fresh-stock-row";
import { PetalFoamSoakedRow } from "../src/components/petal-foam-soaked-row";
import { PetalPollenFreeRow } from "../src/components/petal-pollen-free-row";
import { PetalSameDayCutoffRow } from "../src/components/petal-same-day-cutoff-row";

describe("vet clinic visit", () => {
  it("PetalBouquetWrappedRow", () => {
    const { rerender } = render(<PetalBouquetWrappedRow />);
    expect(screen.getByText("Not wrapped")).toBeTruthy();
    rerender(<PetalBouquetWrappedRow wrapped />);
    expect(screen.getByText("Wrapped")).toBeTruthy();
  });
  it("PetalStemsTrimmedRow", () => {
    const { rerender } = render(<PetalStemsTrimmedRow />);
    expect(screen.getByText("Not trimmed")).toBeTruthy();
    rerender(<PetalStemsTrimmedRow trimmed />);
    expect(screen.getByText("Trimmed")).toBeTruthy();
  });
  it("PetalVaseWaterRow", () => {
    const { rerender } = render(<PetalVaseWaterRow />);
    expect(screen.getByText("Empty")).toBeTruthy();
    rerender(<PetalVaseWaterRow filled />);
    expect(screen.getByText("Filled")).toBeTruthy();
  });
  it("PetalRibbonTiedRow", () => {
    const { rerender } = render(<PetalRibbonTiedRow />);
    expect(screen.getByText("Not tied")).toBeTruthy();
    rerender(<PetalRibbonTiedRow tied />);
    expect(screen.getByText("Tied")).toBeTruthy();
  });
  it("PetalMessageCardRow", () => {
    const { rerender } = render(<PetalMessageCardRow />);
    expect(screen.getByText("Not written")).toBeTruthy();
    rerender(<PetalMessageCardRow written />);
    expect(screen.getByText("Written")).toBeTruthy();
  });
  it("PetalButtonholeRow", () => {
    const { rerender } = render(<PetalButtonholeRow />);
    expect(screen.getByText("Not made")).toBeTruthy();
    rerender(<PetalButtonholeRow made />);
    expect(screen.getByText("Made")).toBeTruthy();
  });
  it("PetalWreathBuiltRow", () => {
    const { rerender } = render(<PetalWreathBuiltRow />);
    expect(screen.getByText("Not built")).toBeTruthy();
    rerender(<PetalWreathBuiltRow built />);
    expect(screen.getByText("Built")).toBeTruthy();
  });
  it("PetalWeddingConsultRow", () => {
    const { rerender } = render(<PetalWeddingConsultRow />);
    expect(screen.getByText("Not booked")).toBeTruthy();
    rerender(<PetalWeddingConsultRow booked />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("PetalFreshStockRow", () => {
    const { rerender } = render(<PetalFreshStockRow />);
    expect(screen.getByText("Not arrived")).toBeTruthy();
    rerender(<PetalFreshStockRow arrived />);
    expect(screen.getByText("Arrived")).toBeTruthy();
  });
  it("PetalFoamSoakedRow", () => {
    const { rerender } = render(<PetalFoamSoakedRow />);
    expect(screen.getByText("Dry")).toBeTruthy();
    rerender(<PetalFoamSoakedRow soaked />);
    expect(screen.getByText("Soaked")).toBeTruthy();
  });
  it("PetalPollenFreeRow", () => {
    const { rerender } = render(<PetalPollenFreeRow />);
    expect(screen.getByText("Not removed")).toBeTruthy();
    rerender(<PetalPollenFreeRow removed />);
    expect(screen.getByText("Removed")).toBeTruthy();
  });
  it("PetalSameDayCutoffRow", () => {
    const { rerender } = render(<PetalSameDayCutoffRow />);
    expect(screen.getByText("Closed")).toBeTruthy();
    rerender(<PetalSameDayCutoffRow open />);
    expect(screen.getByText("Open")).toBeTruthy();
  });
});
