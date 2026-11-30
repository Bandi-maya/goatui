import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LaundryPickupWindowRow } from "../src/components/laundry-pickup-window-row";
import { GarmentCountRow } from "../src/components/garment-count-row";
import { StainNoteRow } from "../src/components/stain-note-row";
import { WashProgramChoiceRow } from "../src/components/wash-program-choice-row";
import { ExpressTurnaroundRow } from "../src/components/express-turnaround-row";
import { ItemPriceRow } from "../src/components/item-price-row";
import { BagTagRow } from "../src/components/bag-tag-row";
import { LaundryDeliveryReadyRow } from "../src/components/laundry-delivery-ready-row";
import { BundleBalanceRow } from "../src/components/bundle-balance-row";
import { CareLabelRow } from "../src/components/care-label-row";
import { MissingItemClaimRow } from "../src/components/missing-item-claim-row";
import { DriverOnTheWayTile } from "../src/components/driver-on-the-way-tile";

describe("laundry family", () => {
  it("LaundryPickupWindowRow words open, selected and full", () => {
    const fn = vi.fn();
    const { rerender } = render(<LaundryPickupWindowRow day="Tue 9 Sep" window="08:00 to 10:00" where="Front door" onSelectedChange={fn} />);
    expect(screen.getByText("Tue 9 Sep, 08:00 to 10:00")).toBeTruthy();
    expect(screen.getByText("Open")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Choose window" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Selected")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Selected, undo" }).getAttribute("aria-pressed")).toBe("true");
    rerender(<LaundryPickupWindowRow day="a" window="b" where="c" full defaultSelected />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  });
  it("LaundryPickupWindowRow stays controlled", () => {
    render(<LaundryPickupWindowRow day="a" window="b" where="c" selected={false} />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("Open")).toBeTruthy();
  });
  it("GarmentCountRow totals the items", () => {
    const { rerender } = render(<GarmentCountRow order="Bag 1" items={[{ name: "Shirts", count: 6 }, { name: "Trousers", count: 3 }]} />);
    expect(screen.getByText("9 items")).toBeTruthy();
    expect(screen.getByText("Shirts")).toBeTruthy();
    rerender(<GarmentCountRow order="Bag 1" items={[{ name: "Coat", count: 1 }]} />);
    expect(screen.getByText("1 item")).toBeTruthy();
    rerender(<GarmentCountRow order="Bag 1" items={[]} />);
    expect(screen.getByText("0 items")).toBeTruthy();
  });
  it("StainNoteRow words each state and shows the note", () => {
    const { rerender } = render(<StainNoteRow garment="Shirt" location="Collar" stain="coffee" state="noted" note="Result is not guaranteed" />);
    expect(screen.getByText("Collar, coffee")).toBeTruthy();
    expect(screen.getByText("Stain noted")).toBeTruthy();
    expect(screen.getByText("Result is not guaranteed")).toBeTruthy();
    rerender(<StainNoteRow garment="Shirt" location="Collar" stain="coffee" state="treating" />);
    expect(screen.getByText("Being treated")).toBeTruthy();
    rerender(<StainNoteRow garment="Shirt" location="Collar" stain="coffee" state="treated" />);
    expect(screen.getByText("Treatment finished")).toBeTruthy();
  });
  it("WashProgramChoiceRow picks and moves with arrows", () => {
    const fn = vi.fn();
    const programs = [{ id: "a", name: "Wash and fold", detail: "Folded" }, { id: "b", name: "Wash and press" }, { id: "c", name: "Dry clean" }];
    render(<WashProgramChoiceRow programs={programs} defaultSelected="a" onSelectedChange={fn} />);
    expect(screen.getByRole("radiogroup")).toBeTruthy();
    expect(screen.getAllByText("Selected").length).toBe(1);
    fireEvent.click(screen.getByRole("radio", { name: /Wash and press/ }));
    expect(fn).toHaveBeenLastCalledWith("b");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Wash and press/ }), { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("c");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Dry clean/ }), { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("a");
    fireEvent.keyDown(screen.getByRole("radio", { name: /Wash and fold/ }), { key: "ArrowUp" });
    expect(fn).toHaveBeenLastCalledWith("c");
  });
  it("ExpressTurnaroundRow words fees and picks", () => {
    const fn = vi.fn();
    render(<ExpressTurnaroundRow currency="$" defaultSelected="std" onSelectedChange={fn} options={[{ id: "std", label: "Standard", ready: "Fri", fee: 0 }, { id: "exp", label: "Express", ready: "Wed", fee: 5 }]} />);
    expect(screen.getByText("Ready Fri, No fee")).toBeTruthy();
    expect(screen.getByText("Ready Wed, +$5.00")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: /Express/ }));
    expect(fn).toHaveBeenCalledWith("exp");
    expect(screen.getByRole("radio", { name: /Express/ }).getAttribute("aria-checked")).toBe("true");
  });
  it("ExpressTurnaroundRow stays controlled", () => {
    render(<ExpressTurnaroundRow selected="std" options={[{ id: "std", label: "Standard", ready: "Fri", fee: 0 }, { id: "exp", label: "Express", ready: "Wed", fee: 5 }]} />);
    fireEvent.click(screen.getByRole("radio", { name: /Express/ }));
    expect(screen.getByRole("radio", { name: /Standard/ }).getAttribute("aria-checked")).toBe("true");
  });
  it("ItemPriceRow words the line", () => {
    render(<ItemPriceRow item="Shirt" price={4.5} currency="$" quantity={6} />);
    expect(screen.getByText("$4.50 each")).toBeTruthy();
    expect(screen.getByText("6 x $4.50, $27.00 in total")).toBeTruthy();
  });
  it("BagTagRow words the stage and marks done steps", () => {
    const { rerender } = render(<BagTagRow tag="BT-3381" customer="Maya" items={12} stage="washing" />);
    expect(screen.getByText("Maya, 12 items")).toBeTruthy();
    expect(screen.getByText("Tagged, done")).toBeTruthy();
    expect(screen.getAllByRole("listitem").filter((li) => li.getAttribute("aria-current") === "step").length).toBe(1);
    rerender(<BagTagRow tag="BT-3381" customer="Maya" items={1} stage="ready" />);
    expect(screen.getByText("Maya, 1 item")).toBeTruthy();
    expect(screen.getByText("Pressing, done")).toBeTruthy();
  });
  it("LaundryDeliveryReadyRow words booked and not booked", () => {
    const fn = vi.fn();
    const { rerender } = render(<LaundryDeliveryReadyRow order="BT-1" items={5} address="9 Quay Road" onBook={fn} />);
    expect(screen.getByText("Ready, no delivery booked")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Book delivery" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<LaundryDeliveryReadyRow order="BT-1" items={1} address="9 Quay Road" window="Tue 18:00 to 20:00" onBook={fn} />);
    expect(screen.getByText("Delivery booked, Tue 18:00 to 20:00")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("BundleBalanceRow words plenty, low and none", () => {
    const { rerender } = render(<BundleBalanceRow bundle="Monthly" used={12} total={30} renews="Renews 1 Oct" />);
    expect(screen.getByText("18 items left")).toBeTruthy();
    expect(screen.getByText("Renews 1 Oct")).toBeTruthy();
    rerender(<BundleBalanceRow bundle="Weekly" used={8} total={10} />);
    expect(screen.getByText("Only 2 items left")).toBeTruthy();
    rerender(<BundleBalanceRow bundle="Weekly" used={9} total={10} />);
    expect(screen.getByText("Only 1 item left")).toBeTruthy();
    rerender(<BundleBalanceRow bundle="Starter" used={9} total={5} />);
    expect(screen.getByText("None left")).toBeTruthy();
  });
  it("CareLabelRow lists the instructions and meanings", () => {
    render(<CareLabelRow garment="Navy coat" instructions={[{ label: "Dry clean only" }, { label: "Cool iron", meaning: "As printed" }]} />);
    expect(screen.getByText("Navy coat, care label")).toBeTruthy();
    expect(screen.getByText("Dry clean only")).toBeTruthy();
    expect(screen.getByText("As printed")).toBeTruthy();
  });
  it("MissingItemClaimRow words each status and opens", () => {
    const fn = vi.fn();
    const { rerender } = render(<MissingItemClaimRow claim="C-1" item="Scarf" status="searching" note="Checked the rail" onOpen={fn} />);
    expect(screen.getByText("Searching")).toBeTruthy();
    expect(screen.getByText("Checked the rail")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "View claim" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<MissingItemClaimRow claim="C-1" item="Scarf" status="received" />);
    expect(screen.getByText("Claim received")).toBeTruthy();
    rerender(<MissingItemClaimRow claim="C-1" item="Scarf" status="found" />);
    expect(screen.getByText("Item found")).toBeTruthy();
    rerender(<MissingItemClaimRow claim="C-1" item="Scarf" status="closed" />);
    expect(screen.getByText("Claim closed")).toBeTruthy();
  });
  it("DriverOnTheWayTile words each status and stops", () => {
    const { rerender } = render(<DriverOnTheWayTile driver="Leo" status="assigned" stopsAway={5} />);
    expect(screen.getByText("Driver assigned")).toBeTruthy();
    expect(screen.getByText("5 stops before yours")).toBeTruthy();
    rerender(<DriverOnTheWayTile driver="Leo" status="on-way" minutes={14} stopsAway={1} />);
    expect(screen.getByText("On the way")).toBeTruthy();
    expect(screen.getByText("14")).toBeTruthy();
    expect(screen.getByText("1 stop before yours")).toBeTruthy();
    rerender(<DriverOnTheWayTile driver="Leo" status="on-way" minutes={3} stopsAway={0} />);
    expect(screen.getByText("You are the next stop")).toBeTruthy();
    rerender(<DriverOnTheWayTile driver="Leo" status="arrived" stopsAway={2} />);
    expect(screen.getByText("Driver has arrived")).toBeTruthy();
    expect(screen.queryByText(/before yours/)).toBeNull();
  });
});
