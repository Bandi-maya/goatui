import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { InkworkColourPaletteRow, InkworkLineWeightRow, InkworkSkinPrepRow, InkworkAftercareBalmRow, InkworkWrapRow, InkworkMachineSetupRow, InkworkGloveChangeRow, InkworkCoverUpRow, InkworkFlashSheetRow, InkworkBreakRow, InkworkBedCoverRow, InkworkShadingStyleRow } from "../src";

describe("inkwork rows", () => {
  it("InkworkColourPaletteRow says Mixed or Not mixed", () => {
    const { rerender } = render(<InkworkColourPaletteRow palette="Blue and grey" mixed />);
    expect(screen.getByText("Blue and grey")).toBeInTheDocument();
    expect(screen.getByText("Mixed")).toBeInTheDocument();
    rerender(<InkworkColourPaletteRow palette="Red and black" mixed={false} />);
    expect(screen.getByText("Red and black")).toBeInTheDocument();
    expect(screen.getByText("Not mixed")).toBeInTheDocument();
  });
  it("InkworkLineWeightRow says Chosen or Not chosen", () => {
    const { rerender } = render(<InkworkLineWeightRow weight="Fine line" chosen />);
    expect(screen.getByText("Fine line")).toBeInTheDocument();
    expect(screen.getByText("Chosen")).toBeInTheDocument();
    rerender(<InkworkLineWeightRow weight="Bold line" chosen={false} />);
    expect(screen.getByText("Bold line")).toBeInTheDocument();
    expect(screen.getByText("Not chosen")).toBeInTheDocument();
  });
  it("InkworkSkinPrepRow says Prepped or Not prepped", () => {
    const { rerender } = render(<InkworkSkinPrepRow area="Inner forearm" prepped />);
    expect(screen.getByText("Inner forearm")).toBeInTheDocument();
    expect(screen.getByText("Prepped")).toBeInTheDocument();
    rerender(<InkworkSkinPrepRow area="Upper arm" prepped={false} />);
    expect(screen.getByText("Upper arm")).toBeInTheDocument();
    expect(screen.getByText("Not prepped")).toBeInTheDocument();
  });
  it("InkworkAftercareBalmRow says Supplied or Not supplied", () => {
    const { rerender } = render(<InkworkAftercareBalmRow balm="Small tub" supplied />);
    expect(screen.getByText("Small tub")).toBeInTheDocument();
    expect(screen.getByText("Supplied")).toBeInTheDocument();
    rerender(<InkworkAftercareBalmRow balm="Travel tube" supplied={false} />);
    expect(screen.getByText("Travel tube")).toBeInTheDocument();
    expect(screen.getByText("Not supplied")).toBeInTheDocument();
  });
  it("InkworkWrapRow says Applied or Not applied", () => {
    const { rerender } = render(<InkworkWrapRow wrap="Clear film" applied />);
    expect(screen.getByText("Clear film")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<InkworkWrapRow wrap="Breathable film" applied={false} />);
    expect(screen.getByText("Breathable film")).toBeInTheDocument();
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("InkworkMachineSetupRow says Set up or Not set up", () => {
    const { rerender } = render(<InkworkMachineSetupRow machine="Rotary machine" setUp />);
    expect(screen.getByText("Rotary machine")).toBeInTheDocument();
    expect(screen.getByText("Set up")).toBeInTheDocument();
    rerender(<InkworkMachineSetupRow machine="Coil machine" setUp={false} />);
    expect(screen.getByText("Coil machine")).toBeInTheDocument();
    expect(screen.getByText("Not set up")).toBeInTheDocument();
  });
  it("InkworkGloveChangeRow says Changed or Not changed", () => {
    const { rerender } = render(<InkworkGloveChangeRow gloves="Nitrile, size M" changed />);
    expect(screen.getByText("Nitrile, size M")).toBeInTheDocument();
    expect(screen.getByText("Changed")).toBeInTheDocument();
    rerender(<InkworkGloveChangeRow gloves="Nitrile, size L" changed={false} />);
    expect(screen.getByText("Nitrile, size L")).toBeInTheDocument();
    expect(screen.getByText("Not changed")).toBeInTheDocument();
  });
  it("InkworkCoverUpRow says Cover-up or New piece", () => {
    const { rerender } = render(<InkworkCoverUpRow piece="Old anchor" coverUp />);
    expect(screen.getByText("Old anchor")).toBeInTheDocument();
    expect(screen.getByText("Cover-up")).toBeInTheDocument();
    rerender(<InkworkCoverUpRow piece="Blank forearm" coverUp={false} />);
    expect(screen.getByText("Blank forearm")).toBeInTheDocument();
    expect(screen.getByText("New piece")).toBeInTheDocument();
  });
  it("InkworkFlashSheetRow says Available or Taken", () => {
    const { rerender } = render(<InkworkFlashSheetRow sheet="Sheet 4, roses" available />);
    expect(screen.getByText("Sheet 4, roses")).toBeInTheDocument();
    expect(screen.getByText("Available")).toBeInTheDocument();
    rerender(<InkworkFlashSheetRow sheet="Sheet 7, birds" available={false} />);
    expect(screen.getByText("Sheet 7, birds")).toBeInTheDocument();
    expect(screen.getByText("Taken")).toBeInTheDocument();
  });
  it("InkworkBreakRow says Taken or Not taken", () => {
    const { rerender } = render(<InkworkBreakRow interval="After 2 hours" taken />);
    expect(screen.getByText("After 2 hours")).toBeInTheDocument();
    expect(screen.getByText("Taken")).toBeInTheDocument();
    rerender(<InkworkBreakRow interval="After 3 hours" taken={false} />);
    expect(screen.getByText("After 3 hours")).toBeInTheDocument();
    expect(screen.getByText("Not taken")).toBeInTheDocument();
  });
  it("InkworkBedCoverRow says Covered or Not covered", () => {
    const { rerender } = render(<InkworkBedCoverRow bed="Bed 1" covered />);
    expect(screen.getByText("Bed 1")).toBeInTheDocument();
    expect(screen.getByText("Covered")).toBeInTheDocument();
    rerender(<InkworkBedCoverRow bed="Bed 2" covered={false} />);
    expect(screen.getByText("Bed 2")).toBeInTheDocument();
    expect(screen.getByText("Not covered")).toBeInTheDocument();
  });
  it("InkworkShadingStyleRow says Planned or Not planned", () => {
    const { rerender } = render(<InkworkShadingStyleRow shading="Dotwork" planned />);
    expect(screen.getByText("Dotwork")).toBeInTheDocument();
    expect(screen.getByText("Planned")).toBeInTheDocument();
    rerender(<InkworkShadingStyleRow shading="Whip shading" planned={false} />);
    expect(screen.getByText("Whip shading")).toBeInTheDocument();
    expect(screen.getByText("Not planned")).toBeInTheDocument();
  });
});
