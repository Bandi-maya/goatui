import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SteepPotSizeRow, SteepWaterTempRow, SteepSecondInfusionRow, SteepMilkChoiceRow, SteepSconeSetRow, SteepTinStockRow, SteepCaffeineLevelRow, SteepTableReservationRow, SteepStrainerRow, SteepLeafScoopRow, SteepBlendNameRow, SteepAfternoonTeaRow } from "../src";

describe("steep rows", () => {
  it("SteepPotSizeRow says Served or Not served", () => {
    const { rerender } = render(<SteepPotSizeRow pot="Pot for two" served />);
    expect(screen.getByText("Pot for two")).toBeInTheDocument();
    expect(screen.getByText("Served")).toBeInTheDocument();
    rerender(<SteepPotSizeRow pot="Pot for four" served={false} />);
    expect(screen.getByText("Pot for four")).toBeInTheDocument();
    expect(screen.getByText("Not served")).toBeInTheDocument();
  });
  it("SteepWaterTempRow says Ready or Not ready", () => {
    const { rerender } = render(<SteepWaterTempRow temperature="80 C" ready />);
    expect(screen.getByText("80 C")).toBeInTheDocument();
    expect(screen.getByText("Ready")).toBeInTheDocument();
    rerender(<SteepWaterTempRow temperature="95 C" ready={false} />);
    expect(screen.getByText("95 C")).toBeInTheDocument();
    expect(screen.getByText("Not ready")).toBeInTheDocument();
  });
  it("SteepSecondInfusionRow says Included or Not included", () => {
    const { rerender } = render(<SteepSecondInfusionRow leaf="Oolong" included />);
    expect(screen.getByText("Oolong")).toBeInTheDocument();
    expect(screen.getByText("Included")).toBeInTheDocument();
    rerender(<SteepSecondInfusionRow leaf="Sencha" included={false} />);
    expect(screen.getByText("Sencha")).toBeInTheDocument();
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
  it("SteepMilkChoiceRow says Offered or Not offered", () => {
    const { rerender } = render(<SteepMilkChoiceRow milk="Oat milk" offered />);
    expect(screen.getByText("Oat milk")).toBeInTheDocument();
    expect(screen.getByText("Offered")).toBeInTheDocument();
    rerender(<SteepMilkChoiceRow milk="Whole milk" offered={false} />);
    expect(screen.getByText("Whole milk")).toBeInTheDocument();
    expect(screen.getByText("Not offered")).toBeInTheDocument();
  });
  it("SteepSconeSetRow says Baked or Not baked", () => {
    const { rerender } = render(<SteepSconeSetRow set="Two plain scones" baked />);
    expect(screen.getByText("Two plain scones")).toBeInTheDocument();
    expect(screen.getByText("Baked")).toBeInTheDocument();
    rerender(<SteepSconeSetRow set="Two fruit scones" baked={false} />);
    expect(screen.getByText("Two fruit scones")).toBeInTheDocument();
    expect(screen.getByText("Not baked")).toBeInTheDocument();
  });
  it("SteepTinStockRow says In stock or Out of stock", () => {
    const { rerender } = render(<SteepTinStockRow tin="100 g Assam" inStock />);
    expect(screen.getByText("100 g Assam")).toBeInTheDocument();
    expect(screen.getByText("In stock")).toBeInTheDocument();
    rerender(<SteepTinStockRow tin="100 g Darjeeling" inStock={false} />);
    expect(screen.getByText("100 g Darjeeling")).toBeInTheDocument();
    expect(screen.getByText("Out of stock")).toBeInTheDocument();
  });
  it("SteepCaffeineLevelRow says Caffeinated or Caffeine free", () => {
    const { rerender } = render(<SteepCaffeineLevelRow level="Black tea" caffeinated />);
    expect(screen.getByText("Black tea")).toBeInTheDocument();
    expect(screen.getByText("Caffeinated")).toBeInTheDocument();
    rerender(<SteepCaffeineLevelRow level="Rooibos" caffeinated={false} />);
    expect(screen.getByText("Rooibos")).toBeInTheDocument();
    expect(screen.getByText("Caffeine free")).toBeInTheDocument();
  });
  it("SteepTableReservationRow says Reserved or Not reserved", () => {
    const { rerender } = render(<SteepTableReservationRow table="Window table" reserved />);
    expect(screen.getByText("Window table")).toBeInTheDocument();
    expect(screen.getByText("Reserved")).toBeInTheDocument();
    rerender(<SteepTableReservationRow table="Corner table" reserved={false} />);
    expect(screen.getByText("Corner table")).toBeInTheDocument();
    expect(screen.getByText("Not reserved")).toBeInTheDocument();
  });
  it("SteepStrainerRow says Provided or Not provided", () => {
    const { rerender } = render(<SteepStrainerRow strainer="Steel strainer" provided />);
    expect(screen.getByText("Steel strainer")).toBeInTheDocument();
    expect(screen.getByText("Provided")).toBeInTheDocument();
    rerender(<SteepStrainerRow strainer="Bamboo strainer" provided={false} />);
    expect(screen.getByText("Bamboo strainer")).toBeInTheDocument();
    expect(screen.getByText("Not provided")).toBeInTheDocument();
  });
  it("SteepLeafScoopRow says Weighed or Not weighed", () => {
    const { rerender } = render(<SteepLeafScoopRow scoops="3 scoops" weighed />);
    expect(screen.getByText("3 scoops")).toBeInTheDocument();
    expect(screen.getByText("Weighed")).toBeInTheDocument();
    rerender(<SteepLeafScoopRow scoops="2 scoops" weighed={false} />);
    expect(screen.getByText("2 scoops")).toBeInTheDocument();
    expect(screen.getByText("Not weighed")).toBeInTheDocument();
  });
  it("SteepBlendNameRow says Mixed or Not mixed", () => {
    const { rerender } = render(<SteepBlendNameRow blend="House blend" mixed />);
    expect(screen.getByText("House blend")).toBeInTheDocument();
    expect(screen.getByText("Mixed")).toBeInTheDocument();
    rerender(<SteepBlendNameRow blend="Winter blend" mixed={false} />);
    expect(screen.getByText("Winter blend")).toBeInTheDocument();
    expect(screen.getByText("Not mixed")).toBeInTheDocument();
  });
  it("SteepAfternoonTeaRow says Booked or Not booked", () => {
    const { rerender } = render(<SteepAfternoonTeaRow tier="Three tiers" booked />);
    expect(screen.getByText("Three tiers")).toBeInTheDocument();
    expect(screen.getByText("Booked")).toBeInTheDocument();
    rerender(<SteepAfternoonTeaRow tier="Two tiers" booked={false} />);
    expect(screen.getByText("Two tiers")).toBeInTheDocument();
    expect(screen.getByText("Not booked")).toBeInTheDocument();
  });
});
