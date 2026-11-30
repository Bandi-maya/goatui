import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SewingmachineTensionDialRow, SewingmachineBobbinCaseRow, SewingmachineFeedDogsRow, SewingmachineBeltDriveRow, SewingmachineMotorBrushRow, SewingmachineOilPointRow, SewingmachineFootPedalRow, SewingmachinePresserFootRow, SewingmachineStitchSampleRow, SewingmachineCaseTagRow, SewingmachineElasticReelRow, SewingmachineScissorSharpenRow } from "../src";

describe("sewingmachine rows", () => {
  it("SewingmachineTensionDialRow says Tested or Not tested", () => {
    const { rerender } = render(<SewingmachineTensionDialRow dial="Dial on the old Singer" tested />);
    expect(screen.getByText("Dial on the old Singer")).toBeInTheDocument();
    expect(screen.getByText("Tested")).toBeInTheDocument();
    rerender(<SewingmachineTensionDialRow dial="Dial on the Janome" tested={false} />);
    expect(screen.getByText("Dial on the Janome")).toBeInTheDocument();
    expect(screen.getByText("Not tested")).toBeInTheDocument();
  });
  it("SewingmachineBobbinCaseRow says Cleaned or Not cleaned", () => {
    const { rerender } = render(<SewingmachineBobbinCaseRow bobbin="Case from the Bernina" cleaned />);
    expect(screen.getByText("Case from the Bernina")).toBeInTheDocument();
    expect(screen.getByText("Cleaned")).toBeInTheDocument();
    rerender(<SewingmachineBobbinCaseRow bobbin="Case from the Brother" cleaned={false} />);
    expect(screen.getByText("Case from the Brother")).toBeInTheDocument();
    expect(screen.getByText("Not cleaned")).toBeInTheDocument();
  });
  it("SewingmachineFeedDogsRow says Checked or Not checked", () => {
    const { rerender } = render(<SewingmachineFeedDogsRow dogs="Dogs on the Pfaff" checked />);
    expect(screen.getByText("Dogs on the Pfaff")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<SewingmachineFeedDogsRow dogs="Dogs on the Elna" checked={false} />);
    expect(screen.getByText("Dogs on the Elna")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("SewingmachineBeltDriveRow says Replaced or Original", () => {
    const { rerender } = render(<SewingmachineBeltDriveRow belt="Belt on the treadle" replaced />);
    expect(screen.getByText("Belt on the treadle")).toBeInTheDocument();
    expect(screen.getByText("Replaced")).toBeInTheDocument();
    rerender(<SewingmachineBeltDriveRow belt="Belt on the Husqvarna" replaced={false} />);
    expect(screen.getByText("Belt on the Husqvarna")).toBeInTheDocument();
    expect(screen.getByText("Original")).toBeInTheDocument();
  });
  it("SewingmachineMotorBrushRow says Fitted or Worn", () => {
    const { rerender } = render(<SewingmachineMotorBrushRow brushes="Brushes for the Bernette" fitted />);
    expect(screen.getByText("Brushes for the Bernette")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<SewingmachineMotorBrushRow brushes="Brushes for the Toyota" fitted={false} />);
    expect(screen.getByText("Brushes for the Toyota")).toBeInTheDocument();
    expect(screen.getByText("Worn")).toBeInTheDocument();
  });
  it("SewingmachineOilPointRow says Oiled or Not oiled", () => {
    const { rerender } = render(<SewingmachineOilPointRow oil="Points on the Frister" oiled />);
    expect(screen.getByText("Points on the Frister")).toBeInTheDocument();
    expect(screen.getByText("Oiled")).toBeInTheDocument();
    rerender(<SewingmachineOilPointRow oil="Points on the Necchi" oiled={false} />);
    expect(screen.getByText("Points on the Necchi")).toBeInTheDocument();
    expect(screen.getByText("Not oiled")).toBeInTheDocument();
  });
  it("SewingmachineFootPedalRow says Working or Faulty", () => {
    const { rerender } = render(<SewingmachineFootPedalRow pedal="Pedal of the Juki" working />);
    expect(screen.getByText("Pedal of the Juki")).toBeInTheDocument();
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<SewingmachineFootPedalRow pedal="Pedal of the Singer" working={false} />);
    expect(screen.getByText("Pedal of the Singer")).toBeInTheDocument();
    expect(screen.getByText("Faulty")).toBeInTheDocument();
  });
  it("SewingmachinePresserFootRow says Fitted or Missing", () => {
    const { rerender } = render(<SewingmachinePresserFootRow foot="Foot for the zip" fitted />);
    expect(screen.getByText("Foot for the zip")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<SewingmachinePresserFootRow foot="Foot for the walking stitch" fitted={false} />);
    expect(screen.getByText("Foot for the walking stitch")).toBeInTheDocument();
    expect(screen.getByText("Missing")).toBeInTheDocument();
  });
  it("SewingmachineStitchSampleRow says Stitched or Not stitched", () => {
    const { rerender } = render(<SewingmachineStitchSampleRow sample="Sample on cotton" stitched />);
    expect(screen.getByText("Sample on cotton")).toBeInTheDocument();
    expect(screen.getByText("Stitched")).toBeInTheDocument();
    rerender(<SewingmachineStitchSampleRow sample="Sample on denim" stitched={false} />);
    expect(screen.getByText("Sample on denim")).toBeInTheDocument();
    expect(screen.getByText("Not stitched")).toBeInTheDocument();
  });
  it("SewingmachineCaseTagRow says Tagged or Not tagged", () => {
    const { rerender } = render(<SewingmachineCaseTagRow tag="Tag for ticket 88" tagged />);
    expect(screen.getByText("Tag for ticket 88")).toBeInTheDocument();
    expect(screen.getByText("Tagged")).toBeInTheDocument();
    rerender(<SewingmachineCaseTagRow tag="Tag for ticket 89" tagged={false} />);
    expect(screen.getByText("Tag for ticket 89")).toBeInTheDocument();
    expect(screen.getByText("Not tagged")).toBeInTheDocument();
  });
  it("SewingmachineElasticReelRow says Stocked or Short", () => {
    const { rerender } = render(<SewingmachineElasticReelRow elastic="Reel of white elastic" stocked />);
    expect(screen.getByText("Reel of white elastic")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<SewingmachineElasticReelRow elastic="Reel of black elastic" stocked={false} />);
    expect(screen.getByText("Reel of black elastic")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("SewingmachineScissorSharpenRow says Sharpened or Not sharpened", () => {
    const { rerender } = render(<SewingmachineScissorSharpenRow scissors="Shears for the tailor" sharpened />);
    expect(screen.getByText("Shears for the tailor")).toBeInTheDocument();
    expect(screen.getByText("Sharpened")).toBeInTheDocument();
    rerender(<SewingmachineScissorSharpenRow scissors="Shears for the quilter" sharpened={false} />);
    expect(screen.getByText("Shears for the quilter")).toBeInTheDocument();
    expect(screen.getByText("Not sharpened")).toBeInTheDocument();
  });
});
