import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RennetRindTypeRow, RennetAgeRow, RennetMilkSourceRow, RennetCutToOrderRow, RennetWaxWrapRow, RennetPaperWrapRow, RennetCaveBatchRow, RennetVegetarianRow, RennetPlatterRow, RennetOrderHoldRow, RennetVacuumPackRow, RennetOriginRegionRow } from "../src";

describe("rennet rows", () => {
  it("RennetRindTypeRow says Edible or Not edible", () => {
    const { rerender } = render(<RennetRindTypeRow rind="Bloomy rind" edible />);
    expect(screen.getByText("Bloomy rind")).toBeInTheDocument();
    expect(screen.getByText("Edible")).toBeInTheDocument();
    rerender(<RennetRindTypeRow rind="Waxed rind" edible={false} />);
    expect(screen.getByText("Waxed rind")).toBeInTheDocument();
    expect(screen.getByText("Not edible")).toBeInTheDocument();
  });
  it("RennetAgeRow says Matured or Young", () => {
    const { rerender } = render(<RennetAgeRow age="18 months" matured />);
    expect(screen.getByText("18 months")).toBeInTheDocument();
    expect(screen.getByText("Matured")).toBeInTheDocument();
    rerender(<RennetAgeRow age="3 months" matured={false} />);
    expect(screen.getByText("3 months")).toBeInTheDocument();
    expect(screen.getByText("Young")).toBeInTheDocument();
  });
  it("RennetMilkSourceRow says Pasteurised or Raw", () => {
    const { rerender } = render(<RennetMilkSourceRow milk="Goat milk" pasteurised />);
    expect(screen.getByText("Goat milk")).toBeInTheDocument();
    expect(screen.getByText("Pasteurised")).toBeInTheDocument();
    rerender(<RennetMilkSourceRow milk="Sheep milk" pasteurised={false} />);
    expect(screen.getByText("Sheep milk")).toBeInTheDocument();
    expect(screen.getByText("Raw")).toBeInTheDocument();
  });
  it("RennetCutToOrderRow says Cut or Not cut", () => {
    const { rerender } = render(<RennetCutToOrderRow wedge="250 g wedge" cut />);
    expect(screen.getByText("250 g wedge")).toBeInTheDocument();
    expect(screen.getByText("Cut")).toBeInTheDocument();
    rerender(<RennetCutToOrderRow wedge="500 g wedge" cut={false} />);
    expect(screen.getByText("500 g wedge")).toBeInTheDocument();
    expect(screen.getByText("Not cut")).toBeInTheDocument();
  });
  it("RennetWaxWrapRow says Waxed or Not waxed", () => {
    const { rerender } = render(<RennetWaxWrapRow wax="Red wax" waxed />);
    expect(screen.getByText("Red wax")).toBeInTheDocument();
    expect(screen.getByText("Waxed")).toBeInTheDocument();
    rerender(<RennetWaxWrapRow wax="Black wax" waxed={false} />);
    expect(screen.getByText("Black wax")).toBeInTheDocument();
    expect(screen.getByText("Not waxed")).toBeInTheDocument();
  });
  it("RennetPaperWrapRow says Wrapped or Not wrapped", () => {
    const { rerender } = render(<RennetPaperWrapRow paper="Greaseproof paper" wrapped />);
    expect(screen.getByText("Greaseproof paper")).toBeInTheDocument();
    expect(screen.getByText("Wrapped")).toBeInTheDocument();
    rerender(<RennetPaperWrapRow paper="Cheese paper" wrapped={false} />);
    expect(screen.getByText("Cheese paper")).toBeInTheDocument();
    expect(screen.getByText("Not wrapped")).toBeInTheDocument();
  });
  it("RennetCaveBatchRow says Released or Held", () => {
    const { rerender } = render(<RennetCaveBatchRow batch="Batch C-21" released />);
    expect(screen.getByText("Batch C-21")).toBeInTheDocument();
    expect(screen.getByText("Released")).toBeInTheDocument();
    rerender(<RennetCaveBatchRow batch="Batch C-22" released={false} />);
    expect(screen.getByText("Batch C-22")).toBeInTheDocument();
    expect(screen.getByText("Held")).toBeInTheDocument();
  });
  it("RennetVegetarianRow says Vegetarian or Not vegetarian", () => {
    const { rerender } = render(<RennetVegetarianRow cheese="Cheddar, mature" vegetarian />);
    expect(screen.getByText("Cheddar, mature")).toBeInTheDocument();
    expect(screen.getByText("Vegetarian")).toBeInTheDocument();
    rerender(<RennetVegetarianRow cheese="Parmesan style" vegetarian={false} />);
    expect(screen.getByText("Parmesan style")).toBeInTheDocument();
    expect(screen.getByText("Not vegetarian")).toBeInTheDocument();
  });
  it("RennetPlatterRow says Assembled or Not assembled", () => {
    const { rerender } = render(<RennetPlatterRow platter="Platter for six" assembled />);
    expect(screen.getByText("Platter for six")).toBeInTheDocument();
    expect(screen.getByText("Assembled")).toBeInTheDocument();
    rerender(<RennetPlatterRow platter="Platter for ten" assembled={false} />);
    expect(screen.getByText("Platter for ten")).toBeInTheDocument();
    expect(screen.getByText("Not assembled")).toBeInTheDocument();
  });
  it("RennetOrderHoldRow says Held or Not held", () => {
    const { rerender } = render(<RennetOrderHoldRow order="Order 0318" held />);
    expect(screen.getByText("Order 0318")).toBeInTheDocument();
    expect(screen.getByText("Held")).toBeInTheDocument();
    rerender(<RennetOrderHoldRow order="Order 0319" held={false} />);
    expect(screen.getByText("Order 0319")).toBeInTheDocument();
    expect(screen.getByText("Not held")).toBeInTheDocument();
  });
  it("RennetVacuumPackRow says Packed or Not packed", () => {
    const { rerender } = render(<RennetVacuumPackRow pack="Travel pack" packed />);
    expect(screen.getByText("Travel pack")).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
    rerender(<RennetVacuumPackRow pack="Gift pack" packed={false} />);
    expect(screen.getByText("Gift pack")).toBeInTheDocument();
    expect(screen.getByText("Not packed")).toBeInTheDocument();
  });
  it("RennetOriginRegionRow says Listed or Not listed", () => {
    const { rerender } = render(<RennetOriginRegionRow region="Somerset" listed />);
    expect(screen.getByText("Somerset")).toBeInTheDocument();
    expect(screen.getByText("Listed")).toBeInTheDocument();
    rerender(<RennetOriginRegionRow region="Normandy" listed={false} />);
    expect(screen.getByText("Normandy")).toBeInTheDocument();
    expect(screen.getByText("Not listed")).toBeInTheDocument();
  });
});
