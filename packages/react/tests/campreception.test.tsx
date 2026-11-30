import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CampreceptionPitchMapRow, CampreceptionGateBarrierRow, CampreceptionGasBottleRow, CampreceptionRecyclingBriefRow, CampreceptionWasteDumpRow, CampreceptionMapCopyRow, CampreceptionEmergencyPointRow, CampreceptionIceFreezerRow, CampreceptionLightsOutRow, CampreceptionToiletBlockRow, CampreceptionGateCodeRow, CampreceptionNightWardenRow } from "../src";

describe("campreception rows", () => {
  it("CampreceptionPitchMapRow says Marked or Not marked", () => {
    const { rerender } = render(<CampreceptionPitchMapRow pitch="Map for pitch 14" marked />);
    expect(screen.getByText("Map for pitch 14")).toBeInTheDocument();
    expect(screen.getByText("Marked")).toBeInTheDocument();
    rerender(<CampreceptionPitchMapRow pitch="Map for pitch 22" marked={false} />);
    expect(screen.getByText("Map for pitch 22")).toBeInTheDocument();
    expect(screen.getByText("Not marked")).toBeInTheDocument();
  });
  it("CampreceptionGateBarrierRow says Raised or Lowered", () => {
    const { rerender } = render(<CampreceptionGateBarrierRow barrier="Barrier at the north gate" raised />);
    expect(screen.getByText("Barrier at the north gate")).toBeInTheDocument();
    expect(screen.getByText("Raised")).toBeInTheDocument();
    rerender(<CampreceptionGateBarrierRow barrier="Barrier at the lake gate" raised={false} />);
    expect(screen.getByText("Barrier at the lake gate")).toBeInTheDocument();
    expect(screen.getByText("Lowered")).toBeInTheDocument();
  });
  it("CampreceptionGasBottleRow says Swapped or Not swapped", () => {
    const { rerender } = render(<CampreceptionGasBottleRow gas="Bottle of propane" swapped />);
    expect(screen.getByText("Bottle of propane")).toBeInTheDocument();
    expect(screen.getByText("Swapped")).toBeInTheDocument();
    rerender(<CampreceptionGasBottleRow gas="Bottle of butane" swapped={false} />);
    expect(screen.getByText("Bottle of butane")).toBeInTheDocument();
    expect(screen.getByText("Not swapped")).toBeInTheDocument();
  });
  it("CampreceptionRecyclingBriefRow says Briefed or Not briefed", () => {
    const { rerender } = render(<CampreceptionRecyclingBriefRow recycling="Glass and cans bay" briefed />);
    expect(screen.getByText("Glass and cans bay")).toBeInTheDocument();
    expect(screen.getByText("Briefed")).toBeInTheDocument();
    rerender(<CampreceptionRecyclingBriefRow recycling="Paper and card bay" briefed={false} />);
    expect(screen.getByText("Paper and card bay")).toBeInTheDocument();
    expect(screen.getByText("Not briefed")).toBeInTheDocument();
  });
  it("CampreceptionWasteDumpRow says Open or Closed", () => {
    const { rerender } = render(<CampreceptionWasteDumpRow dump="Waste point by the entrance" open />);
    expect(screen.getByText("Waste point by the entrance")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    rerender(<CampreceptionWasteDumpRow dump="Waste point by the field" open={false} />);
    expect(screen.getByText("Waste point by the field")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
  });
  it("CampreceptionMapCopyRow says Given or Not given", () => {
    const { rerender } = render(<CampreceptionMapCopyRow sitemap="Paper site map" given />);
    expect(screen.getByText("Paper site map")).toBeInTheDocument();
    expect(screen.getByText("Given")).toBeInTheDocument();
    rerender(<CampreceptionMapCopyRow sitemap="Large print site map" given={false} />);
    expect(screen.getByText("Large print site map")).toBeInTheDocument();
    expect(screen.getByText("Not given")).toBeInTheDocument();
  });
  it("CampreceptionEmergencyPointRow says Shown or Not shown", () => {
    const { rerender } = render(<CampreceptionEmergencyPointRow point="Point by the shop" shown />);
    expect(screen.getByText("Point by the shop")).toBeInTheDocument();
    expect(screen.getByText("Shown")).toBeInTheDocument();
    rerender(<CampreceptionEmergencyPointRow point="Point by the lake" shown={false} />);
    expect(screen.getByText("Point by the lake")).toBeInTheDocument();
    expect(screen.getByText("Not shown")).toBeInTheDocument();
  });
  it("CampreceptionIceFreezerRow says Frozen or Thawed", () => {
    const { rerender } = render(<CampreceptionIceFreezerRow ice="Tray of ice packs" frozen />);
    expect(screen.getByText("Tray of ice packs")).toBeInTheDocument();
    expect(screen.getByText("Frozen")).toBeInTheDocument();
    rerender(<CampreceptionIceFreezerRow ice="Bag of ice packs" frozen={false} />);
    expect(screen.getByText("Bag of ice packs")).toBeInTheDocument();
    expect(screen.getByText("Thawed")).toBeInTheDocument();
  });
  it("CampreceptionLightsOutRow says On or Off", () => {
    const { rerender } = render(<CampreceptionLightsOutRow lamps="Lamps on the main path" lit />);
    expect(screen.getByText("Lamps on the main path")).toBeInTheDocument();
    expect(screen.getByText("On")).toBeInTheDocument();
    rerender(<CampreceptionLightsOutRow lamps="Lamps on the field path" lit={false} />);
    expect(screen.getByText("Lamps on the field path")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("CampreceptionToiletBlockRow says Cleaned or Not cleaned", () => {
    const { rerender } = render(<CampreceptionToiletBlockRow block="Block A, 09:00 round" cleaned />);
    expect(screen.getByText("Block A, 09:00 round")).toBeInTheDocument();
    expect(screen.getByText("Cleaned")).toBeInTheDocument();
    rerender(<CampreceptionToiletBlockRow block="Block B, 09:30 round" cleaned={false} />);
    expect(screen.getByText("Block B, 09:30 round")).toBeInTheDocument();
    expect(screen.getByText("Not cleaned")).toBeInTheDocument();
  });
  it("CampreceptionGateCodeRow says Changed or Not changed", () => {
    const { rerender } = render(<CampreceptionGateCodeRow gatecode="Code for Saturday" changed />);
    expect(screen.getByText("Code for Saturday")).toBeInTheDocument();
    expect(screen.getByText("Changed")).toBeInTheDocument();
    rerender(<CampreceptionGateCodeRow gatecode="Code for Sunday" changed={false} />);
    expect(screen.getByText("Code for Sunday")).toBeInTheDocument();
    expect(screen.getByText("Not changed")).toBeInTheDocument();
  });
  it("CampreceptionNightWardenRow says On duty or Off duty", () => {
    const { rerender } = render(<CampreceptionNightWardenRow warden="Warden for tonight" onDuty />);
    expect(screen.getByText("Warden for tonight")).toBeInTheDocument();
    expect(screen.getByText("On duty")).toBeInTheDocument();
    rerender(<CampreceptionNightWardenRow warden="Warden for tomorrow" onDuty={false} />);
    expect(screen.getByText("Warden for tomorrow")).toBeInTheDocument();
    expect(screen.getByText("Off duty")).toBeInTheDocument();
  });
});
