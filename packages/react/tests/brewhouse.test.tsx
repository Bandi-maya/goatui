import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BrewhouseMaltSackRow, BrewhouseMashTunRow, BrewhouseAirlockRow, BrewhouseYeastFridgeRow, BrewhouseHopFreezerRow, BrewhouseCaskStillageRow, BrewhouseBottleLabelRow, BrewhouseCrownCapperRow, BrewhouseCoolingCoilRow, BrewhouseBrewLogbookRow, BrewhouseSpentGrainBinRow, BrewhouseCellarFloorRow } from "../src";

describe("brewhouse rows", () => {
  it("BrewhouseMaltSackRow says Milled or Whole", () => {
    const { rerender } = render(<BrewhouseMaltSackRow malt="Sack of pale malt" milled />);
    expect(screen.getByText("Sack of pale malt")).toBeInTheDocument();
    expect(screen.getByText("Milled")).toBeInTheDocument();
    rerender(<BrewhouseMaltSackRow malt="Sack of crystal malt" milled={false} />);
    expect(screen.getByText("Sack of crystal malt")).toBeInTheDocument();
    expect(screen.getByText("Whole")).toBeInTheDocument();
  });
  it("BrewhouseMashTunRow says Cleaned or Not cleaned", () => {
    const { rerender } = render(<BrewhouseMashTunRow tun="Tun in the main room" cleaned />);
    expect(screen.getByText("Tun in the main room")).toBeInTheDocument();
    expect(screen.getByText("Cleaned")).toBeInTheDocument();
    rerender(<BrewhouseMashTunRow tun="Tun in the pilot room" cleaned={false} />);
    expect(screen.getByText("Tun in the pilot room")).toBeInTheDocument();
    expect(screen.getByText("Not cleaned")).toBeInTheDocument();
  });
  it("BrewhouseAirlockRow says Bubbling or Still", () => {
    const { rerender } = render(<BrewhouseAirlockRow airlock="Airlock on vessel one" bubbling />);
    expect(screen.getByText("Airlock on vessel one")).toBeInTheDocument();
    expect(screen.getByText("Bubbling")).toBeInTheDocument();
    rerender(<BrewhouseAirlockRow airlock="Airlock on vessel two" bubbling={false} />);
    expect(screen.getByText("Airlock on vessel two")).toBeInTheDocument();
    expect(screen.getByText("Still")).toBeInTheDocument();
  });
  it("BrewhouseYeastFridgeRow says Cold or Warm", () => {
    const { rerender } = render(<BrewhouseYeastFridgeRow fridge="Fridge by the office" cold />);
    expect(screen.getByText("Fridge by the office")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toBeInTheDocument();
    rerender(<BrewhouseYeastFridgeRow fridge="Fridge by the cellar" cold={false} />);
    expect(screen.getByText("Fridge by the cellar")).toBeInTheDocument();
    expect(screen.getByText("Warm")).toBeInTheDocument();
  });
  it("BrewhouseHopFreezerRow says Frozen or Thawed", () => {
    const { rerender } = render(<BrewhouseHopFreezerRow freezer="Freezer of whole hops" frozen />);
    expect(screen.getByText("Freezer of whole hops")).toBeInTheDocument();
    expect(screen.getByText("Frozen")).toBeInTheDocument();
    rerender(<BrewhouseHopFreezerRow freezer="Freezer of hop pellets" frozen={false} />);
    expect(screen.getByText("Freezer of hop pellets")).toBeInTheDocument();
    expect(screen.getByText("Thawed")).toBeInTheDocument();
  });
  it("BrewhouseCaskStillageRow says Vented or Unvented", () => {
    const { rerender } = render(<BrewhouseCaskStillageRow stillage="Stillage in the cool room" vented />);
    expect(screen.getByText("Stillage in the cool room")).toBeInTheDocument();
    expect(screen.getByText("Vented")).toBeInTheDocument();
    rerender(<BrewhouseCaskStillageRow stillage="Stillage in the side bay" vented={false} />);
    expect(screen.getByText("Stillage in the side bay")).toBeInTheDocument();
    expect(screen.getByText("Unvented")).toBeInTheDocument();
  });
  it("BrewhouseBottleLabelRow says Applied or Not applied", () => {
    const { rerender } = render(<BrewhouseBottleLabelRow design="Label for the pale ale" applied />);
    expect(screen.getByText("Label for the pale ale")).toBeInTheDocument();
    expect(screen.getByText("Applied")).toBeInTheDocument();
    rerender(<BrewhouseBottleLabelRow design="Label for the stout" applied={false} />);
    expect(screen.getByText("Label for the stout")).toBeInTheDocument();
    expect(screen.getByText("Not applied")).toBeInTheDocument();
  });
  it("BrewhouseCrownCapperRow says Loaded or Empty", () => {
    const { rerender } = render(<BrewhouseCrownCapperRow capper="Capper at the bottling line" loaded />);
    expect(screen.getByText("Capper at the bottling line")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<BrewhouseCrownCapperRow capper="Capper at the spare bench" loaded={false} />);
    expect(screen.getByText("Capper at the spare bench")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("BrewhouseCoolingCoilRow says Flushed or Not flushed", () => {
    const { rerender } = render(<BrewhouseCoolingCoilRow coil="Coil on the first kettle" flushed />);
    expect(screen.getByText("Coil on the first kettle")).toBeInTheDocument();
    expect(screen.getByText("Flushed")).toBeInTheDocument();
    rerender(<BrewhouseCoolingCoilRow coil="Coil on the second kettle" flushed={false} />);
    expect(screen.getByText("Coil on the second kettle")).toBeInTheDocument();
    expect(screen.getByText("Not flushed")).toBeInTheDocument();
  });
  it("BrewhouseBrewLogbookRow says Entered or Not entered", () => {
    const { rerender } = render(<BrewhouseBrewLogbookRow logbook="Logbook for batch twelve" entered />);
    expect(screen.getByText("Logbook for batch twelve")).toBeInTheDocument();
    expect(screen.getByText("Entered")).toBeInTheDocument();
    rerender(<BrewhouseBrewLogbookRow logbook="Logbook for batch thirteen" entered={false} />);
    expect(screen.getByText("Logbook for batch thirteen")).toBeInTheDocument();
    expect(screen.getByText("Not entered")).toBeInTheDocument();
  });
  it("BrewhouseSpentGrainBinRow says Collected or Waiting", () => {
    const { rerender } = render(<BrewhouseSpentGrainBinRow bin="Bin by the yard gate" collected />);
    expect(screen.getByText("Bin by the yard gate")).toBeInTheDocument();
    expect(screen.getByText("Collected")).toBeInTheDocument();
    rerender(<BrewhouseSpentGrainBinRow bin="Bin by the mill door" collected={false} />);
    expect(screen.getByText("Bin by the mill door")).toBeInTheDocument();
    expect(screen.getByText("Waiting")).toBeInTheDocument();
  });
  it("BrewhouseCellarFloorRow says Dry or Wet", () => {
    const { rerender } = render(<BrewhouseCellarFloorRow floor="Floor by the cold store" dry />);
    expect(screen.getByText("Floor by the cold store")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
    rerender(<BrewhouseCellarFloorRow floor="Floor by the drain" dry={false} />);
    expect(screen.getByText("Floor by the drain")).toBeInTheDocument();
    expect(screen.getByText("Wet")).toBeInTheDocument();
  });
});
