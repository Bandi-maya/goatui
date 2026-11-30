import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BasketweaverReedSoakRow, BasketweaverWillowBundleRow, BasketweaverCaneSpoolRow, BasketweaverBodkinTrayRow, BasketweaverRimHoopRow, BasketweaverStakeBoardRow, BasketweaverDyeVatRow, BasketweaverHandleBlankRow, BasketweaverLidFrameRow, BasketweaverHamperDisplayRow, BasketweaverTwineReelRow, BasketweaverOrderSlipRow } from "../src";

describe("basketweaver rows", () => {
  it("BasketweaverReedSoakRow says Soaked or Dry", () => {
    const { rerender } = render(<BasketweaverReedSoakRow reeds="Bucket of flat reed" soaked />);
    expect(screen.getByText("Bucket of flat reed")).toBeInTheDocument();
    expect(screen.getByText("Soaked")).toBeInTheDocument();
    rerender(<BasketweaverReedSoakRow reeds="Bucket of round reed" soaked={false} />);
    expect(screen.getByText("Bucket of round reed")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
  });
  it("BasketweaverWillowBundleRow says Sorted or Unsorted", () => {
    const { rerender } = render(<BasketweaverWillowBundleRow willow="Bundle of white willow" sorted />);
    expect(screen.getByText("Bundle of white willow")).toBeInTheDocument();
    expect(screen.getByText("Sorted")).toBeInTheDocument();
    rerender(<BasketweaverWillowBundleRow willow="Bundle of buff willow" sorted={false} />);
    expect(screen.getByText("Bundle of buff willow")).toBeInTheDocument();
    expect(screen.getByText("Unsorted")).toBeInTheDocument();
  });
  it("BasketweaverCaneSpoolRow says Wound or Loose", () => {
    const { rerender } = render(<BasketweaverCaneSpoolRow cane="Spool of fine cane" wound />);
    expect(screen.getByText("Spool of fine cane")).toBeInTheDocument();
    expect(screen.getByText("Wound")).toBeInTheDocument();
    rerender(<BasketweaverCaneSpoolRow cane="Spool of wide cane" wound={false} />);
    expect(screen.getByText("Spool of wide cane")).toBeInTheDocument();
    expect(screen.getByText("Loose")).toBeInTheDocument();
  });
  it("BasketweaverBodkinTrayRow says Counted or Not counted", () => {
    const { rerender } = render(<BasketweaverBodkinTrayRow bodkins="Tray at bench one" counted />);
    expect(screen.getByText("Tray at bench one")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<BasketweaverBodkinTrayRow bodkins="Tray at bench two" counted={false} />);
    expect(screen.getByText("Tray at bench two")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("BasketweaverRimHoopRow says Cut or Uncut", () => {
    const { rerender } = render(<BasketweaverRimHoopRow hoop="Hoop for the market basket" cut />);
    expect(screen.getByText("Hoop for the market basket")).toBeInTheDocument();
    expect(screen.getByText("Cut")).toBeInTheDocument();
    rerender(<BasketweaverRimHoopRow hoop="Hoop for the log basket" cut={false} />);
    expect(screen.getByText("Hoop for the log basket")).toBeInTheDocument();
    expect(screen.getByText("Uncut")).toBeInTheDocument();
  });
  it("BasketweaverStakeBoardRow says Set or Not set", () => {
    const { rerender } = render(<BasketweaverStakeBoardRow stakes="Board for the oval base" staked />);
    expect(screen.getByText("Board for the oval base")).toBeInTheDocument();
    expect(screen.getByText("Set")).toBeInTheDocument();
    rerender(<BasketweaverStakeBoardRow stakes="Board for the round base" staked={false} />);
    expect(screen.getByText("Board for the round base")).toBeInTheDocument();
    expect(screen.getByText("Not set")).toBeInTheDocument();
  });
  it("BasketweaverDyeVatRow says Covered or Uncovered", () => {
    const { rerender } = render(<BasketweaverDyeVatRow vat="Vat of walnut dye" covered />);
    expect(screen.getByText("Vat of walnut dye")).toBeInTheDocument();
    expect(screen.getByText("Covered")).toBeInTheDocument();
    rerender(<BasketweaverDyeVatRow vat="Vat of indigo dye" covered={false} />);
    expect(screen.getByText("Vat of indigo dye")).toBeInTheDocument();
    expect(screen.getByText("Uncovered")).toBeInTheDocument();
  });
  it("BasketweaverHandleBlankRow says Shaped or Rough", () => {
    const { rerender } = render(<BasketweaverHandleBlankRow blank="Blank of ash" shaped />);
    expect(screen.getByText("Blank of ash")).toBeInTheDocument();
    expect(screen.getByText("Shaped")).toBeInTheDocument();
    rerender(<BasketweaverHandleBlankRow blank="Blank of oak" shaped={false} />);
    expect(screen.getByText("Blank of oak")).toBeInTheDocument();
    expect(screen.getByText("Rough")).toBeInTheDocument();
  });
  it("BasketweaverLidFrameRow says Stacked or Not stacked", () => {
    const { rerender } = render(<BasketweaverLidFrameRow frame="Frames on the top rack" stacked />);
    expect(screen.getByText("Frames on the top rack")).toBeInTheDocument();
    expect(screen.getByText("Stacked")).toBeInTheDocument();
    rerender(<BasketweaverLidFrameRow frame="Frames on the low rack" stacked={false} />);
    expect(screen.getByText("Frames on the low rack")).toBeInTheDocument();
    expect(screen.getByText("Not stacked")).toBeInTheDocument();
  });
  it("BasketweaverHamperDisplayRow says Displayed or Not displayed", () => {
    const { rerender } = render(<BasketweaverHamperDisplayRow hamper="Hamper by the window" displayed />);
    expect(screen.getByText("Hamper by the window")).toBeInTheDocument();
    expect(screen.getByText("Displayed")).toBeInTheDocument();
    rerender(<BasketweaverHamperDisplayRow hamper="Hamper by the door" displayed={false} />);
    expect(screen.getByText("Hamper by the door")).toBeInTheDocument();
    expect(screen.getByText("Not displayed")).toBeInTheDocument();
  });
  it("BasketweaverTwineReelRow says Full or Empty", () => {
    const { rerender } = render(<BasketweaverTwineReelRow reel="Reel of jute twine" full />);
    expect(screen.getByText("Reel of jute twine")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
    rerender(<BasketweaverTwineReelRow reel="Reel of hemp twine" full={false} />);
    expect(screen.getByText("Reel of hemp twine")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("BasketweaverOrderSlipRow says Filed or Not filed", () => {
    const { rerender } = render(<BasketweaverOrderSlipRow slip="Slip for the large tray" filed />);
    expect(screen.getByText("Slip for the large tray")).toBeInTheDocument();
    expect(screen.getByText("Filed")).toBeInTheDocument();
    rerender(<BasketweaverOrderSlipRow slip="Slip for the small hamper" filed={false} />);
    expect(screen.getByText("Slip for the small hamper")).toBeInTheDocument();
    expect(screen.getByText("Not filed")).toBeInTheDocument();
  });
});
