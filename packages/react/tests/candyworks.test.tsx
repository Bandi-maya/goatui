import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CandyworksHairnetRow, CandyworksBoilRow, CandyworksStretchRow, CandyworksStripeRow, CandyworksPackLineRow, CandyworksFlavourVatRow, CandyworksMetalDetectorRow, CandyworksRockLetterRow, CandyworksFloorWashRow, CandyworksPalletRow, CandyworksViewingWindowRow, CandyworksStickLoadRow } from "../src";

describe("candyworks rows", () => {
  it("CandyworksHairnetRow says Worn or Not worn", () => {
    const { rerender } = render(<CandyworksHairnetRow hairnet="Hairnet for guide" worn />);
    expect(screen.getByText("Hairnet for guide")).toBeInTheDocument();
    expect(screen.getByText("Worn")).toBeInTheDocument();
    rerender(<CandyworksHairnetRow hairnet="Hairnet for visitor" worn={false} />);
    expect(screen.getByText("Hairnet for visitor")).toBeInTheDocument();
    expect(screen.getByText("Not worn")).toBeInTheDocument();
  });
  it("CandyworksBoilRow says Boiling or Stopped", () => {
    const { rerender } = render(<CandyworksBoilRow boil="Pan 1 sugar boil" boiling />);
    expect(screen.getByText("Pan 1 sugar boil")).toBeInTheDocument();
    expect(screen.getByText("Boiling")).toBeInTheDocument();
    rerender(<CandyworksBoilRow boil="Pan 2 sugar boil" boiling={false} />);
    expect(screen.getByText("Pan 2 sugar boil")).toBeInTheDocument();
    expect(screen.getByText("Stopped")).toBeInTheDocument();
  });
  it("CandyworksStretchRow says Pulled or Not pulled", () => {
    const { rerender } = render(<CandyworksStretchRow stretch="Peppermint batch" pulled />);
    expect(screen.getByText("Peppermint batch")).toBeInTheDocument();
    expect(screen.getByText("Pulled")).toBeInTheDocument();
    rerender(<CandyworksStretchRow stretch="Aniseed batch" pulled={false} />);
    expect(screen.getByText("Aniseed batch")).toBeInTheDocument();
    expect(screen.getByText("Not pulled")).toBeInTheDocument();
  });
  it("CandyworksStripeRow says Striped or Plain", () => {
    const { rerender } = render(<CandyworksStripeRow stripe="Red and white stripe" striped />);
    expect(screen.getByText("Red and white stripe")).toBeInTheDocument();
    expect(screen.getByText("Striped")).toBeInTheDocument();
    rerender(<CandyworksStripeRow stripe="Plain white" striped={false} />);
    expect(screen.getByText("Plain white")).toBeInTheDocument();
    expect(screen.getByText("Plain")).toBeInTheDocument();
  });
  it("CandyworksPackLineRow says Running or Stopped", () => {
    const { rerender } = render(<CandyworksPackLineRow line="Line 1, small bags" running />);
    expect(screen.getByText("Line 1, small bags")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    rerender(<CandyworksPackLineRow line="Line 2, large tubs" running={false} />);
    expect(screen.getByText("Line 2, large tubs")).toBeInTheDocument();
    expect(screen.getByText("Stopped")).toBeInTheDocument();
  });
  it("CandyworksFlavourVatRow says Full or Empty", () => {
    const { rerender } = render(<CandyworksFlavourVatRow vat="Vat of cherry" full />);
    expect(screen.getByText("Vat of cherry")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
    rerender(<CandyworksFlavourVatRow vat="Vat of lemon" full={false} />);
    expect(screen.getByText("Vat of lemon")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("CandyworksMetalDetectorRow says Passed or Failed", () => {
    const { rerender } = render(<CandyworksMetalDetectorRow detector="Check at 10:00" passed />);
    expect(screen.getByText("Check at 10:00")).toBeInTheDocument();
    expect(screen.getByText("Passed")).toBeInTheDocument();
    rerender(<CandyworksMetalDetectorRow detector="Check at 14:00" passed={false} />);
    expect(screen.getByText("Check at 14:00")).toBeInTheDocument();
    expect(screen.getByText("Failed")).toBeInTheDocument();
  });
  it("CandyworksRockLetterRow says Lettered or Not lettered", () => {
    const { rerender } = render(<CandyworksRockLetterRow lettering="Seaside lettering" lettered />);
    expect(screen.getByText("Seaside lettering")).toBeInTheDocument();
    expect(screen.getByText("Lettered")).toBeInTheDocument();
    rerender(<CandyworksRockLetterRow lettering="Harbour lettering" lettered={false} />);
    expect(screen.getByText("Harbour lettering")).toBeInTheDocument();
    expect(screen.getByText("Not lettered")).toBeInTheDocument();
  });
  it("CandyworksFloorWashRow says Washed or Not washed", () => {
    const { rerender } = render(<CandyworksFloorWashRow floor="Floor of boiling room" washed />);
    expect(screen.getByText("Floor of boiling room")).toBeInTheDocument();
    expect(screen.getByText("Washed")).toBeInTheDocument();
    rerender(<CandyworksFloorWashRow floor="Floor of packing hall" washed={false} />);
    expect(screen.getByText("Floor of packing hall")).toBeInTheDocument();
    expect(screen.getByText("Not washed")).toBeInTheDocument();
  });
  it("CandyworksPalletRow says Stacked or Not stacked", () => {
    const { rerender } = render(<CandyworksPalletRow pallet="Pallet of 48 tubs" stacked />);
    expect(screen.getByText("Pallet of 48 tubs")).toBeInTheDocument();
    expect(screen.getByText("Stacked")).toBeInTheDocument();
    rerender(<CandyworksPalletRow pallet="Pallet of 24 bags" stacked={false} />);
    expect(screen.getByText("Pallet of 24 bags")).toBeInTheDocument();
    expect(screen.getByText("Not stacked")).toBeInTheDocument();
  });
  it("CandyworksViewingWindowRow says Visible or Hidden", () => {
    const { rerender } = render(<CandyworksViewingWindowRow window="Window over the kitchen" visible />);
    expect(screen.getByText("Window over the kitchen")).toBeInTheDocument();
    expect(screen.getByText("Visible")).toBeInTheDocument();
    rerender(<CandyworksViewingWindowRow window="Window over the packing hall" visible={false} />);
    expect(screen.getByText("Window over the packing hall")).toBeInTheDocument();
    expect(screen.getByText("Hidden")).toBeInTheDocument();
  });
  it("CandyworksStickLoadRow says Loaded or Not loaded", () => {
    const { rerender } = render(<CandyworksStickLoadRow sticks="Box of lolly sticks" loaded />);
    expect(screen.getByText("Box of lolly sticks")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<CandyworksStickLoadRow sticks="Box of long sticks" loaded={false} />);
    expect(screen.getByText("Box of long sticks")).toBeInTheDocument();
    expect(screen.getByText("Not loaded")).toBeInTheDocument();
  });
});
