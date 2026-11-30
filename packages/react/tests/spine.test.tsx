import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SpineHeadbandRow, SpineEndpaperRow, SpineBoardTrimRow, SpineRibbonMarkerRow, SpineCornerMitreRow, SpineLabelRow, SpineEdgeColourRow, SpineSlipcaseRow, SpineHingeRow, SpineLeatherPareRow, SpineTapeRow, SpineStubRow } from "../src";

describe("spine rows", () => {
  it("SpineHeadbandRow says Added or Not added", () => {
    const { rerender } = render(<SpineHeadbandRow headband="Red and white" added />);
    expect(screen.getByText("Red and white")).toBeInTheDocument();
    expect(screen.getByText("Added")).toBeInTheDocument();
    rerender(<SpineHeadbandRow headband="Blue and gold" added={false} />);
    expect(screen.getByText("Blue and gold")).toBeInTheDocument();
    expect(screen.getByText("Not added")).toBeInTheDocument();
  });
  it("SpineEndpaperRow says Pasted or Not pasted", () => {
    const { rerender } = render(<SpineEndpaperRow endpaper="Marbled endpaper" pasted />);
    expect(screen.getByText("Marbled endpaper")).toBeInTheDocument();
    expect(screen.getByText("Pasted")).toBeInTheDocument();
    rerender(<SpineEndpaperRow endpaper="Plain endpaper" pasted={false} />);
    expect(screen.getByText("Plain endpaper")).toBeInTheDocument();
    expect(screen.getByText("Not pasted")).toBeInTheDocument();
  });
  it("SpineBoardTrimRow says Trimmed or Not trimmed", () => {
    const { rerender } = render(<SpineBoardTrimRow board="Front board" trimmed />);
    expect(screen.getByText("Front board")).toBeInTheDocument();
    expect(screen.getByText("Trimmed")).toBeInTheDocument();
    rerender(<SpineBoardTrimRow board="Back board" trimmed={false} />);
    expect(screen.getByText("Back board")).toBeInTheDocument();
    expect(screen.getByText("Not trimmed")).toBeInTheDocument();
  });
  it("SpineRibbonMarkerRow says Inserted or Not inserted", () => {
    const { rerender } = render(<SpineRibbonMarkerRow ribbon="Green ribbon" inserted />);
    expect(screen.getByText("Green ribbon")).toBeInTheDocument();
    expect(screen.getByText("Inserted")).toBeInTheDocument();
    rerender(<SpineRibbonMarkerRow ribbon="Cream ribbon" inserted={false} />);
    expect(screen.getByText("Cream ribbon")).toBeInTheDocument();
    expect(screen.getByText("Not inserted")).toBeInTheDocument();
  });
  it("SpineCornerMitreRow says Mitred or Not mitred", () => {
    const { rerender } = render(<SpineCornerMitreRow corner="Top left" mitred />);
    expect(screen.getByText("Top left")).toBeInTheDocument();
    expect(screen.getByText("Mitred")).toBeInTheDocument();
    rerender(<SpineCornerMitreRow corner="Bottom right" mitred={false} />);
    expect(screen.getByText("Bottom right")).toBeInTheDocument();
    expect(screen.getByText("Not mitred")).toBeInTheDocument();
  });
  it("SpineLabelRow says Printed or Not printed", () => {
    const { rerender } = render(<SpineLabelRow text="Field Notes, Vol 2" printed />);
    expect(screen.getByText("Field Notes, Vol 2")).toBeInTheDocument();
    expect(screen.getByText("Printed")).toBeInTheDocument();
    rerender(<SpineLabelRow text="Recipes, Vol 1" printed={false} />);
    expect(screen.getByText("Recipes, Vol 1")).toBeInTheDocument();
    expect(screen.getByText("Not printed")).toBeInTheDocument();
  });
  it("SpineEdgeColourRow says Coloured or Not coloured", () => {
    const { rerender } = render(<SpineEdgeColourRow edge="Top edge, ochre" coloured />);
    expect(screen.getByText("Top edge, ochre")).toBeInTheDocument();
    expect(screen.getByText("Coloured")).toBeInTheDocument();
    rerender(<SpineEdgeColourRow edge="Fore edge, grey" coloured={false} />);
    expect(screen.getByText("Fore edge, grey")).toBeInTheDocument();
    expect(screen.getByText("Not coloured")).toBeInTheDocument();
  });
  it("SpineSlipcaseRow says Made or Not made", () => {
    const { rerender } = render(<SpineSlipcaseRow slipcase="Single slipcase" made />);
    expect(screen.getByText("Single slipcase")).toBeInTheDocument();
    expect(screen.getByText("Made")).toBeInTheDocument();
    rerender(<SpineSlipcaseRow slipcase="Double slipcase" made={false} />);
    expect(screen.getByText("Double slipcase")).toBeInTheDocument();
    expect(screen.getByText("Not made")).toBeInTheDocument();
  });
  it("SpineHingeRow says Scored or Not scored", () => {
    const { rerender } = render(<SpineHingeRow hinge="Front hinge" scored />);
    expect(screen.getByText("Front hinge")).toBeInTheDocument();
    expect(screen.getByText("Scored")).toBeInTheDocument();
    rerender(<SpineHingeRow hinge="Back hinge" scored={false} />);
    expect(screen.getByText("Back hinge")).toBeInTheDocument();
    expect(screen.getByText("Not scored")).toBeInTheDocument();
  });
  it("SpineLeatherPareRow says Pared or Not pared", () => {
    const { rerender } = render(<SpineLeatherPareRow leather="Goatskin, brown" pared />);
    expect(screen.getByText("Goatskin, brown")).toBeInTheDocument();
    expect(screen.getByText("Pared")).toBeInTheDocument();
    rerender(<SpineLeatherPareRow leather="Calfskin, black" pared={false} />);
    expect(screen.getByText("Calfskin, black")).toBeInTheDocument();
    expect(screen.getByText("Not pared")).toBeInTheDocument();
  });
  it("SpineTapeRow says Taped or Not taped", () => {
    const { rerender } = render(<SpineTapeRow tape="Linen tape" taped />);
    expect(screen.getByText("Linen tape")).toBeInTheDocument();
    expect(screen.getByText("Taped")).toBeInTheDocument();
    rerender(<SpineTapeRow tape="Cotton tape" taped={false} />);
    expect(screen.getByText("Cotton tape")).toBeInTheDocument();
    expect(screen.getByText("Not taped")).toBeInTheDocument();
  });
  it("SpineStubRow says Stubbed or Not stubbed", () => {
    const { rerender } = render(<SpineStubRow stub="Plate stub" stubbed />);
    expect(screen.getByText("Plate stub")).toBeInTheDocument();
    expect(screen.getByText("Stubbed")).toBeInTheDocument();
    rerender(<SpineStubRow stub="Map stub" stubbed={false} />);
    expect(screen.getByText("Map stub")).toBeInTheDocument();
    expect(screen.getByText("Not stubbed")).toBeInTheDocument();
  });
});
