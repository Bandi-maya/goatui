import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MountMatCutRow, MountGlassOrderRow, MountBackingBoardRow, MountHangingWireRow, MountMouldingRow, MountSpineSewnRow, MountSignatureFoldRow, MountCoverClothRow, MountFoilStampRow, MountPaperGrainRow, MountBookPressRow, MountFramingProofRow } from "../src";

describe("mount rows", () => {
  it("MountMatCutRow says Cut or Not cut", () => {
    const { rerender } = render(<MountMatCutRow mat="Ivory, 5 cm border" cut />);
    expect(screen.getByText("Ivory, 5 cm border")).toBeInTheDocument();
    expect(screen.getByText("Cut")).toBeInTheDocument();
    rerender(<MountMatCutRow mat="Charcoal, 4 cm border" cut={false} />);
    expect(screen.getByText("Charcoal, 4 cm border")).toBeInTheDocument();
    expect(screen.getByText("Not cut")).toBeInTheDocument();
  });
  it("MountGlassOrderRow says Ordered or Not ordered", () => {
    const { rerender } = render(<MountGlassOrderRow glass="Museum glass" ordered />);
    expect(screen.getByText("Museum glass")).toBeInTheDocument();
    expect(screen.getByText("Ordered")).toBeInTheDocument();
    rerender(<MountGlassOrderRow glass="Clear glass" ordered={false} />);
    expect(screen.getByText("Clear glass")).toBeInTheDocument();
    expect(screen.getByText("Not ordered")).toBeInTheDocument();
  });
  it("MountBackingBoardRow says Fitted or Not fitted", () => {
    const { rerender } = render(<MountBackingBoardRow board="Acid-free board" fitted />);
    expect(screen.getByText("Acid-free board")).toBeInTheDocument();
    expect(screen.getByText("Fitted")).toBeInTheDocument();
    rerender(<MountBackingBoardRow board="Foam board" fitted={false} />);
    expect(screen.getByText("Foam board")).toBeInTheDocument();
    expect(screen.getByText("Not fitted")).toBeInTheDocument();
  });
  it("MountHangingWireRow says Attached or Not attached", () => {
    const { rerender } = render(<MountHangingWireRow wire="Steel wire" attached />);
    expect(screen.getByText("Steel wire")).toBeInTheDocument();
    expect(screen.getByText("Attached")).toBeInTheDocument();
    rerender(<MountHangingWireRow wire="Cord" attached={false} />);
    expect(screen.getByText("Cord")).toBeInTheDocument();
    expect(screen.getByText("Not attached")).toBeInTheDocument();
  });
  it("MountMouldingRow says Chosen or Not chosen", () => {
    const { rerender } = render(<MountMouldingRow moulding="Oak, 30 mm" chosen />);
    expect(screen.getByText("Oak, 30 mm")).toBeInTheDocument();
    expect(screen.getByText("Chosen")).toBeInTheDocument();
    rerender(<MountMouldingRow moulding="Black ash, 20 mm" chosen={false} />);
    expect(screen.getByText("Black ash, 20 mm")).toBeInTheDocument();
    expect(screen.getByText("Not chosen")).toBeInTheDocument();
  });
  it("MountSpineSewnRow says Sewn or Not sewn", () => {
    const { rerender } = render(<MountSpineSewnRow spine="Rounded spine" sewn />);
    expect(screen.getByText("Rounded spine")).toBeInTheDocument();
    expect(screen.getByText("Sewn")).toBeInTheDocument();
    rerender(<MountSpineSewnRow spine="Flat spine" sewn={false} />);
    expect(screen.getByText("Flat spine")).toBeInTheDocument();
    expect(screen.getByText("Not sewn")).toBeInTheDocument();
  });
  it("MountSignatureFoldRow says Folded or Not folded", () => {
    const { rerender } = render(<MountSignatureFoldRow signature="Signature 3 of 12" folded />);
    expect(screen.getByText("Signature 3 of 12")).toBeInTheDocument();
    expect(screen.getByText("Folded")).toBeInTheDocument();
    rerender(<MountSignatureFoldRow signature="Signature 4 of 12" folded={false} />);
    expect(screen.getByText("Signature 4 of 12")).toBeInTheDocument();
    expect(screen.getByText("Not folded")).toBeInTheDocument();
  });
  it("MountCoverClothRow says Applied or Not applied", () => {
    const { rerender } = render(<MountCoverClothRow cloth="Green linen" applied />);
    expect(screen.getByText("Green linen")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<MountCoverClothRow cloth="Navy buckram" applied={false} />);
    expect(screen.getByText("Navy buckram")).toBeInTheDocument();
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("MountFoilStampRow says Stamped or Not stamped", () => {
    const { rerender } = render(<MountFoilStampRow foil="Gold title" stamped />);
    expect(screen.getByText("Gold title")).toBeInTheDocument();
    expect(screen.getByText("Stamped")).toBeInTheDocument();
    rerender(<MountFoilStampRow foil="Silver crest" stamped={false} />);
    expect(screen.getByText("Silver crest")).toBeInTheDocument();
    expect(screen.getByText("Not stamped")).toBeInTheDocument();
  });
  it("MountPaperGrainRow says Checked or Not checked", () => {
    const { rerender } = render(<MountPaperGrainRow paper="120 gsm cream" checked />);
    expect(screen.getByText("120 gsm cream")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<MountPaperGrainRow paper="90 gsm white" checked={false} />);
    expect(screen.getByText("90 gsm white")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("MountBookPressRow says Pressed or Not pressed", () => {
    const { rerender } = render(<MountBookPressRow book="Field notes" pressed />);
    expect(screen.getByText("Field notes")).toBeInTheDocument();
    expect(screen.getByText("Pressed")).toBeInTheDocument();
    rerender(<MountBookPressRow book="Recipe album" pressed={false} />);
    expect(screen.getByText("Recipe album")).toBeInTheDocument();
    expect(screen.getByText("Not pressed")).toBeInTheDocument();
  });
  it("MountFramingProofRow says Approved or Not approved", () => {
    const { rerender } = render(<MountFramingProofRow frame="Frame A" approved />);
    expect(screen.getByText("Frame A")).toBeInTheDocument();
    expect(screen.getByText("Approved")).toBeInTheDocument();
    rerender(<MountFramingProofRow frame="Frame B" approved={false} />);
    expect(screen.getByText("Frame B")).toBeInTheDocument();
    expect(screen.getByText("Not approved")).toBeInTheDocument();
  });
});
