import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { OrchardRowAssignmentRow, OrchardBasketSizeRow, OrchardPunnetRow, OrchardJamBatchRow, OrchardCiderPressRow, OrchardHoneyJarRow, OrchardEggBoxRow, OrchardTractorRideRow, OrchardFrostWatchRow, OrchardPickLimitRow, OrchardGiftBoxRow, OrchardWellyLoanRow } from "../src";

describe("orchard rows", () => {
  it("OrchardRowAssignmentRow says Open or Closed", () => {
    const { rerender } = render(<OrchardRowAssignmentRow row="Row 4, Bramley" isOpen />);
    expect(screen.getByText("Row 4, Bramley")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    rerender(<OrchardRowAssignmentRow row="Row 7, Cox" isOpen={false} />);
    expect(screen.getByText("Row 7, Cox")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("OrchardBasketSizeRow says Provided or Not provided", () => {
    const { rerender } = render(<OrchardBasketSizeRow size="2 kg basket" provided />);
    expect(screen.getByText("2 kg basket")).toBeInTheDocument();
    expect(screen.getByText("Provided")).toBeInTheDocument();
    rerender(<OrchardBasketSizeRow size="5 kg basket" provided={false} />);
    expect(screen.getByText("5 kg basket")).toBeInTheDocument();
    expect(screen.getByText("Not provided")).toBeInTheDocument();
  });
  it("OrchardPunnetRow says Picked or Not picked", () => {
    const { rerender } = render(<OrchardPunnetRow punnets="4 punnets" picked />);
    expect(screen.getByText("4 punnets")).toBeInTheDocument();
    expect(screen.getByText("Picked")).toBeInTheDocument();
    rerender(<OrchardPunnetRow punnets="6 punnets" picked={false} />);
    expect(screen.getByText("6 punnets")).toBeInTheDocument();
    expect(screen.getByText("Not picked")).toBeInTheDocument();
  });
  it("OrchardJamBatchRow says Jarred or Not jarred", () => {
    const { rerender } = render(<OrchardJamBatchRow batch="Plum, batch 12" jarred />);
    expect(screen.getByText("Plum, batch 12")).toBeInTheDocument();
    expect(screen.getByText("Jarred")).toBeInTheDocument();
    rerender(<OrchardJamBatchRow batch="Damson, batch 13" jarred={false} />);
    expect(screen.getByText("Damson, batch 13")).toBeInTheDocument();
    expect(screen.getByText("Not jarred")).toBeInTheDocument();
  });
  it("OrchardCiderPressRow says Pressed or Not pressed", () => {
    const { rerender } = render(<OrchardCiderPressRow day="Sat 14 Oct" pressed />);
    expect(screen.getByText("Sat 14 Oct")).toBeInTheDocument();
    expect(screen.getByText("Pressed")).toBeInTheDocument();
    rerender(<OrchardCiderPressRow day="Sat 21 Oct" pressed={false} />);
    expect(screen.getByText("Sat 21 Oct")).toBeInTheDocument();
    expect(screen.getByText("Not pressed")).toBeInTheDocument();
  });
  it("OrchardHoneyJarRow says Available or Sold out", () => {
    const { rerender } = render(<OrchardHoneyJarRow jar="340 g jar" available />);
    expect(screen.getByText("340 g jar")).toBeInTheDocument();
    expect(screen.getByText("Available")).toBeInTheDocument();
    rerender(<OrchardHoneyJarRow jar="680 g jar" available={false} />);
    expect(screen.getByText("680 g jar")).toBeInTheDocument();
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
  it("OrchardEggBoxRow says Stocked or Out of stock", () => {
    const { rerender } = render(<OrchardEggBoxRow box="Half dozen" stocked />);
    expect(screen.getByText("Half dozen")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<OrchardEggBoxRow box="Dozen" stocked={false} />);
    expect(screen.getByText("Dozen")).toBeInTheDocument();
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
  });
  it("OrchardTractorRideRow says Running or Not running", () => {
    const { rerender } = render(<OrchardTractorRideRow time="11:30" running />);
    expect(screen.getByText("11:30")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    rerender(<OrchardTractorRideRow time="14:00" running={false} />);
    expect(screen.getByText("14:00")).toBeInTheDocument();
    expect(screen.getByText("Not running")).toBeInTheDocument();
  });
  it("OrchardFrostWatchRow says Clear or Frost warning", () => {
    const { rerender } = render(<OrchardFrostWatchRow frost={false} note="Tonight" />);
    expect(screen.getByText("Tonight")).toBeInTheDocument();
    expect(screen.getByText("Clear")).toBeInTheDocument();
    rerender(<OrchardFrostWatchRow frost />);
    expect(screen.getByText("Overnight")).toBeInTheDocument();
    expect(screen.getByText("Frost warning")).toBeInTheDocument();
  });
  it("OrchardPickLimitRow says Over limit or Within limit", () => {
    const { rerender } = render(<OrchardPickLimitRow limit="5 kg each" over />);
    expect(screen.getByText("5 kg each")).toBeInTheDocument();
    expect(screen.getByText("Over limit")).toBeInTheDocument();
    rerender(<OrchardPickLimitRow limit="5 kg each" over={false} />);
    expect(screen.getByText("5 kg each")).toBeInTheDocument();
    expect(screen.getByText("Within limit")).toBeInTheDocument();
  });
  it("OrchardGiftBoxRow says Wrapped or Not wrapped", () => {
    const { rerender } = render(<OrchardGiftBoxRow box="Apple and cider" wrapped />);
    expect(screen.getByText("Apple and cider")).toBeInTheDocument();
    expect(screen.getByText("Wrapped")).toBeInTheDocument();
    rerender(<OrchardGiftBoxRow box="Jam trio" wrapped={false} />);
    expect(screen.getByText("Jam trio")).toBeInTheDocument();
    expect(screen.getByText("Not wrapped")).toBeInTheDocument();
  });
  it("OrchardWellyLoanRow says Lent or Returned", () => {
    const { rerender } = render(<OrchardWellyLoanRow boots="Size 8" lent />);
    expect(screen.getByText("Size 8")).toBeInTheDocument();
    expect(screen.getByText("Lent")).toBeInTheDocument();
    rerender(<OrchardWellyLoanRow boots="Size 5" lent={false} />);
    expect(screen.getByText("Size 5")).toBeInTheDocument();
    expect(screen.getByText("Returned")).toBeInTheDocument();
  });
});
