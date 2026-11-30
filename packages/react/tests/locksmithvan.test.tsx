import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { LocksmithvanCylinderStockRow, LocksmithvanKeyCutRow, LocksmithvanDrillBitRow, LocksmithvanPartCaseRow, LocksmithvanBatteryPackRow, LocksmithvanJobSheetRow, LocksmithvanHiVisRow, LocksmithvanTorchRow, LocksmithvanFuelLevelRow, LocksmithvanMapPinRow, LocksmithvanSiteSecureRow, LocksmithvanOldLockBinRow } from "../src";

describe("locksmithvan rows", () => {
  it("LocksmithvanCylinderStockRow says Stocked or Short", () => {
    const { rerender } = render(<LocksmithvanCylinderStockRow cylinder="Euro cylinders, 35/35" stocked />);
    expect(screen.getByText("Euro cylinders, 35/35")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<LocksmithvanCylinderStockRow cylinder="Euro cylinders, 40/40" stocked={false} />);
    expect(screen.getByText("Euro cylinders, 40/40")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("LocksmithvanKeyCutRow says Cut or Not cut", () => {
    const { rerender } = render(<LocksmithvanKeyCutRow blank="Blank for the front door" cut />);
    expect(screen.getByText("Blank for the front door")).toBeInTheDocument();
    expect(screen.getByText("Cut")).toBeInTheDocument();
    rerender(<LocksmithvanKeyCutRow blank="Blank for the garage door" cut={false} />);
    expect(screen.getByText("Blank for the garage door")).toBeInTheDocument();
    expect(screen.getByText("Not cut")).toBeInTheDocument();
  });
  it("LocksmithvanDrillBitRow says Packed or Not packed", () => {
    const { rerender } = render(<LocksmithvanDrillBitRow bits="Bits in the red case" packed />);
    expect(screen.getByText("Bits in the red case")).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
    rerender(<LocksmithvanDrillBitRow bits="Bits in the blue case" packed={false} />);
    expect(screen.getByText("Bits in the blue case")).toBeInTheDocument();
    expect(screen.getByText("Not packed")).toBeInTheDocument();
  });
  it("LocksmithvanPartCaseRow says Checked or Not checked", () => {
    const { rerender } = render(<LocksmithvanPartCaseRow parts="Case of hinges" checked />);
    expect(screen.getByText("Case of hinges")).toBeInTheDocument();
    expect(screen.getByText("Checked")).toBeInTheDocument();
    rerender(<LocksmithvanPartCaseRow parts="Case of strike plates" checked={false} />);
    expect(screen.getByText("Case of strike plates")).toBeInTheDocument();
    expect(screen.getByText("Not checked")).toBeInTheDocument();
  });
  it("LocksmithvanBatteryPackRow says Charged or Flat", () => {
    const { rerender } = render(<LocksmithvanBatteryPackRow battery="Pack for the grinder" charged />);
    expect(screen.getByText("Pack for the grinder")).toBeInTheDocument();
    expect(screen.getByText("Charged")).toBeInTheDocument();
    rerender(<LocksmithvanBatteryPackRow battery="Pack for the drill" charged={false} />);
    expect(screen.getByText("Pack for the drill")).toBeInTheDocument();
    expect(screen.getByText("Flat")).toBeInTheDocument();
  });
  it("LocksmithvanJobSheetRow says Printed or Not printed", () => {
    const { rerender } = render(<LocksmithvanJobSheetRow sheet="Sheet for the 10am call" printed />);
    expect(screen.getByText("Sheet for the 10am call")).toBeInTheDocument();
    expect(screen.getByText("Printed")).toBeInTheDocument();
    rerender(<LocksmithvanJobSheetRow sheet="Sheet for the 2pm call" printed={false} />);
    expect(screen.getByText("Sheet for the 2pm call")).toBeInTheDocument();
    expect(screen.getByText("Not printed")).toBeInTheDocument();
  });
  it("LocksmithvanHiVisRow says Worn or Not worn", () => {
    const { rerender } = render(<LocksmithvanHiVisRow vest="Vest for the day driver" worn />);
    expect(screen.getByText("Vest for the day driver")).toBeInTheDocument();
    expect(screen.getByText("Worn")).toBeInTheDocument();
    rerender(<LocksmithvanHiVisRow vest="Vest for the night driver" worn={false} />);
    expect(screen.getByText("Vest for the night driver")).toBeInTheDocument();
    expect(screen.getByText("Not worn")).toBeInTheDocument();
  });
  it("LocksmithvanTorchRow says Working or Faulty", () => {
    const { rerender } = render(<LocksmithvanTorchRow torch="Torch on the dashboard" working />);
    expect(screen.getByText("Torch on the dashboard")).toBeInTheDocument();
    expect(screen.getByText("Working")).toBeInTheDocument();
    rerender(<LocksmithvanTorchRow torch="Torch in the tool bag" working={false} />);
    expect(screen.getByText("Torch in the tool bag")).toBeInTheDocument();
    expect(screen.getByText("Faulty")).toBeInTheDocument();
  });
  it("LocksmithvanFuelLevelRow says Full or Low", () => {
    const { rerender } = render(<LocksmithvanFuelLevelRow tank="Tank of van one" full />);
    expect(screen.getByText("Tank of van one")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
    rerender(<LocksmithvanFuelLevelRow tank="Tank of van two" full={false} />);
    expect(screen.getByText("Tank of van two")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
  it("LocksmithvanMapPinRow says Dropped or Not dropped", () => {
    const { rerender } = render(<LocksmithvanMapPinRow pin="Pin for the north address" dropped />);
    expect(screen.getByText("Pin for the north address")).toBeInTheDocument();
    expect(screen.getByText("Dropped")).toBeInTheDocument();
    rerender(<LocksmithvanMapPinRow pin="Pin for the harbour address" dropped={false} />);
    expect(screen.getByText("Pin for the harbour address")).toBeInTheDocument();
    expect(screen.getByText("Not dropped")).toBeInTheDocument();
  });
  it("LocksmithvanSiteSecureRow says Secured or Open", () => {
    const { rerender } = render(<LocksmithvanSiteSecureRow site="Door of the flat on Mill Lane" secured />);
    expect(screen.getByText("Door of the flat on Mill Lane")).toBeInTheDocument();
    expect(screen.getByText("Secured")).toBeInTheDocument();
    rerender(<LocksmithvanSiteSecureRow site="Door of the shop on Quay Street" secured={false} />);
    expect(screen.getByText("Door of the shop on Quay Street")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
  it("LocksmithvanOldLockBinRow says Emptied or Not emptied", () => {
    const { rerender } = render(<LocksmithvanOldLockBinRow bin="Bin in van one" emptied />);
    expect(screen.getByText("Bin in van one")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<LocksmithvanOldLockBinRow bin="Bin in van two" emptied={false} />);
    expect(screen.getByText("Bin in van two")).toBeInTheDocument();
    expect(screen.getByText("Not emptied")).toBeInTheDocument();
  });
});
