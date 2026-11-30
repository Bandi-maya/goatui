import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CyclecafeBikeParkRow, CyclecafeFloorPumpRow, CyclecafeCleatMatRow, CyclecafeBottleTapRow, CyclecafeBarShelfRow, CyclecafeTeamTableRow, CyclecafeRouteBoardRow, CyclecafeTubeVendRow, CyclecafeJerseyRailRow, CyclecafeChargePortRow, CyclecafeWetTowelRow, CyclecafeClubRideRow } from "../src";

describe("cyclecafe rows", () => {
  it("CyclecafeBikeParkRow says Occupied or Free", () => {
    const { rerender } = render(<CyclecafeBikeParkRow bike="Bike park by the door" occupied />);
    expect(screen.getByText("Bike park by the door")).toBeInTheDocument();
    expect(screen.getByText("Occupied")).toBeInTheDocument();
    rerender(<CyclecafeBikeParkRow bike="Bike park by the window" occupied={false} />);
    expect(screen.getByText("Bike park by the window")).toBeInTheDocument();
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
  it("CyclecafeFloorPumpRow says Working or Faulty", () => {
    const { rerender } = render(<CyclecafeFloorPumpRow pump="Pump at the front rail" working />);
    expect(screen.getByText("Pump at the front rail")).toBeInTheDocument();
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<CyclecafeFloorPumpRow pump="Pump at the side rail" working={false} />);
    expect(screen.getByText("Pump at the side rail")).toBeInTheDocument();
    expect(screen.getByText("Faulty")).toBeInTheDocument();
  });
  it("CyclecafeCleatMatRow says Laid or Not laid", () => {
    const { rerender } = render(<CyclecafeCleatMatRow mat="Mat at the entrance" laid />);
    expect(screen.getByText("Mat at the entrance")).toBeInTheDocument();
    expect(screen.getByText("Laid")).toBeInTheDocument();
    rerender(<CyclecafeCleatMatRow mat="Mat at the terrace" laid={false} />);
    expect(screen.getByText("Mat at the terrace")).toBeInTheDocument();
    expect(screen.getByText("Not laid")).toBeInTheDocument();
  });
  it("CyclecafeBottleTapRow says Running or Off", () => {
    const { rerender } = render(<CyclecafeBottleTapRow tap="Tap at the counter" running />);
    expect(screen.getByText("Tap at the counter")).toBeInTheDocument();
    expect(screen.getByText("Running")).toBeInTheDocument();
    rerender(<CyclecafeBottleTapRow tap="Tap on the terrace" running={false} />);
    expect(screen.getByText("Tap on the terrace")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("CyclecafeBarShelfRow says Stocked or Short", () => {
    const { rerender } = render(<CyclecafeBarShelfRow shelf="Shelf of oat bars" stocked />);
    expect(screen.getByText("Shelf of oat bars")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<CyclecafeBarShelfRow shelf="Shelf of rice cakes" stocked={false} />);
    expect(screen.getByText("Shelf of rice cakes")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("CyclecafeTeamTableRow says Reserved or Free", () => {
    const { rerender } = render(<CyclecafeTeamTableRow table="Long table by the window" reserved />);
    expect(screen.getByText("Long table by the window")).toBeInTheDocument();
    expect(screen.getByText("Reserved")).toBeInTheDocument();
    rerender(<CyclecafeTeamTableRow table="Round table by the door" reserved={false} />);
    expect(screen.getByText("Round table by the door")).toBeInTheDocument();
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
  it("CyclecafeRouteBoardRow says Posted or Not posted", () => {
    const { rerender } = render(<CyclecafeRouteBoardRow board="Board for the Sunday loop" posted />);
    expect(screen.getByText("Board for the Sunday loop")).toBeInTheDocument();
    expect(screen.getByText("Posted")).toBeInTheDocument();
    rerender(<CyclecafeRouteBoardRow board="Board for the hill ride" posted={false} />);
    expect(screen.getByText("Board for the hill ride")).toBeInTheDocument();
    expect(screen.getByText("Not posted")).toBeInTheDocument();
  });
  it("CyclecafeTubeVendRow says Full or Empty", () => {
    const { rerender } = render(<CyclecafeTubeVendRow vend="Machine by the door" full />);
    expect(screen.getByText("Machine by the door")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
    rerender(<CyclecafeTubeVendRow vend="Machine at the back" full={false} />);
    expect(screen.getByText("Machine at the back")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("CyclecafeJerseyRailRow says Hung or Bare", () => {
    const { rerender } = render(<CyclecafeJerseyRailRow rail="Rail of club jerseys" hung />);
    expect(screen.getByText("Rail of club jerseys")).toBeInTheDocument();
    expect(screen.getByText("Hung")).toBeInTheDocument();
    rerender(<CyclecafeJerseyRailRow rail="Rail of cycling caps" hung={false} />);
    expect(screen.getByText("Rail of cycling caps")).toBeInTheDocument();
    expect(screen.getByText("Bare")).toBeInTheDocument();
  });
  it("CyclecafeChargePortRow says Charging or Idle", () => {
    const { rerender } = render(<CyclecafeChargePortRow port="Port at table one" charging />);
    expect(screen.getByText("Port at table one")).toBeInTheDocument();
    expect(screen.getByText("Charging")).toBeInTheDocument();
    rerender(<CyclecafeChargePortRow port="Port at table two" charging={false} />);
    expect(screen.getByText("Port at table two")).toBeInTheDocument();
    expect(screen.getByText("Idle")).toBeInTheDocument();
  });
  it("CyclecafeWetTowelRow says Washed or Not washed", () => {
    const { rerender } = render(<CyclecafeWetTowelRow towels="Towels for the terrace" washed />);
    expect(screen.getByText("Towels for the terrace")).toBeInTheDocument();
    expect(screen.getByText("Washed")).toBeInTheDocument();
    rerender(<CyclecafeWetTowelRow towels="Towels for the bar" washed={false} />);
    expect(screen.getByText("Towels for the bar")).toBeInTheDocument();
    expect(screen.getByText("Not washed")).toBeInTheDocument();
  });
  it("CyclecafeClubRideRow says Leaving or Cancelled", () => {
    const { rerender } = render(<CyclecafeClubRideRow ride="Ride at nine o clock" leaving />);
    expect(screen.getByText("Ride at nine o clock")).toBeInTheDocument();
    expect(screen.getByText("Leaving")).toBeInTheDocument();
    rerender(<CyclecafeClubRideRow ride="Ride at eleven o clock" leaving={false} />);
    expect(screen.getByText("Ride at eleven o clock")).toBeInTheDocument();
    expect(screen.getByText("Cancelled")).toBeInTheDocument();
  });
});
