import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { InkboothStationLightRow, InkboothChairAngleRow, InkboothPedalRow, InkboothClipCordRow, InkboothCartridgeRow, InkboothInkCapRow, InkboothSharpsBinRow, InkboothAutoclaveRow, InkboothSurfaceWipeRow, InkboothSoapRow, InkboothWaterRow, InkboothCloseDownRow } from "../src";

describe("inkbooth rows", () => {
  it("InkboothStationLightRow says Aimed or Not aimed", () => {
    const { rerender } = render(<InkboothStationLightRow lamp="Arm lamp 1" aimed />);
    expect(screen.getByText("Arm lamp 1")).toBeInTheDocument();
    expect(screen.getByText("Aimed")).toBeInTheDocument();
    rerender(<InkboothStationLightRow lamp="Arm lamp 2" aimed={false} />);
    expect(screen.getByText("Arm lamp 2")).toBeInTheDocument();
    expect(screen.getByText("Not aimed")).toBeInTheDocument();
  });
  it("InkboothChairAngleRow says Set or Not set", () => {
    const { rerender } = render(<InkboothChairAngleRow chair="Chair at 45 degrees" set />);
    expect(screen.getByText("Chair at 45 degrees")).toBeInTheDocument();
    expect(screen.getByText("Set")).toBeInTheDocument();
    rerender(<InkboothChairAngleRow chair="Chair flat" set={false} />);
    expect(screen.getByText("Chair flat")).toBeInTheDocument();
    expect(screen.getByText("Not set")).toBeInTheDocument();
  });
  it("InkboothPedalRow says Placed or Not placed", () => {
    const { rerender } = render(<InkboothPedalRow pedal="Pedal left" placed />);
    expect(screen.getByText("Pedal left")).toBeInTheDocument();
    expect(screen.getByText("Placed")).toBeInTheDocument();
    rerender(<InkboothPedalRow pedal="Pedal right" placed={false} />);
    expect(screen.getByText("Pedal right")).toBeInTheDocument();
    expect(screen.getByText("Not placed")).toBeInTheDocument();
  });
  it("InkboothClipCordRow says Clipped or Not clipped", () => {
    const { rerender } = render(<InkboothClipCordRow cord="Cord 1" clipped />);
    expect(screen.getByText("Cord 1")).toBeInTheDocument();
    expect(screen.getByText("Clipped")).toBeInTheDocument();
    rerender(<InkboothClipCordRow cord="Cord 2" clipped={false} />);
    expect(screen.getByText("Cord 2")).toBeInTheDocument();
    expect(screen.getByText("Not clipped")).toBeInTheDocument();
  });
  it("InkboothCartridgeRow says Loaded or Not loaded", () => {
    const { rerender } = render(<InkboothCartridgeRow cartridge="Round liner 7" loaded />);
    expect(screen.getByText("Round liner 7")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<InkboothCartridgeRow cartridge="Magnum 13" loaded={false} />);
    expect(screen.getByText("Magnum 13")).toBeInTheDocument();
    expect(screen.getByText("Not loaded")).toBeInTheDocument();
  });
  it("InkboothInkCapRow says Filled or Not filled", () => {
    const { rerender } = render(<InkboothInkCapRow ink="Black ink cap" filled />);
    expect(screen.getByText("Black ink cap")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<InkboothInkCapRow ink="Grey wash cap" filled={false} />);
    expect(screen.getByText("Grey wash cap")).toBeInTheDocument();
    expect(screen.getByText("Not filled")).toBeInTheDocument();
  });
  it("InkboothSharpsBinRow says Checked or Not checked", () => {
    const { rerender } = render(<InkboothSharpsBinRow bin="Bin A" checked />);
    expect(screen.getByText("Bin A")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<InkboothSharpsBinRow bin="Bin B" checked={false} />);
    expect(screen.getByText("Bin B")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("InkboothAutoclaveRow says Cycled or Not cycled", () => {
    const { rerender } = render(<InkboothAutoclaveRow pouch="Pouch batch 12" cycled />);
    expect(screen.getByText("Pouch batch 12")).toBeInTheDocument();
    expect(screen.getByText("Cycled")).toBeInTheDocument();
    rerender(<InkboothAutoclaveRow pouch="Pouch batch 13" cycled={false} />);
    expect(screen.getByText("Pouch batch 13")).toBeInTheDocument();
    expect(screen.getByText("Not cycled")).toBeInTheDocument();
  });
  it("InkboothSurfaceWipeRow says Wiped or Not wiped", () => {
    const { rerender } = render(<InkboothSurfaceWipeRow surface="Tray surface" wiped />);
    expect(screen.getByText("Tray surface")).toBeInTheDocument();
    expect(screen.getByText("Wiped")).toBeInTheDocument();
    rerender(<InkboothSurfaceWipeRow surface="Armrest" wiped={false} />);
    expect(screen.getByText("Armrest")).toBeInTheDocument();
    expect(screen.getByText("Not wiped")).toBeInTheDocument();
  });
  it("InkboothSoapRow says Stocked or Not stocked", () => {
    const { rerender } = render(<InkboothSoapRow soap="Green soap bottle" stocked />);
    expect(screen.getByText("Green soap bottle")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<InkboothSoapRow soap="Hand soap pump" stocked={false} />);
    expect(screen.getByText("Hand soap pump")).toBeInTheDocument();
    expect(screen.getByText("Not stocked")).toBeInTheDocument();
  });
  it("InkboothWaterRow says Offered or Not offered", () => {
    const { rerender } = render(<InkboothWaterRow water="Still water" offered />);
    expect(screen.getByText("Still water")).toBeInTheDocument();
    expect(screen.getByText("Offered")).toBeInTheDocument();
    rerender(<InkboothWaterRow water="Sparkling water" offered={false} />);
    expect(screen.getByText("Sparkling water")).toBeInTheDocument();
    expect(screen.getByText("Not offered")).toBeInTheDocument();
  });
  it("InkboothCloseDownRow says Closed or Not closed", () => {
    const { rerender } = render(<InkboothCloseDownRow station="Booth 2" closed />);
    expect(screen.getByText("Booth 2")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
    rerender(<InkboothCloseDownRow station="Booth 4" closed={false} />);
    expect(screen.getByText("Booth 4")).toBeInTheDocument();
    expect(screen.getByText("Not closed")).toBeInTheDocument();
  });
});
