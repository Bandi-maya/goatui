import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TackleshopLineSpoolRow, TackleshopHookSharpenRow, TackleshopBaitFridgeRow, TackleshopRodTipRow, TackleshopReelOilRow, TackleshopKnotTieRow, TackleshopSinkerSortRow, TackleshopNetMendRow, TackleshopWaderPatchRow, TackleshopCatchBoardRow, TackleshopLureHangRow, TackleshopFloatTestRow } from "../src";

describe("tackleshop rows", () => {
  it("TackleshopLineSpoolRow says Spooled or Not spooled", () => {
    const { rerender } = render(<TackleshopLineSpoolRow spool="Spool of 10 lb line" spooled />);
    expect(screen.getByText("Spool of 10 lb line")).toBeInTheDocument();
    expect(screen.getByText("Spooled")).toBeInTheDocument();
    rerender(<TackleshopLineSpoolRow spool="Spool of 20 lb line" spooled={false} />);
    expect(screen.getByText("Spool of 20 lb line")).toBeInTheDocument();
    expect(screen.getByText("Not spooled")).toBeInTheDocument();
  });
  it("TackleshopHookSharpenRow says Sharpened or Not sharpened", () => {
    const { rerender } = render(<TackleshopHookSharpenRow hooks="Size 8 hooks" sharpened />);
    expect(screen.getByText("Size 8 hooks")).toBeInTheDocument();
    expect(screen.getByText("Sharpened")).toBeInTheDocument();
    rerender(<TackleshopHookSharpenRow hooks="Size 12 hooks" sharpened={false} />);
    expect(screen.getByText("Size 12 hooks")).toBeInTheDocument();
    expect(screen.getByText("Not sharpened")).toBeInTheDocument();
  });
  it("TackleshopBaitFridgeRow says Chilled or Warm", () => {
    const { rerender } = render(<TackleshopBaitFridgeRow bait="Tub of red worms" chilled />);
    expect(screen.getByText("Tub of red worms")).toBeInTheDocument();
    expect(screen.getByText("Chilled")).toBeInTheDocument();
    rerender(<TackleshopBaitFridgeRow bait="Tub of maggots" chilled={false} />);
    expect(screen.getByText("Tub of maggots")).toBeInTheDocument();
    expect(screen.getByText("Warm")).toBeInTheDocument();
  });
  it("TackleshopRodTipRow says Intact or Cracked", () => {
    const { rerender } = render(<TackleshopRodTipRow tip="Tip of the 9 ft rod" intact />);
    expect(screen.getByText("Tip of the 9 ft rod")).toBeInTheDocument();
    expect(screen.getByText("Intact")).toBeInTheDocument();
    rerender(<TackleshopRodTipRow tip="Tip of the 7 ft rod" intact={false} />);
    expect(screen.getByText("Tip of the 7 ft rod")).toBeInTheDocument();
    expect(screen.getByText("Cracked")).toBeInTheDocument();
  });
  it("TackleshopReelOilRow says Oiled or Not oiled", () => {
    const { rerender } = render(<TackleshopReelOilRow reel="Fixed spool reel" oiled />);
    expect(screen.getByText("Fixed spool reel")).toBeInTheDocument();
    expect(screen.getByText("Oiled")).toBeInTheDocument();
    rerender(<TackleshopReelOilRow reel="Baitcast reel" oiled={false} />);
    expect(screen.getByText("Baitcast reel")).toBeInTheDocument();
    expect(screen.getByText("Not oiled")).toBeInTheDocument();
  });
  it("TackleshopKnotTieRow says Tied or Not tied", () => {
    const { rerender } = render(<TackleshopKnotTieRow knot="Leader knot sample" tied />);
    expect(screen.getByText("Leader knot sample")).toBeInTheDocument();
    expect(screen.getByText("Tied")).toBeInTheDocument();
    rerender(<TackleshopKnotTieRow knot="Loop knot sample" tied={false} />);
    expect(screen.getByText("Loop knot sample")).toBeInTheDocument();
    expect(screen.getByText("Not tied")).toBeInTheDocument();
  });
  it("TackleshopSinkerSortRow says Sorted or Not sorted", () => {
    const { rerender } = render(<TackleshopSinkerSortRow sinkers="Split shot tin" sorted />);
    expect(screen.getByText("Split shot tin")).toBeInTheDocument();
    expect(screen.getByText("Sorted")).toBeInTheDocument();
    rerender(<TackleshopSinkerSortRow sinkers="Bomb weight tin" sorted={false} />);
    expect(screen.getByText("Bomb weight tin")).toBeInTheDocument();
    expect(screen.getByText("Not sorted")).toBeInTheDocument();
  });
  it("TackleshopNetMendRow says Mended or Not mended", () => {
    const { rerender } = render(<TackleshopNetMendRow net="Net with torn mesh" mended />);
    expect(screen.getByText("Net with torn mesh")).toBeInTheDocument();
    expect(screen.getByText("Mended")).toBeInTheDocument();
    rerender(<TackleshopNetMendRow net="Net with bent frame" mended={false} />);
    expect(screen.getByText("Net with bent frame")).toBeInTheDocument();
    expect(screen.getByText("Not mended")).toBeInTheDocument();
  });
  it("TackleshopWaderPatchRow says Patched or Not patched", () => {
    const { rerender } = render(<TackleshopWaderPatchRow waders="Waders, left knee" patched />);
    expect(screen.getByText("Waders, left knee")).toBeInTheDocument();
    expect(screen.getByText("Patched")).toBeInTheDocument();
    rerender(<TackleshopWaderPatchRow waders="Waders, right boot" patched={false} />);
    expect(screen.getByText("Waders, right boot")).toBeInTheDocument();
    expect(screen.getByText("Not patched")).toBeInTheDocument();
  });
  it("TackleshopCatchBoardRow says Posted or Not posted", () => {
    const { rerender } = render(<TackleshopCatchBoardRow board="Catch of the week" posted />);
    expect(screen.getByText("Catch of the week")).toBeInTheDocument();
    expect(screen.getByText("Posted")).toBeInTheDocument();
    rerender(<TackleshopCatchBoardRow board="Catch of the month" posted={false} />);
    expect(screen.getByText("Catch of the month")).toBeInTheDocument();
    expect(screen.getByText("Not posted")).toBeInTheDocument();
  });
  it("TackleshopLureHangRow says Hung or Not hung", () => {
    const { rerender } = render(<TackleshopLureHangRow lure="Spinner on the wall" hung />);
    expect(screen.getByText("Spinner on the wall")).toBeInTheDocument();
    expect(screen.getByText("Hung")).toBeInTheDocument();
    rerender(<TackleshopLureHangRow lure="Crankbait on the wall" hung={false} />);
    expect(screen.getByText("Crankbait on the wall")).toBeInTheDocument();
    expect(screen.getByText("Not hung")).toBeInTheDocument();
  });
  it("TackleshopFloatTestRow says Floats or Sinks", () => {
    const { rerender } = render(<TackleshopFloatTestRow bobber="Quill float" floats />);
    expect(screen.getByText("Quill float")).toBeInTheDocument();
    expect(screen.getByText("Floats")).toBeInTheDocument();
    rerender(<TackleshopFloatTestRow bobber="Foam float" floats={false} />);
    expect(screen.getByText("Foam float")).toBeInTheDocument();
    expect(screen.getByText("Sinks")).toBeInTheDocument();
  });
});
