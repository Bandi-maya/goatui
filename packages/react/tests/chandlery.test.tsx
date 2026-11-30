import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ChandleryTallowVatRow, ChandleryDippingFrameRow, ChandleryCandleMouldRow, ChandleryRushlightRow, ChandlerySnufferRow, ChandleryWickTrimmerRow, ChandleryTaperBoxRow, ChandleryBeeswaxBlockRow, ChandlerySconceRow, ChandlerySkimmerRow, ChandlerySettlingPanRow, ChandleryDipTallyRow } from "../src";

describe("chandlery rows", () => {
  it("ChandleryTallowVatRow says Rendered or Raw", () => {
    const { rerender } = render(<ChandleryTallowVatRow vat="Vat by the fire" rendered />);
    expect(screen.getByText("Vat by the fire")).toBeInTheDocument();
    expect(screen.getByText("Rendered")).toBeInTheDocument();
    rerender(<ChandleryTallowVatRow vat="Vat at the bench" rendered={false} />);
    expect(screen.getByText("Vat at the bench")).toBeInTheDocument();
    expect(screen.getByText("Raw")).toBeInTheDocument();
  });
  it("ChandleryDippingFrameRow says Loaded or Bare", () => {
    const { rerender } = render(<ChandleryDippingFrameRow frame="Frame over the dipping trough" loaded />);
    expect(screen.getByText("Frame over the dipping trough")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<ChandleryDippingFrameRow frame="Frame on the wall peg" loaded={false} />);
    expect(screen.getByText("Frame on the wall peg")).toBeInTheDocument();
    expect(screen.getByText("Bare")).toBeInTheDocument();
  });
  it("ChandleryCandleMouldRow says Poured or Empty", () => {
    const { rerender } = render(<ChandleryCandleMouldRow mould="Mould on the pouring board" poured />);
    expect(screen.getByText("Mould on the pouring board")).toBeInTheDocument();
    expect(screen.getByText("Poured")).toBeInTheDocument();
    rerender(<ChandleryCandleMouldRow mould="Mould in the rack" poured={false} />);
    expect(screen.getByText("Mould in the rack")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("ChandleryRushlightRow says Peeled or Whole", () => {
    const { rerender } = render(<ChandleryRushlightRow rushlight="Rushlight by the dipping pan" peeled />);
    expect(screen.getByText("Rushlight by the dipping pan")).toBeInTheDocument();
    expect(screen.getByText("Peeled")).toBeInTheDocument();
    rerender(<ChandleryRushlightRow rushlight="Rushlight on the bundle" peeled={false} />);
    expect(screen.getByText("Rushlight on the bundle")).toBeInTheDocument();
    expect(screen.getByText("Whole")).toBeInTheDocument();
  });
  it("ChandlerySnufferRow says Clean or Sooty", () => {
    const { rerender } = render(<ChandlerySnufferRow snuffer="Snuffer on the mantel" clean />);
    expect(screen.getByText("Snuffer on the mantel")).toBeInTheDocument();
    expect(screen.getByText("Clean")).toBeInTheDocument();
    rerender(<ChandlerySnufferRow snuffer="Snuffer by the hearth" clean={false} />);
    expect(screen.getByText("Snuffer by the hearth")).toBeInTheDocument();
    expect(screen.getByText("Sooty")).toBeInTheDocument();
  });
  it("ChandleryWickTrimmerRow says Sharp or Blunt", () => {
    const { rerender } = render(<ChandleryWickTrimmerRow trimmer="Trimmer on the bench hook" sharp />);
    expect(screen.getByText("Trimmer on the bench hook")).toBeInTheDocument();
    expect(screen.getByText("Sharp")).toBeInTheDocument();
    rerender(<ChandleryWickTrimmerRow trimmer="Trimmer in the apron pocket" sharp={false} />);
    expect(screen.getByText("Trimmer in the apron pocket")).toBeInTheDocument();
    expect(screen.getByText("Blunt")).toBeInTheDocument();
  });
  it("ChandleryTaperBoxRow says Full or Spent", () => {
    const { rerender } = render(<ChandleryTaperBoxRow box="Box on the counter shelf" full />);
    expect(screen.getByText("Box on the counter shelf")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
    rerender(<ChandleryTaperBoxRow box="Box behind the door" full={false} />);
    expect(screen.getByText("Box behind the door")).toBeInTheDocument();
    expect(screen.getByText("Spent")).toBeInTheDocument();
  });
  it("ChandleryBeeswaxBlockRow says Bleached or Natural", () => {
    const { rerender } = render(<ChandleryBeeswaxBlockRow block="Block on the scale pan" bleached />);
    expect(screen.getByText("Block on the scale pan")).toBeInTheDocument();
    expect(screen.getByText("Bleached")).toBeInTheDocument();
    rerender(<ChandleryBeeswaxBlockRow block="Block in the linen wrap" bleached={false} />);
    expect(screen.getByText("Block in the linen wrap")).toBeInTheDocument();
    expect(screen.getByText("Natural")).toBeInTheDocument();
  });
  it("ChandlerySconceRow says Polished or Tarnished", () => {
    const { rerender } = render(<ChandlerySconceRow sconce="Sconce by the shop window" polished />);
    expect(screen.getByText("Sconce by the shop window")).toBeInTheDocument();
    expect(screen.getByText("Polished")).toBeInTheDocument();
    rerender(<ChandlerySconceRow sconce="Sconce above the workbench" polished={false} />);
    expect(screen.getByText("Sconce above the workbench")).toBeInTheDocument();
    expect(screen.getByText("Tarnished")).toBeInTheDocument();
  });
  it("ChandlerySkimmerRow says Bright or Greasy", () => {
    const { rerender } = render(<ChandlerySkimmerRow skimmer="Skimmer on the vat hook" bright />);
    expect(screen.getByText("Skimmer on the vat hook")).toBeInTheDocument();
    expect(screen.getByText("Bright")).toBeInTheDocument();
    rerender(<ChandlerySkimmerRow skimmer="Skimmer in the rinse pail" bright={false} />);
    expect(screen.getByText("Skimmer in the rinse pail")).toBeInTheDocument();
    expect(screen.getByText("Greasy")).toBeInTheDocument();
  });
  it("ChandlerySettlingPanRow says Settled or Cloudy", () => {
    const { rerender } = render(<ChandlerySettlingPanRow pan="Pan on the cool slab" settled />);
    expect(screen.getByText("Pan on the cool slab")).toBeInTheDocument();
    expect(screen.getByText("Settled")).toBeInTheDocument();
    rerender(<ChandlerySettlingPanRow pan="Pan by the rendering fire" settled={false} />);
    expect(screen.getByText("Pan by the rendering fire")).toBeInTheDocument();
    expect(screen.getByText("Cloudy")).toBeInTheDocument();
  });
  it("ChandleryDipTallyRow says Notched or Plain", () => {
    const { rerender } = render(<ChandleryDipTallyRow tally="Tally for the morning dipping" notched />);
    expect(screen.getByText("Tally for the morning dipping")).toBeInTheDocument();
    expect(screen.getByText("Notched")).toBeInTheDocument();
    rerender(<ChandleryDipTallyRow tally="Tally for the evening dipping" notched={false} />);
    expect(screen.getByText("Tally for the evening dipping")).toBeInTheDocument();
    expect(screen.getByText("Plain")).toBeInTheDocument();
  });
});
