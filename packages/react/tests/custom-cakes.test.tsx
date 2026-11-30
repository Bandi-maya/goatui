import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CakeSizeServesRow } from "../src/components/cake-size-serves-row";
import { FlavourFillingChoiceRow } from "../src/components/flavour-filling-choice-row";
import { InscriptionTextRow } from "../src/components/inscription-text-row";
import { AllergenDeclarationRow } from "../src/components/allergen-declaration-row";
import { TierStandOptionRow } from "../src/components/tier-stand-option-row";
import { DeliverySlotRow } from "../src/components/delivery-slot-row";
import { CollectionTimeRow } from "../src/components/collection-time-row";
import { TastingBoxAddOnRow } from "../src/components/tasting-box-add-on-row";
import { CancellationCutoffNoteRow } from "../src/components/cancellation-cutoff-note-row";
import { DietaryVariantOptionRow } from "../src/components/dietary-variant-option-row";
import { CakeTransportCareNoteRow } from "../src/components/cake-transport-care-note-row";
import { PortionCutGuideRow } from "../src/components/portion-cut-guide-row";

describe("custom cakes", () => {
  it("cake size select", () => {
    const fn = vi.fn();
    render(<CakeSizeServesRow onSelectedChange={fn} />);
    const b = screen.getByRole("button");
    expect(screen.getByText("Serves 12 to 16")).toBeTruthy();
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    expect(b.getAttribute("aria-pressed")).toBe("true");
  });
  it("flavour filling select", () => {
    const fn = vi.fn();
    render(<FlavourFillingChoiceRow onSelectedChange={fn} extra="+$4" />);
    expect(screen.getByText("+$4")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("inscription counter and limit", () => {
    const fn = vi.fn();
    render(<InscriptionTextRow onChange={fn} maxLength={20} value="Happy 40th Meera" />);
    expect(screen.getByText("4 characters left · 16 of 20")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Inscription"), { target: { value: "Happy 40th Meera xxxx" } });
    expect(fn).toHaveBeenCalled();
    fireEvent.change(screen.getByLabelText("Inscription"), { target: { value: "12345678901234567890" } });
    expect(screen.getByText(/Limit reached/)).toBeTruthy();
  });
  it("allergen statuses", () => {
    const { rerender } = render(<AllergenDeclarationRow />);
    expect(screen.getByText("May contain")).toBeTruthy();
    rerender(<AllergenDeclarationRow status="contains" />);
    expect(screen.getByText("Contains")).toBeTruthy();
    rerender(<AllergenDeclarationRow status="free" />);
    expect(screen.getByText("Free from")).toBeTruthy();
  });
  it("tier stand select and plural", () => {
    const fn = vi.fn();
    const { rerender } = render(<TierStandOptionRow onSelectedChange={fn} />);
    expect(screen.getByText("2 tiers")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<TierStandOptionRow tiers={1} />);
    expect(screen.getByText("1 tier")).toBeTruthy();
  });
  it("delivery slot choose or full", () => {
    const fn = vi.fn();
    const { rerender } = render(<DeliverySlotRow onChoose={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Choose" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<DeliverySlotRow full />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("collection ready", () => {
    const { rerender } = render(<CollectionTimeRow />);
    expect(screen.getByText("Baking")).toBeTruthy();
    rerender(<CollectionTimeRow ready />);
    expect(screen.getByText("Ready")).toBeTruthy();
  });
  it("tasting box toggle", () => {
    const fn = vi.fn();
    render(<TastingBoxAddOnRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("cutoff labels", () => {
    const { rerender } = render(<CancellationCutoffNoteRow />);
    expect(screen.getByText("2 d 4 h left")).toBeTruthy();
    rerender(<CancellationCutoffNoteRow hoursLeft={10} />);
    expect(screen.getByText("10 h left")).toBeTruthy();
    rerender(<CancellationCutoffNoteRow hoursLeft={0} />);
    expect(screen.getByText("Cutoff passed")).toBeTruthy();
  });
  it("dietary variant switch", () => {
    const fn = vi.fn();
    render(<DietaryVariantOptionRow onSelectedChange={fn} />);
    const sw = screen.getByRole("switch");
    expect(sw.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(sw);
    expect(fn).toHaveBeenCalledWith(true);
    expect(sw.getAttribute("aria-checked")).toBe("true");
  });
  it("transport care defaults and override", () => {
    const { rerender } = render(<CakeTransportCareNoteRow />);
    expect(screen.getByText("Keep flat")).toBeTruthy();
    expect(screen.getByText(/never on a seat/)).toBeTruthy();
    rerender(<CakeTransportCareNoteRow care="chill" />);
    expect(screen.getByText("Keep chilled")).toBeTruthy();
    rerender(<CakeTransportCareNoteRow care="room-temperature" note="Custom note" />);
    expect(screen.getByText("Custom note")).toBeTruthy();
  });
  it("portion guide totals", () => {
    const { rerender } = render(<PortionCutGuideRow />);
    expect(screen.getByText("42 total")).toBeTruthy();
    rerender(<PortionCutGuideRow tiers={[{ name: "Single", portions: 8 }]} />);
    expect(screen.getByText("8 total")).toBeTruthy();
  });
});
