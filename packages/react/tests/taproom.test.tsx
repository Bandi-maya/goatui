import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { TaproomWristbandRow, TaproomGroupSizeRow, TaproomTourSlotRow, TaproomGuideRow, TaproomBoilerRoomRow, TaproomGlasswareRow, TaproomGrowlerRow, TaproomKegBoardRow, TaproomMerchRow, TaproomWaterStationRow, TaproomDriverRow, TaproomFoodTruckRow } from "../src";

describe("taproom rows", () => {
  it("TaproomWristbandRow says Worn or Not worn", () => {
    const { rerender } = render(<TaproomWristbandRow wristband="Green wristband" worn />);
    expect(screen.getByText("Green wristband")).toBeInTheDocument();
    expect(screen.getByText("Worn")).toBeInTheDocument();
    rerender(<TaproomWristbandRow wristband="Blue wristband" worn={false} />);
    expect(screen.getByText("Blue wristband")).toBeInTheDocument();
    expect(screen.getByText("Not worn")).toBeInTheDocument();
  });
  it("TaproomGroupSizeRow says Counted or Not counted", () => {
    const { rerender } = render(<TaproomGroupSizeRow group="Group of six" counted />);
    expect(screen.getByText("Group of six")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<TaproomGroupSizeRow group="Group of twelve" counted={false} />);
    expect(screen.getByText("Group of twelve")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("TaproomTourSlotRow says Open or Full", () => {
    const { rerender } = render(<TaproomTourSlotRow tourTime="Tour at 13:00" open />);
    expect(screen.getByText("Tour at 13:00")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    rerender(<TaproomTourSlotRow tourTime="Tour at 15:00" open={false} />);
    expect(screen.getByText("Tour at 15:00")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
  });
  it("TaproomGuideRow says Assigned or Unassigned", () => {
    const { rerender } = render(<TaproomGuideRow guide="Guide for first tour" assigned />);
    expect(screen.getByText("Guide for first tour")).toBeInTheDocument();
    expect(screen.getByText("Assigned")).toBeInTheDocument();
    rerender(<TaproomGuideRow guide="Guide for second tour" assigned={false} />);
    expect(screen.getByText("Guide for second tour")).toBeInTheDocument();
    expect(screen.getByText("Unassigned")).toBeInTheDocument();
  });
  it("TaproomBoilerRoomRow says Unlocked or Locked", () => {
    const { rerender } = render(<TaproomBoilerRoomRow room="Boiler room, east door" unlocked />);
    expect(screen.getByText("Boiler room, east door")).toBeInTheDocument();
    expect(screen.getByText("Unlocked")).toBeInTheDocument();
    rerender(<TaproomBoilerRoomRow room="Boiler room, west door" unlocked={false} />);
    expect(screen.getByText("Boiler room, west door")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
  });
  it("TaproomGlasswareRow says Washed or Not washed", () => {
    const { rerender } = render(<TaproomGlasswareRow glassware="Tray of taster glasses" washed />);
    expect(screen.getByText("Tray of taster glasses")).toBeInTheDocument();
    expect(screen.getByText("Washed")).toBeInTheDocument();
    rerender(<TaproomGlasswareRow glassware="Tray of pint glasses" washed={false} />);
    expect(screen.getByText("Tray of pint glasses")).toBeInTheDocument();
    expect(screen.getByText("Not washed")).toBeInTheDocument();
  });
  it("TaproomGrowlerRow says Filled or Not filled", () => {
    const { rerender } = render(<TaproomGrowlerRow growler="Growler of amber ale" filled />);
    expect(screen.getByText("Growler of amber ale")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<TaproomGrowlerRow growler="Growler of pale lager" filled={false} />);
    expect(screen.getByText("Growler of pale lager")).toBeInTheDocument();
    expect(screen.getByText("Not filled")).toBeInTheDocument();
  });
  it("TaproomKegBoardRow says On tap or Off tap", () => {
    const { rerender } = render(<TaproomKegBoardRow keg="Keg of porter" onTap />);
    expect(screen.getByText("Keg of porter")).toBeInTheDocument();
    expect(screen.getByText("On tap")).toBeInTheDocument();
    rerender(<TaproomKegBoardRow keg="Keg of wheat beer" onTap={false} />);
    expect(screen.getByText("Keg of wheat beer")).toBeInTheDocument();
    expect(screen.getByText("Off tap")).toBeInTheDocument();
  });
  it("TaproomMerchRow says In stock or Sold out", () => {
    const { rerender } = render(<TaproomMerchRow merch="Tour t-shirt" inStock />);
    expect(screen.getByText("Tour t-shirt")).toBeInTheDocument();
    expect(screen.getByText("In stock")).toBeInTheDocument();
    rerender(<TaproomMerchRow merch="Enamel pin" inStock={false} />);
    expect(screen.getByText("Enamel pin")).toBeInTheDocument();
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
  it("TaproomWaterStationRow says Stocked or Not stocked", () => {
    const { rerender } = render(<TaproomWaterStationRow water="Water by the door" stocked />);
    expect(screen.getByText("Water by the door")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<TaproomWaterStationRow water="Water by the stairs" stocked={false} />);
    expect(screen.getByText("Water by the stairs")).toBeInTheDocument();
    expect(screen.getByText("Not stocked")).toBeInTheDocument();
  });
  it("TaproomDriverRow says Named or Unnamed", () => {
    const { rerender } = render(<TaproomDriverRow driver="Driver for group A" named />);
    expect(screen.getByText("Driver for group A")).toBeInTheDocument();
    expect(screen.getByText("Named")).toBeInTheDocument();
    rerender(<TaproomDriverRow driver="Driver for group B" named={false} />);
    expect(screen.getByText("Driver for group B")).toBeInTheDocument();
    expect(screen.getByText("Unnamed")).toBeInTheDocument();
  });
  it("TaproomFoodTruckRow says Parked or Not parked", () => {
    const { rerender } = render(<TaproomFoodTruckRow truck="Truck on Friday" parked />);
    expect(screen.getByText("Truck on Friday")).toBeInTheDocument();
    expect(screen.getByText("Parked")).toBeInTheDocument();
    rerender(<TaproomFoodTruckRow truck="Truck on Saturday" parked={false} />);
    expect(screen.getByText("Truck on Saturday")).toBeInTheDocument();
    expect(screen.getByText("Not parked")).toBeInTheDocument();
  });
});
