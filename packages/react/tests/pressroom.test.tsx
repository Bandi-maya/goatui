import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { PressroomNewsprintReelRow, PressroomInkDuctRow, PressroomPlateRackRow, PressroomFolderBladeRow, PressroomProofSheetRow, PressroomWasteBaleRow, PressroomStackerBeltRow, PressroomEditionSlateRow, PressroomVanBayRow, PressroomBundleStrapperRow, PressroomGuardGateRow, PressroomSolventCanRow } from "../src";

describe("pressroom rows", () => {
  it("PressroomNewsprintReelRow says Loaded or Not loaded", () => {
    const { rerender } = render(<PressroomNewsprintReelRow reel="Reel on unit one" loaded />);
    expect(screen.getByText("Reel on unit one")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<PressroomNewsprintReelRow reel="Reel on unit two" loaded={false} />);
    expect(screen.getByText("Reel on unit two")).toBeInTheDocument();
    expect(screen.getByText("Not loaded")).toBeInTheDocument();
  });
  it("PressroomInkDuctRow says Filled or Low", () => {
    const { rerender } = render(<PressroomInkDuctRow duct="Duct of black ink" filled />);
    expect(screen.getByText("Duct of black ink")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<PressroomInkDuctRow duct="Duct of cyan ink" filled={false} />);
    expect(screen.getByText("Duct of cyan ink")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
  it("PressroomPlateRackRow says Racked or Not racked", () => {
    const { rerender } = render(<PressroomPlateRackRow plates="Plates for the front page" racked />);
    expect(screen.getByText("Plates for the front page")).toBeInTheDocument();
    expect(screen.getByText("Racked")).toBeInTheDocument();
    rerender(<PressroomPlateRackRow plates="Plates for the sports pages" racked={false} />);
    expect(screen.getByText("Plates for the sports pages")).toBeInTheDocument();
    expect(screen.getByText("Not racked")).toBeInTheDocument();
  });
  it("PressroomFolderBladeRow says Sharpened or Dull", () => {
    const { rerender } = render(<PressroomFolderBladeRow blade="Blade on the main folder" sharpened />);
    expect(screen.getByText("Blade on the main folder")).toBeInTheDocument();
    expect(screen.getByText("Sharpened")).toBeInTheDocument();
    rerender(<PressroomFolderBladeRow blade="Blade on the spare folder" sharpened={false} />);
    expect(screen.getByText("Blade on the spare folder")).toBeInTheDocument();
    expect(screen.getByText("Dull")).toBeInTheDocument();
  });
  it("PressroomProofSheetRow says Signed off or Pending", () => {
    const { rerender } = render(<PressroomProofSheetRow sheet="Sheet for the front page" signedOff />);
    expect(screen.getByText("Sheet for the front page")).toBeInTheDocument();
    expect(screen.getByText("Signed off")).toBeInTheDocument();
    rerender(<PressroomProofSheetRow sheet="Sheet for the back page" signedOff={false} />);
    expect(screen.getByText("Sheet for the back page")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });
  it("PressroomWasteBaleRow says Recycled or Not recycled", () => {
    const { rerender } = render(<PressroomWasteBaleRow bale="Bale by the loading door" recycled />);
    expect(screen.getByText("Bale by the loading door")).toBeInTheDocument();
    expect(screen.getByText("Recycled")).toBeInTheDocument();
    rerender(<PressroomWasteBaleRow bale="Bale by the reel store" recycled={false} />);
    expect(screen.getByText("Bale by the reel store")).toBeInTheDocument();
    expect(screen.getByText("Not recycled")).toBeInTheDocument();
  });
  it("PressroomStackerBeltRow says Running or Stopped", () => {
    const { rerender } = render(<PressroomStackerBeltRow belt="Belt on line one" running />);
    expect(screen.getByText("Belt on line one")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    rerender(<PressroomStackerBeltRow belt="Belt on line two" running={false} />);
    expect(screen.getByText("Belt on line two")).toBeInTheDocument();
    expect(screen.getByText("Stopped")).toBeInTheDocument();
  });
  it("PressroomEditionSlateRow says Posted or Not posted", () => {
    const { rerender } = render(<PressroomEditionSlateRow slate="Slate for the first edition" posted />);
    expect(screen.getByText("Slate for the first edition")).toBeInTheDocument();
    expect(screen.getByText("Posted")).toBeInTheDocument();
    rerender(<PressroomEditionSlateRow slate="Slate for the late edition" posted={false} />);
    expect(screen.getByText("Slate for the late edition")).toBeInTheDocument();
    expect(screen.getByText("Not posted")).toBeInTheDocument();
  });
  it("PressroomVanBayRow says Docked or Away", () => {
    const { rerender } = render(<PressroomVanBayRow bay="Bay one at the dock" docked />);
    expect(screen.getByText("Bay one at the dock")).toBeInTheDocument();
    expect(screen.getByText("Docked")).toBeInTheDocument();
    rerender(<PressroomVanBayRow bay="Bay two at the dock" docked={false} />);
    expect(screen.getByText("Bay two at the dock")).toBeInTheDocument();
    expect(screen.getByText("Away")).toBeInTheDocument();
  });
  it("PressroomBundleStrapperRow says Strapped or Unstrapped", () => {
    const { rerender } = render(<PressroomBundleStrapperRow strapper="Strapper on the left" strapped />);
    expect(screen.getByText("Strapper on the left")).toBeInTheDocument();
    expect(screen.getByText("Strapped")).toBeInTheDocument();
    rerender(<PressroomBundleStrapperRow strapper="Strapper on the right" strapped={false} />);
    expect(screen.getByText("Strapper on the right")).toBeInTheDocument();
    expect(screen.getByText("Unstrapped")).toBeInTheDocument();
  });
  it("PressroomGuardGateRow says Latched or Unlatched", () => {
    const { rerender } = render(<PressroomGuardGateRow gate="Gate at the first unit" latched />);
    expect(screen.getByText("Gate at the first unit")).toBeInTheDocument();
    expect(screen.getByText("Latched")).toBeInTheDocument();
    rerender(<PressroomGuardGateRow gate="Gate at the last unit" latched={false} />);
    expect(screen.getByText("Gate at the last unit")).toBeInTheDocument();
    expect(screen.getByText("Unlatched")).toBeInTheDocument();
  });
  it("PressroomSolventCanRow says Capped or Uncapped", () => {
    const { rerender } = render(<PressroomSolventCanRow solvent="Can by the wash sink" capped />);
    expect(screen.getByText("Can by the wash sink")).toBeInTheDocument();
    expect(screen.getByText("Capped")).toBeInTheDocument();
    rerender(<PressroomSolventCanRow solvent="Can by the plate bench" capped={false} />);
    expect(screen.getByText("Can by the plate bench")).toBeInTheDocument();
    expect(screen.getByText("Uncapped")).toBeInTheDocument();
  });
});
