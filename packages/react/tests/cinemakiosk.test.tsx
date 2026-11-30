import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { CinemakioskPopcornMachineRow, CinemakioskButterPumpRow, CinemakioskSlushBarrelRow, CinemakioskSyrupLineRow, CinemakioskHotDogRollerRow, CinemakioskStrawBoxRow, CinemakioskSpillKitRow, CinemakioskBinLinerRow, CinemakioskGlassesCrateRow, CinemakioskQueueRopeRow, CinemakioskSaltJarRow, CinemakioskKioskScreenRow } from "../src";

describe("cinemakiosk rows", () => {
  it("CinemakioskPopcornMachineRow says Heated or Cold", () => {
    const { rerender } = render(<CinemakioskPopcornMachineRow popper="Machine in the main foyer" heated />);
    expect(screen.getByText("Machine in the main foyer")).toBeInTheDocument();
    expect(screen.getByText("Heated")).toBeInTheDocument();
    rerender(<CinemakioskPopcornMachineRow popper="Machine in the side foyer" heated={false} />);
    expect(screen.getByText("Machine in the side foyer")).toBeInTheDocument();
    expect(screen.getByText("Cold")).toBeInTheDocument();
  });
  it("CinemakioskButterPumpRow says Primed or Not primed", () => {
    const { rerender } = render(<CinemakioskButterPumpRow butter="Pump at the first counter" primed />);
    expect(screen.getByText("Pump at the first counter")).toBeInTheDocument();
    expect(screen.getByText("Primed")).toBeInTheDocument();
    rerender(<CinemakioskButterPumpRow butter="Pump at the second counter" primed={false} />);
    expect(screen.getByText("Pump at the second counter")).toBeInTheDocument();
    expect(screen.getByText("Not primed")).toBeInTheDocument();
  });
  it("CinemakioskSlushBarrelRow says Frozen or Melted", () => {
    const { rerender } = render(<CinemakioskSlushBarrelRow slush="Barrel of blue raspberry" frozen />);
    expect(screen.getByText("Barrel of blue raspberry")).toBeInTheDocument();
    expect(screen.getByText("Frozen")).toBeInTheDocument();
    rerender(<CinemakioskSlushBarrelRow slush="Barrel of cherry" frozen={false} />);
    expect(screen.getByText("Barrel of cherry")).toBeInTheDocument();
    expect(screen.getByText("Melted")).toBeInTheDocument();
  });
  it("CinemakioskSyrupLineRow says Connected or Disconnected", () => {
    const { rerender } = render(<CinemakioskSyrupLineRow syrup="Line for the cola" connected />);
    expect(screen.getByText("Line for the cola")).toBeInTheDocument();
    expect(screen.getByText("Connected")).toBeInTheDocument();
    rerender(<CinemakioskSyrupLineRow syrup="Line for the lemonade" connected={false} />);
    expect(screen.getByText("Line for the lemonade")).toBeInTheDocument();
    expect(screen.getByText("Disconnected")).toBeInTheDocument();
  });
  it("CinemakioskHotDogRollerRow says Rolling or Off", () => {
    const { rerender } = render(<CinemakioskHotDogRollerRow roller="Roller by the till" rolling />);
    expect(screen.getByText("Roller by the till")).toBeInTheDocument();
    expect(screen.getByText("Rolling")).toBeInTheDocument();
    rerender(<CinemakioskHotDogRollerRow roller="Roller by the stairs" rolling={false} />);
    expect(screen.getByText("Roller by the stairs")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
  });
  it("CinemakioskStrawBoxRow says Stocked or Short", () => {
    const { rerender } = render(<CinemakioskStrawBoxRow straws="Box of paper straws" stocked />);
    expect(screen.getByText("Box of paper straws")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<CinemakioskStrawBoxRow straws="Box of wide straws" stocked={false} />);
    expect(screen.getByText("Box of wide straws")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("CinemakioskSpillKitRow says Ready or Used", () => {
    const { rerender } = render(<CinemakioskSpillKitRow spill="Kit under the counter" ready />);
    expect(screen.getByText("Kit under the counter")).toBeInTheDocument();
    expect(screen.getByText("Ready")).toBeInTheDocument();
    rerender(<CinemakioskSpillKitRow spill="Kit by screen four" ready={false} />);
    expect(screen.getByText("Kit by screen four")).toBeInTheDocument();
    expect(screen.getByText("Used")).toBeInTheDocument();
  });
  it("CinemakioskBinLinerRow says Changed or Not changed", () => {
    const { rerender } = render(<CinemakioskBinLinerRow liner="Liner in the foyer bin" changed />);
    expect(screen.getByText("Liner in the foyer bin")).toBeInTheDocument();
    expect(screen.getByText("Changed")).toBeInTheDocument();
    rerender(<CinemakioskBinLinerRow liner="Liner in the lobby bin" changed={false} />);
    expect(screen.getByText("Liner in the lobby bin")).toBeInTheDocument();
    expect(screen.getByText("Not changed")).toBeInTheDocument();
  });
  it("CinemakioskGlassesCrateRow says Washed or Not washed", () => {
    const { rerender } = render(<CinemakioskGlassesCrateRow glasses="Crate from the late show" washed />);
    expect(screen.getByText("Crate from the late show")).toBeInTheDocument();
    expect(screen.getByText("Washed")).toBeInTheDocument();
    rerender(<CinemakioskGlassesCrateRow glasses="Crate from the matinee" washed={false} />);
    expect(screen.getByText("Crate from the matinee")).toBeInTheDocument();
    expect(screen.getByText("Not washed")).toBeInTheDocument();
  });
  it("CinemakioskQueueRopeRow says Set or Not set", () => {
    const { rerender } = render(<CinemakioskQueueRopeRow rope="Rope for the saturday rush" set />);
    expect(screen.getByText("Rope for the saturday rush")).toBeInTheDocument();
    expect(screen.getByText("Set")).toBeInTheDocument();
    rerender(<CinemakioskQueueRopeRow rope="Rope for the weekday queue" set={false} />);
    expect(screen.getByText("Rope for the weekday queue")).toBeInTheDocument();
    expect(screen.getByText("Not set")).toBeInTheDocument();
  });
  it("CinemakioskSaltJarRow says Filled or Empty", () => {
    const { rerender } = render(<CinemakioskSaltJarRow salt="Jar at the popcorn stand" filled />);
    expect(screen.getByText("Jar at the popcorn stand")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<CinemakioskSaltJarRow salt="Jar at the nacho stand" filled={false} />);
    expect(screen.getByText("Jar at the nacho stand")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("CinemakioskKioskScreenRow says Online or Offline", () => {
    const { rerender } = render(<CinemakioskKioskScreenRow kiosk="Screen by the entrance" online />);
    expect(screen.getByText("Screen by the entrance")).toBeInTheDocument();
    expect(screen.getByText("Online")).toBeInTheDocument();
    rerender(<CinemakioskKioskScreenRow kiosk="Screen by the lift" online={false} />);
    expect(screen.getByText("Screen by the lift")).toBeInTheDocument();
    expect(screen.getByText("Offline")).toBeInTheDocument();
  });
});
