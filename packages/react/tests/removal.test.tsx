import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RemovalCrewSizeRow, RemovalVanSizeRow, RemovalPackingServiceRow, RemovalStairsLiftRow, RemovalParkingPermitRow, RemovalFragileItemsRow, RemovalInventoryVolumeRow, RemovalStorageOvernightRow, RemovalDismantleFurnitureRow, RemovalFinalWalkthroughRow, RemovalCarryDistanceRow, RemovalBoxesSuppliedRow } from "../src";

describe("removal rows", () => {
  it("RemovalCrewSizeRow shows crew", () => {
    const { rerender } = render(<RemovalCrewSizeRow crew={3} />);
    expect(screen.getByText("3 movers")).toBeInTheDocument();
    rerender(<RemovalCrewSizeRow crew={1} />);
    expect(screen.getByText("1 mover")).toBeInTheDocument();
  });
  it("RemovalVanSizeRow shows size", () => {
    render(<RemovalVanSizeRow size="Luton, 3.5 t" />);
    expect(screen.getByText("Luton, 3.5 t")).toBeInTheDocument();
  });
  it("RemovalPackingServiceRow says the level", () => {
    const { rerender } = render(<RemovalPackingServiceRow packing="fragile" />);
    expect(screen.getByText("Fragile only")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<RemovalPackingServiceRow packing="none" />);
    expect(screen.getByText("No packing")).toBeInTheDocument();
    expect(screen.getByText("Not booked")).toBeInTheDocument();
    rerender(<RemovalPackingServiceRow packing="full" />);
    expect(screen.getByText("Full packing")).toBeInTheDocument();
  });
  it("RemovalStairsLiftRow says Lift or Stairs", () => {
    const { rerender } = render(<RemovalStairsLiftRow floors={3} lift={false} />);
    expect(screen.getByText("Stairs")).toBeInTheDocument();
    expect(screen.getByText("Floor 3")).toBeInTheDocument();
    rerender(<RemovalStairsLiftRow floors={6} lift />);
    expect(screen.getByText("Lift")).toBeInTheDocument();
  });
  it("RemovalParkingPermitRow says the status", () => {
    const { rerender } = render(<RemovalParkingPermitRow status="requested" />);
    expect(screen.getAllByText("Requested").length).toBeGreaterThan(0);
    rerender(<RemovalParkingPermitRow status="arranged" />);
    expect(screen.getAllByText("Arranged").length).toBeGreaterThan(0);
    rerender(<RemovalParkingPermitRow status="notNeeded" />);
    expect(screen.getAllByText("Not needed").length).toBeGreaterThan(0);
  });
  it("RemovalFragileItemsRow lists items", () => {
    render(<RemovalFragileItemsRow items={["Mirror", "Cabinet"]} />);
    expect(screen.getByText("Fragile items · 2")).toBeInTheDocument();
    expect(screen.getByText("Mirror")).toBeInTheDocument();
  });
  it("RemovalInventoryVolumeRow shows volume", () => {
    render(<RemovalInventoryVolumeRow volume="28 cubic metres" />);
    expect(screen.getByText("28 cubic metres")).toBeInTheDocument();
  });
  it("RemovalStorageOvernightRow says Overnight storage or No storage", () => {
    const { rerender } = render(<RemovalStorageOvernightRow overnight />);
    expect(screen.getByText("Overnight storage")).toBeInTheDocument();
    rerender(<RemovalStorageOvernightRow overnight={false} />);
    expect(screen.getByText("No storage")).toBeInTheDocument();
  });
  it("RemovalDismantleFurnitureRow says Dismantle or Not needed", () => {
    const { rerender } = render(<RemovalDismantleFurnitureRow dismantle note="Two beds" />);
    expect(screen.getByText("Dismantle")).toBeInTheDocument();
    expect(screen.getByText("Two beds")).toBeInTheDocument();
    rerender(<RemovalDismantleFurnitureRow dismantle={false} />);
    expect(screen.getByText("Not needed")).toBeInTheDocument();
  });
  it("RemovalFinalWalkthroughRow says Done or Not done", () => {
    const { rerender } = render(<RemovalFinalWalkthroughRow done={false} when="Sat 5 pm" />);
    expect(screen.getByText("Not done")).toBeInTheDocument();
    expect(screen.getByText("Sat 5 pm")).toBeInTheDocument();
    rerender(<RemovalFinalWalkthroughRow done />);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });
  it("RemovalCarryDistanceRow says Long carry or Short carry", () => {
    const { rerender } = render(<RemovalCarryDistanceRow distance="45 m" long />);
    expect(screen.getByText("Long carry")).toBeInTheDocument();
    expect(screen.getByText("45 m")).toBeInTheDocument();
    rerender(<RemovalCarryDistanceRow distance="8 m" long={false} />);
    expect(screen.getByText("Short carry")).toBeInTheDocument();
  });
  it("RemovalBoxesSuppliedRow shows boxes and wrap", () => {
    const { rerender } = render(<RemovalBoxesSuppliedRow boxes={40} wrapIncluded />);
    expect(screen.getByText("40 boxes")).toBeInTheDocument();
    expect(screen.getByText("Wrap included")).toBeInTheDocument();
    rerender(<RemovalBoxesSuppliedRow boxes={1} wrapIncluded={false} />);
    expect(screen.getByText("1 box")).toBeInTheDocument();
    expect(screen.getByText("Wrap not included")).toBeInTheDocument();
  });
});
