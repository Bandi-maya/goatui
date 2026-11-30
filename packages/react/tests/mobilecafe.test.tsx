import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MobilecafeGreyWasteRow, MobilecafeAwningHatchRow, MobilecafeSteamWandRow, MobilecafeGrinderHopperRow, MobilecafeCupLidStackRow, MobilecafeKnockBoxRow, MobilecafePastryTrayRow, MobilecafeStockOrderRow, MobilecafeEventBookingRow, MobilecafeHandWashRow, MobilecafeCashBagRow, MobilecafeGeneratorFuelRow } from "../src";

describe("mobilecafe rows", () => {
  it("MobilecafeGreyWasteRow says Emptied or Full", () => {
    const { rerender } = render(<MobilecafeGreyWasteRow waste="Tank under the counter" emptied />);
    expect(screen.getByText("Tank under the counter")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<MobilecafeGreyWasteRow waste="Tank in the rear locker" emptied={false} />);
    expect(screen.getByText("Tank in the rear locker")).toBeInTheDocument();
    expect(screen.getByText("Full")).toBeInTheDocument();
  });
  it("MobilecafeAwningHatchRow says Up or Down", () => {
    const { rerender } = render(<MobilecafeAwningHatchRow awning="Hatch on the service side" up />);
    expect(screen.getByText("Hatch on the service side")).toBeInTheDocument();
    expect(screen.getByText("Up")).toBeInTheDocument();
    rerender(<MobilecafeAwningHatchRow awning="Hatch on the kerb side" up={false} />);
    expect(screen.getByText("Hatch on the kerb side")).toBeInTheDocument();
    expect(screen.getByText("Down")).toBeInTheDocument();
  });
  it("MobilecafeSteamWandRow says Purged or Not purged", () => {
    const { rerender } = render(<MobilecafeSteamWandRow wand="Wand on the main machine" purged />);
    expect(screen.getByText("Wand on the main machine")).toBeInTheDocument();
    expect(screen.getByText("Purged")).toBeInTheDocument();
    rerender(<MobilecafeSteamWandRow wand="Wand on the spare machine" purged={false} />);
    expect(screen.getByText("Wand on the spare machine")).toBeInTheDocument();
    expect(screen.getByText("Not purged")).toBeInTheDocument();
  });
  it("MobilecafeGrinderHopperRow says Filled or Empty", () => {
    const { rerender } = render(<MobilecafeGrinderHopperRow beans="Hopper of house blend" filled />);
    expect(screen.getByText("Hopper of house blend")).toBeInTheDocument();
    expect(screen.getByText("Filled")).toBeInTheDocument();
    rerender(<MobilecafeGrinderHopperRow beans="Hopper of decaf" filled={false} />);
    expect(screen.getByText("Hopper of decaf")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("MobilecafeCupLidStackRow says Stocked or Short", () => {
    const { rerender } = render(<MobilecafeCupLidStackRow lids="Lids for the small cups" stocked />);
    expect(screen.getByText("Lids for the small cups")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<MobilecafeCupLidStackRow lids="Lids for the large cups" stocked={false} />);
    expect(screen.getByText("Lids for the large cups")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("MobilecafeKnockBoxRow says Emptied or Not emptied", () => {
    const { rerender } = render(<MobilecafeKnockBoxRow knock="Box by the grinder" emptied />);
    expect(screen.getByText("Box by the grinder")).toBeInTheDocument();
    expect(screen.getByText("Emptied")).toBeInTheDocument();
    rerender(<MobilecafeKnockBoxRow knock="Box by the till" emptied={false} />);
    expect(screen.getByText("Box by the till")).toBeInTheDocument();
    expect(screen.getByText("Not emptied")).toBeInTheDocument();
  });
  it("MobilecafePastryTrayRow says Loaded or Empty", () => {
    const { rerender } = render(<MobilecafePastryTrayRow pastries="Tray of croissants" loaded />);
    expect(screen.getByText("Tray of croissants")).toBeInTheDocument();
    expect(screen.getByText("Loaded")).toBeInTheDocument();
    rerender(<MobilecafePastryTrayRow pastries="Tray of flapjacks" loaded={false} />);
    expect(screen.getByText("Tray of flapjacks")).toBeInTheDocument();
    expect(screen.getByText("Empty")).toBeInTheDocument();
  });
  it("MobilecafeStockOrderRow says Placed or Not placed", () => {
    const { rerender } = render(<MobilecafeStockOrderRow order="Order for the milk" placed />);
    expect(screen.getByText("Order for the milk")).toBeInTheDocument();
    expect(screen.getByText("Placed")).toBeInTheDocument();
    rerender(<MobilecafeStockOrderRow order="Order for the syrups" placed={false} />);
    expect(screen.getByText("Order for the syrups")).toBeInTheDocument();
    expect(screen.getByText("Not placed")).toBeInTheDocument();
  });
  it("MobilecafeEventBookingRow says Confirmed or Pending", () => {
    const { rerender } = render(<MobilecafeEventBookingRow event="Booking for the school fair" confirmed />);
    expect(screen.getByText("Booking for the school fair")).toBeInTheDocument();
    expect(screen.getByText("Confirmed")).toBeInTheDocument();
    rerender(<MobilecafeEventBookingRow event="Booking for the street market" confirmed={false} />);
    expect(screen.getByText("Booking for the street market")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
  });
  it("MobilecafeHandWashRow says Stocked or Short", () => {
    const { rerender } = render(<MobilecafeHandWashRow soap="Soap by the wash basin" stocked />);
    expect(screen.getByText("Soap by the wash basin")).toBeInTheDocument();
    expect(screen.getByText("Stocked")).toBeInTheDocument();
    rerender(<MobilecafeHandWashRow soap="Soap by the rear door" stocked={false} />);
    expect(screen.getByText("Soap by the rear door")).toBeInTheDocument();
    expect(screen.getByText("Short")).toBeInTheDocument();
  });
  it("MobilecafeCashBagRow says Banked or Not banked", () => {
    const { rerender } = render(<MobilecafeCashBagRow bag="Bag from Saturday" banked />);
    expect(screen.getByText("Bag from Saturday")).toBeInTheDocument();
    expect(screen.getByText("Banked")).toBeInTheDocument();
    rerender(<MobilecafeCashBagRow bag="Bag from Sunday" banked={false} />);
    expect(screen.getByText("Bag from Sunday")).toBeInTheDocument();
    expect(screen.getByText("Not banked")).toBeInTheDocument();
  });
  it("MobilecafeGeneratorFuelRow says Topped up or Low", () => {
    const { rerender } = render(<MobilecafeGeneratorFuelRow fuel="Can for the main generator" topped />);
    expect(screen.getByText("Can for the main generator")).toBeInTheDocument();
    expect(screen.getByText("Topped up")).toBeInTheDocument();
    rerender(<MobilecafeGeneratorFuelRow fuel="Can for the spare generator" topped={false} />);
    expect(screen.getByText("Can for the spare generator")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
});
