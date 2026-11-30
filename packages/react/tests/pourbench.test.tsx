import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PourbenchWaxMeltRow, PourbenchWickRow, PourbenchFragranceRow, PourbenchDyeRow, PourbenchJarPrepRow, PourbenchWickCentringRow, PourbenchSoapMouldRow, PourbenchLyeMeasureRow, PourbenchTraceRow, PourbenchCoolingRackRow, PourbenchSoapCutRow, PourbenchCureRow } from "../src";

describe("pourbench rows", () => {
  it("PourbenchWaxMeltRow says Melted or Not melted", () => {
    const { rerender } = render(<PourbenchWaxMeltRow wax="Soy wax 500 g" melted />);
    expect(screen.getByText("Soy wax 500 g")).toBeInTheDocument();
    expect(screen.getByText("Melted")).toBeInTheDocument();
    rerender(<PourbenchWaxMeltRow wax="Beeswax 300 g" melted={false} />);
    expect(screen.getByText("Beeswax 300 g")).toBeInTheDocument();
    expect(screen.getByText("Not melted")).toBeInTheDocument();
  });
  it("PourbenchWickRow says Primed or Not primed", () => {
    const { rerender } = render(<PourbenchWickRow wick="Cotton wick 6" primed />);
    expect(screen.getByText("Cotton wick 6")).toBeInTheDocument();
    expect(screen.getByText("Primed")).toBeInTheDocument();
    rerender(<PourbenchWickRow wick="Cotton wick 8" primed={false} />);
    expect(screen.getByText("Cotton wick 8")).toBeInTheDocument();
    expect(screen.getByText("Not primed")).toBeInTheDocument();
  });
  it("PourbenchFragranceRow says Mixed or Not mixed", () => {
    const { rerender } = render(<PourbenchFragranceRow scent="Lavender" mixed />);
    expect(screen.getByText("Lavender")).toBeInTheDocument();
    expect(screen.getByText("Mixed")).toBeInTheDocument();
    rerender(<PourbenchFragranceRow scent="Cedar" mixed={false} />);
    expect(screen.getByText("Cedar")).toBeInTheDocument();
    expect(screen.getByText("Not mixed")).toBeInTheDocument();
  });
  it("PourbenchDyeRow says Added or Not added", () => {
    const { rerender } = render(<PourbenchDyeRow dye="Sage chip" added />);
    expect(screen.getByText("Sage chip")).toBeInTheDocument();
    expect(screen.getByText("Added")).toBeInTheDocument();
    rerender(<PourbenchDyeRow dye="Cream chip" added={false} />);
    expect(screen.getByText("Cream chip")).toBeInTheDocument();
    expect(screen.getByText("Not added")).toBeInTheDocument();
  });
  it("PourbenchJarPrepRow says Warmed or Not warmed", () => {
    const { rerender } = render(<PourbenchJarPrepRow jar="Amber jar 200 ml" warmed />);
    expect(screen.getByText("Amber jar 200 ml")).toBeInTheDocument();
    expect(screen.getByText("Warmed")).toBeInTheDocument();
    rerender(<PourbenchJarPrepRow jar="Clear tin 100 ml" warmed={false} />);
    expect(screen.getByText("Clear tin 100 ml")).toBeInTheDocument();
    expect(screen.getByText("Not warmed")).toBeInTheDocument();
  });
  it("PourbenchWickCentringRow says Centred or Not centred", () => {
    const { rerender } = render(<PourbenchWickCentringRow holder="Clip holder" centred />);
    expect(screen.getByText("Clip holder")).toBeInTheDocument();
    expect(screen.getByText("Centred")).toBeInTheDocument();
    rerender(<PourbenchWickCentringRow holder="Bar holder" centred={false} />);
    expect(screen.getByText("Bar holder")).toBeInTheDocument();
    expect(screen.getByText("Not centred")).toBeInTheDocument();
  });
  it("PourbenchSoapMouldRow says Lined or Not lined", () => {
    const { rerender } = render(<PourbenchSoapMouldRow mould="Loaf mould" lined />);
    expect(screen.getByText("Loaf mould")).toBeInTheDocument();
    expect(screen.getByText("Lined")).toBeInTheDocument();
    rerender(<PourbenchSoapMouldRow mould="Tray mould" lined={false} />);
    expect(screen.getByText("Tray mould")).toBeInTheDocument();
    expect(screen.getByText("Not lined")).toBeInTheDocument();
  });
  it("PourbenchLyeMeasureRow says Measured or Not measured", () => {
    const { rerender } = render(<PourbenchLyeMeasureRow lye="Lye 140 g" measured />);
    expect(screen.getByText("Lye 140 g")).toBeInTheDocument();
    expect(screen.getByText("Measured")).toBeInTheDocument();
    rerender(<PourbenchLyeMeasureRow lye="Lye 90 g" measured={false} />);
    expect(screen.getByText("Lye 90 g")).toBeInTheDocument();
    expect(screen.getByText("Not measured")).toBeInTheDocument();
  });
  it("PourbenchTraceRow says Reached or Not reached", () => {
    const { rerender } = render(<PourbenchTraceRow batch="Oat batch" reached />);
    expect(screen.getByText("Oat batch")).toBeInTheDocument();
    expect(screen.getByText("Reached")).toBeInTheDocument();
    rerender(<PourbenchTraceRow batch="Rose batch" reached={false} />);
    expect(screen.getByText("Rose batch")).toBeInTheDocument();
    expect(screen.getByText("Not reached")).toBeInTheDocument();
  });
  it("PourbenchCoolingRackRow says Racked or Not racked", () => {
    const { rerender } = render(<PourbenchCoolingRackRow rack="Rack 2" racked />);
    expect(screen.getByText("Rack 2")).toBeInTheDocument();
    expect(screen.getByText("Racked")).toBeInTheDocument();
    rerender(<PourbenchCoolingRackRow rack="Rack 4" racked={false} />);
    expect(screen.getByText("Rack 4")).toBeInTheDocument();
    expect(screen.getByText("Not racked")).toBeInTheDocument();
  });
  it("PourbenchSoapCutRow says Cut or Not cut", () => {
    const { rerender } = render(<PourbenchSoapCutRow bar="Bar loaf 1" cut />);
    expect(screen.getByText("Bar loaf 1")).toBeInTheDocument();
    expect(screen.getByText("Cut")).toBeInTheDocument();
    rerender(<PourbenchSoapCutRow bar="Bar loaf 2" cut={false} />);
    expect(screen.getByText("Bar loaf 2")).toBeInTheDocument();
    expect(screen.getByText("Not cut")).toBeInTheDocument();
  });
  it("PourbenchCureRow says Cured or Not cured", () => {
    const { rerender } = render(<PourbenchCureRow cure="Shelf A, week 4" cured />);
    expect(screen.getByText("Shelf A, week 4")).toBeInTheDocument();
    expect(screen.getByText("Cured")).toBeInTheDocument();
    rerender(<PourbenchCureRow cure="Shelf B, week 1" cured={false} />);
    expect(screen.getByText("Shelf B, week 1")).toBeInTheDocument();
    expect(screen.getByText("Not cured")).toBeInTheDocument();
  });
});
