import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TemperbarSeedingRow, TemperbarTemperTestRow, TemperbarMouldPolishRow, TemperbarShellRow, TemperbarGanacheRow, TemperbarFillingRow, TemperbarCapRow, TemperbarPralineRow, TemperbarTruffleDustRow, TemperbarCaramelRow, TemperbarDemouldRow, TemperbarBloomCheckRow } from "../src";

describe("temperbar rows", () => {
  it("TemperbarSeedingRow says Seeded or Not seeded", () => {
    const { rerender } = render(<TemperbarSeedingRow chocolate="Dark 70 percent" seeded />);
    expect(screen.getByText("Dark 70 percent")).toBeInTheDocument();
    expect(screen.getByText("Seeded")).toBeInTheDocument();
    rerender(<TemperbarSeedingRow chocolate="Milk 38 percent" seeded={false} />);
    expect(screen.getByText("Milk 38 percent")).toBeInTheDocument();
    expect(screen.getByText("Not seeded")).toBeInTheDocument();
  });
  it("TemperbarTemperTestRow says Passed or Not passed", () => {
    const { rerender } = render(<TemperbarTemperTestRow strip="Strip 1" passed />);
    expect(screen.getByText("Strip 1")).toBeInTheDocument();
    expect(screen.getByText("Passed")).toBeInTheDocument();
    rerender(<TemperbarTemperTestRow strip="Strip 2" passed={false} />);
    expect(screen.getByText("Strip 2")).toBeInTheDocument();
    expect(screen.getByText("Not passed")).toBeInTheDocument();
  });
  it("TemperbarMouldPolishRow says Polished or Not polished", () => {
    const { rerender } = render(<TemperbarMouldPolishRow mould="Square mould" polished />);
    expect(screen.getByText("Square mould")).toBeInTheDocument();
    expect(screen.getByText("Polished")).toBeInTheDocument();
    rerender(<TemperbarMouldPolishRow mould="Shell mould" polished={false} />);
    expect(screen.getByText("Shell mould")).toBeInTheDocument();
    expect(screen.getByText("Not polished")).toBeInTheDocument();
  });
  it("TemperbarShellRow says Shelled or Not shelled", () => {
    const { rerender } = render(<TemperbarShellRow tray="Tray 6" shelled />);
    expect(screen.getByText("Tray 6")).toBeInTheDocument();
    expect(screen.getByText("Shelled")).toBeInTheDocument();
    rerender(<TemperbarShellRow tray="Tray 9" shelled={false} />);
    expect(screen.getByText("Tray 9")).toBeInTheDocument();
    expect(screen.getByText("Not shelled")).toBeInTheDocument();
  });
  it("TemperbarGanacheRow says Set or Not set", () => {
    const { rerender } = render(<TemperbarGanacheRow ganache="Hazelnut ganache" set />);
    expect(screen.getByText("Hazelnut ganache")).toBeInTheDocument();
    expect(screen.getByText("Set")).toBeInTheDocument();
    rerender(<TemperbarGanacheRow ganache="Orange ganache" set={false} />);
    expect(screen.getByText("Orange ganache")).toBeInTheDocument();
    expect(screen.getByText("Not set")).toBeInTheDocument();
  });
  it("TemperbarFillingRow says Filled or Not filled", () => {
    const { rerender } = render(<TemperbarFillingRow filling="Salted caramel" filled />);
    expect(screen.getByText("Salted caramel")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<TemperbarFillingRow filling="Raspberry" filled={false} />);
    expect(screen.getByText("Raspberry")).toBeInTheDocument();
    expect(screen.getByText("Not filled")).toBeInTheDocument();
  });
  it("TemperbarCapRow says Capped or Not capped", () => {
    const { rerender } = render(<TemperbarCapRow cap="Tray 6 cap" capped />);
    expect(screen.getByText("Tray 6 cap")).toBeInTheDocument();
    expect(screen.getByText("Capped")).toBeInTheDocument();
    rerender(<TemperbarCapRow cap="Tray 9 cap" capped={false} />);
    expect(screen.getByText("Tray 9 cap")).toBeInTheDocument();
    expect(screen.getByText("Not capped")).toBeInTheDocument();
  });
  it("TemperbarPralineRow says Roasted or Not roasted", () => {
    const { rerender } = render(<TemperbarPralineRow nuts="Almonds 400 g" roasted />);
    expect(screen.getByText("Almonds 400 g")).toBeInTheDocument();
    expect(screen.getByText("Roasted")).toBeInTheDocument();
    rerender(<TemperbarPralineRow nuts="Pecans 250 g" roasted={false} />);
    expect(screen.getByText("Pecans 250 g")).toBeInTheDocument();
    expect(screen.getByText("Not roasted")).toBeInTheDocument();
  });
  it("TemperbarTruffleDustRow says Dusted or Not dusted", () => {
    const { rerender } = render(<TemperbarTruffleDustRow dust="Cocoa dust" dusted />);
    expect(screen.getByText("Cocoa dust")).toBeInTheDocument();
    expect(screen.getByText("Dusted")).toBeInTheDocument();
    rerender(<TemperbarTruffleDustRow dust="Icing sugar" dusted={false} />);
    expect(screen.getByText("Icing sugar")).toBeInTheDocument();
    expect(screen.getByText("Not dusted")).toBeInTheDocument();
  });
  it("TemperbarCaramelRow says Cooked or Not cooked", () => {
    const { rerender } = render(<TemperbarCaramelRow caramel="Pot 1" cooked />);
    expect(screen.getByText("Pot 1")).toBeInTheDocument();
    expect(screen.getByText("Cooked")).toBeInTheDocument();
    rerender(<TemperbarCaramelRow caramel="Pot 2" cooked={false} />);
    expect(screen.getByText("Pot 2")).toBeInTheDocument();
    expect(screen.getByText("Not cooked")).toBeInTheDocument();
  });
  it("TemperbarDemouldRow says Released or Not released", () => {
    const { rerender } = render(<TemperbarDemouldRow piece="Bar mould 3" released />);
    expect(screen.getByText("Bar mould 3")).toBeInTheDocument();
    expect(screen.getByText("Released")).toBeInTheDocument();
    rerender(<TemperbarDemouldRow piece="Bar mould 5" released={false} />);
    expect(screen.getByText("Bar mould 5")).toBeInTheDocument();
    expect(screen.getByText("Not released")).toBeInTheDocument();
  });
  it("TemperbarBloomCheckRow says Clear or Bloomed", () => {
    const { rerender } = render(<TemperbarBloomCheckRow batch="Batch 14" clear />);
    expect(screen.getByText("Batch 14")).toBeInTheDocument();
    expect(screen.getByText("Clear")).toBeInTheDocument();
    rerender(<TemperbarBloomCheckRow batch="Batch 15" clear={false} />);
    expect(screen.getByText("Batch 15")).toBeInTheDocument();
    expect(screen.getByText("Bloomed")).toBeInTheDocument();
  });
});
