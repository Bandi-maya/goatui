import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { BinderyClassSeatRow, BinderyPasteBatchRow, BinderyBoneFolderRow, BinderyWaxedThreadRow, BinderyCuttingMatRow, BinderyGuillotineRow, BinderyDryingRackRow, BinderyPaperStockRow, BinderyPartnerPairRow, BinderyTakeawayKitRow, BinderySafetyKnifeRow, BinderyRulerRow } from "../src";

describe("bindery rows", () => {
  it("BinderyClassSeatRow says Reserved or Open", () => {
    const { rerender } = render(<BinderyClassSeatRow seat="Seat at bench 1" reserved />);
    expect(screen.getByText("Seat at bench 1")).toBeInTheDocument();
    expect(screen.getByText("Reserved")).toBeInTheDocument();
    rerender(<BinderyClassSeatRow seat="Seat at bench 4" reserved={false} />);
    expect(screen.getByText("Seat at bench 4")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
  });
  it("BinderyPasteBatchRow says Mixed or Not mixed", () => {
    const { rerender } = render(<BinderyPasteBatchRow paste="Wheat paste, small pot" mixed />);
    expect(screen.getByText("Wheat paste, small pot")).toBeInTheDocument();
    expect(screen.getByText("Mixed")).toBeInTheDocument();
    rerender(<BinderyPasteBatchRow paste="PVA mix, large pot" mixed={false} />);
    expect(screen.getByText("PVA mix, large pot")).toBeInTheDocument();
    expect(screen.getByText("Not mixed")).toBeInTheDocument();
  });
  it("BinderyBoneFolderRow says Counted or Not counted", () => {
    const { rerender } = render(<BinderyBoneFolderRow folders="Six bone folders" counted />);
    expect(screen.getByText("Six bone folders")).toBeInTheDocument();
    expect(screen.getByText("Counted")).toBeInTheDocument();
    rerender(<BinderyBoneFolderRow folders="Ten bone folders" counted={false} />);
    expect(screen.getByText("Ten bone folders")).toBeInTheDocument();
    expect(screen.getByText("Not counted")).toBeInTheDocument();
  });
  it("BinderyWaxedThreadRow says Waxed or Not waxed", () => {
    const { rerender } = render(<BinderyWaxedThreadRow thread="Linen thread, natural" waxed />);
    expect(screen.getByText("Linen thread, natural")).toBeInTheDocument();
    expect(screen.getByText("Waxed")).toBeInTheDocument();
    rerender(<BinderyWaxedThreadRow thread="Linen thread, black" waxed={false} />);
    expect(screen.getByText("Linen thread, black")).toBeInTheDocument();
    expect(screen.getByText("Not waxed")).toBeInTheDocument();
  });
  it("BinderyCuttingMatRow says Clean or Marked", () => {
    const { rerender } = render(<BinderyCuttingMatRow mat="Mat on bench 2" clean />);
    expect(screen.getByText("Mat on bench 2")).toBeInTheDocument();
    expect(screen.getByText("Clean")).toBeInTheDocument();
    rerender(<BinderyCuttingMatRow mat="Mat on bench 5" clean={false} />);
    expect(screen.getByText("Mat on bench 5")).toBeInTheDocument();
    expect(screen.getByText("Marked")).toBeInTheDocument();
  });
  it("BinderyGuillotineRow says Locked or Unlocked", () => {
    const { rerender } = render(<BinderyGuillotineRow guillotine="Guillotine in back room" locked />);
    expect(screen.getByText("Guillotine in back room")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
    rerender(<BinderyGuillotineRow guillotine="Guillotine by the window" locked={false} />);
    expect(screen.getByText("Guillotine by the window")).toBeInTheDocument();
    expect(screen.getByText("Unlocked")).toBeInTheDocument();
  });
  it("BinderyDryingRackRow says Drying or Dry", () => {
    const { rerender } = render(<BinderyDryingRackRow rack="Rack with two books" drying />);
    expect(screen.getByText("Rack with two books")).toBeInTheDocument();
    expect(screen.getByText("Drying")).toBeInTheDocument();
    rerender(<BinderyDryingRackRow rack="Rack with five books" drying={false} />);
    expect(screen.getByText("Rack with five books")).toBeInTheDocument();
    expect(screen.getByText("Dry")).toBeInTheDocument();
  });
  it("BinderyPaperStockRow says Ordered or Not ordered", () => {
    const { rerender } = render(<BinderyPaperStockRow paper="Cream text paper" ordered />);
    expect(screen.getByText("Cream text paper")).toBeInTheDocument();
    expect(screen.getByText("Ordered")).toBeInTheDocument();
    rerender(<BinderyPaperStockRow paper="Grey endpaper" ordered={false} />);
    expect(screen.getByText("Grey endpaper")).toBeInTheDocument();
    expect(screen.getByText("Not ordered")).toBeInTheDocument();
  });
  it("BinderyPartnerPairRow says Paired or Solo", () => {
    const { rerender } = render(<BinderyPartnerPairRow partner="Pair with Ana" paired />);
    expect(screen.getByText("Pair with Ana")).toBeInTheDocument();
    expect(screen.getByText("Paired")).toBeInTheDocument();
    rerender(<BinderyPartnerPairRow partner="Pair with Ben" paired={false} />);
    expect(screen.getByText("Pair with Ben")).toBeInTheDocument();
    expect(screen.getByText("Solo")).toBeInTheDocument();
  });
  it("BinderyTakeawayKitRow says Packed or Not packed", () => {
    const { rerender } = render(<BinderyTakeawayKitRow kit="Kit for the pamphlet class" packed />);
    expect(screen.getByText("Kit for the pamphlet class")).toBeInTheDocument();
    expect(screen.getByText("Packed")).toBeInTheDocument();
    rerender(<BinderyTakeawayKitRow kit="Kit for the journal class" packed={false} />);
    expect(screen.getByText("Kit for the journal class")).toBeInTheDocument();
    expect(screen.getByText("Not packed")).toBeInTheDocument();
  });
  it("BinderySafetyKnifeRow says Sheathed or Exposed", () => {
    const { rerender } = render(<BinderySafetyKnifeRow knife="Knife on bench 3" sheathed />);
    expect(screen.getByText("Knife on bench 3")).toBeInTheDocument();
    expect(screen.getByText("Sheathed")).toBeInTheDocument();
    rerender(<BinderySafetyKnifeRow knife="Knife on bench 6" sheathed={false} />);
    expect(screen.getByText("Knife on bench 6")).toBeInTheDocument();
    expect(screen.getByText("Exposed")).toBeInTheDocument();
  });
  it("BinderyRulerRow says Metric or Imperial", () => {
    const { rerender } = render(<BinderyRulerRow ruler="Steel ruler, 30 cm" metric />);
    expect(screen.getByText("Steel ruler, 30 cm")).toBeInTheDocument();
    expect(screen.getByText("Metric")).toBeInTheDocument();
    rerender(<BinderyRulerRow ruler="Steel ruler, 12 in" metric={false} />);
    expect(screen.getByText("Steel ruler, 12 in")).toBeInTheDocument();
    expect(screen.getByText("Imperial")).toBeInTheDocument();
  });
});
