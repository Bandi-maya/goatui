import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { WashPackagePriceRow } from "../src/components/wash-package-price-row";
import { InteriorExteriorAddOnRow } from "../src/components/interior-exterior-add-on-row";
import { BookingSlotBayRow } from "../src/components/booking-slot-bay-row";
import { VehicleSizeSurchargeRow } from "../src/components/vehicle-size-surcharge-row";
import { CeramicCoatingWarrantyRow } from "../src/components/ceramic-coating-warranty-row";
import { MembershipUnlimitedWashRow } from "../src/components/membership-unlimited-wash-row";

import { PaintCorrectionQuoteRow } from "../src/components/paint-correction-quote-row";
import { WaxSealantTierRow } from "../src/components/wax-sealant-tier-row";
import { PetHairRemovalAddOnRow } from "../src/components/pet-hair-removal-add-on-row";
import { ScratchInspectionNoteRow } from "../src/components/scratch-inspection-note-row";
import { RinselessWashEcoNoteRow } from "../src/components/rinseless-wash-eco-note-row";
import { PickupReadyRowExtra2 as PickupReadyRow } from "../src/components/pickup-ready-row-extra2";

describe("car wash", () => {
  it("wash package select", () => {
    const fn = vi.fn();
    render(<WashPackagePriceRow onSelectedChange={fn} />);
    const b = screen.getByRole("button");
    expect(screen.getByText("$18")).toBeTruthy();
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    expect(b.getAttribute("aria-pressed")).toBe("true");
  });
  it("add on toggles", () => {
    const fn = vi.fn();
    render(<InteriorExteriorAddOnRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added" })).toBeTruthy();
  });
  it("bay slot open or full", () => {
    const fn = vi.fn();
    const { rerender } = render(<BookingSlotBayRow onChoose={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Choose" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<BookingSlotBayRow full />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("size surcharge select", () => {
    const fn = vi.fn();
    render(<VehicleSizeSurchargeRow onSelectedChange={fn} />);
    expect(screen.getByText("+$8")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("coating warranty years", () => {
    const { rerender } = render(<CeramicCoatingWarrantyRow />);
    expect(screen.getByText("5 years left")).toBeTruthy();
    rerender(<CeramicCoatingWarrantyRow yearsLeft={1} />);
    expect(screen.getByText("1 year left")).toBeTruthy();
    rerender(<CeramicCoatingWarrantyRow yearsLeft={0} />);
    expect(screen.getByText("Expired")).toBeTruthy();
  });
  it("membership active or paused", () => {
    const { rerender } = render(<MembershipUnlimitedWashRow />);
    expect(screen.getByText("Active")).toBeTruthy();
    expect(screen.getByText("4 washes this month")).toBeTruthy();
    rerender(<MembershipUnlimitedWashRow paused washesUsed={1} />);
    expect(screen.getByText("Paused")).toBeTruthy();
    expect(screen.getByText("1 wash this month")).toBeTruthy();
  });
  it("pickup ready", () => {
    const { rerender } = render(<PickupReadyRow />);
    expect(screen.getByText("Drying")).toBeTruthy();
    rerender(<PickupReadyRow ready />);
    expect(screen.getByText("Ready")).toBeTruthy();
  });
  it("paint quote approval", () => {
    const { rerender } = render(<PaintCorrectionQuoteRow />);
    expect(screen.getByText("Awaiting OK")).toBeTruthy();
    expect(screen.getByText("About 6 hours")).toBeTruthy();
    rerender(<PaintCorrectionQuoteRow approved />);
    expect(screen.getByText("Approved")).toBeTruthy();
  });
  it("wax tier select", () => {
    const fn = vi.fn();
    render(<WaxSealantTierRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("pet hair add on", () => {
    const fn = vi.fn();
    render(<PetHairRemovalAddOnRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("scratch severity", () => {
    const { rerender } = render(<ScratchInspectionNoteRow />);
    expect(screen.getByText("Light marks")).toBeTruthy();
    rerender(<ScratchInspectionNoteRow severity="deep" />);
    expect(screen.getByText("Deep scratch")).toBeTruthy();
    rerender(<ScratchInspectionNoteRow severity="none" />);
    expect(screen.getByText("Clear")).toBeTruthy();
  });
  it("eco litres", () => {
    render(<RinselessWashEcoNoteRow litresSaved={80} />);
    expect(screen.getByText("80 L saved")).toBeTruthy();
  });
});
