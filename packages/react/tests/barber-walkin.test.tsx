import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { StylistChairStatusRow } from "../src/components/stylist-chair-status-row";
import { StyleReferencePhotoSlotTile } from "../src/components/style-reference-photo-slot-tile";
import { ProductUpsellRow } from "../src/components/product-upsell-row";
import { NoShowPolicyNoteRow } from "../src/components/no-show-policy-note-row";
import { BarberSpecialtyChip } from "../src/components/barber-specialty-chip";
import { GuardLengthPickerRow } from "../src/components/guard-length-picker-row";
import { HairColorFormulaCard } from "../src/components/hair-color-formula-card";
import { PatchTestStatusRow } from "../src/components/patch-test-status-row";
import { HairTypeProfileTile } from "../src/components/hair-type-profile-tile";
import { BusyHoursStripTile } from "../src/components/busy-hours-strip-tile";
import { ColorProcessingStageRow } from "../src/components/color-processing-stage-row";
import { ChairTimeSummaryTile } from "../src/components/chair-time-summary-tile";

describe("StylistChairStatusRow", () => {
  it("shows chair, stylist and state", () => {
    render(<StylistChairStatusRow chair="Chair 2" stylist="Imran Qureshi" state="free" />);
    expect(screen.getByText("Chair 2")).toBeTruthy();
    expect(screen.getByText("Free now")).toBeTruthy();
  });
});
describe("StyleReferencePhotoSlotTile", () => {
  it("adds when empty and labels when filled", () => {
    const onAdd = vi.fn();
    const { rerender } = render(<StyleReferencePhotoSlotTile label="Side" onAdd={onAdd} />);
    fireEvent.click(screen.getByRole("button", { name: "Add Side reference photo" }));
    expect(onAdd).toHaveBeenCalledOnce();
    rerender(<StyleReferencePhotoSlotTile label="Side" filled caption="Taper" />);
    expect(screen.getByRole("button", { name: "Side reference photo: Taper" })).toBeTruthy();
  });
});
describe("ProductUpsellRow", () => {
  it("toggles add to bill", () => {
    const onToggle = vi.fn();
    render(<ProductUpsellRow onToggle={onToggle} />);
    const b = screen.getByRole("button", { name: "Add to bill" });
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(onToggle).toHaveBeenCalledWith(true);
  });
});
describe("NoShowPolicyNoteRow", () => {
  it("renders grace and fee", () => {
    render(<NoShowPolicyNoteRow graceMinutes={10} feePct={50} />);
    expect(screen.getByRole("note")).toBeTruthy();
    expect(screen.getByText("10 min")).toBeTruthy();
    expect(screen.getByText("50%")).toBeTruthy();
  });
});
describe("BarberSpecialtyChip", () => {
  it("renders specialty and years", () => {
    render(<BarberSpecialtyChip specialty="Skin fades" years={8} />);
    expect(screen.getByText("Skin fades")).toBeTruthy();
    expect(screen.getByText("8 yr")).toBeTruthy();
  });
});
describe("GuardLengthPickerRow", () => {
  it("selects a guard", () => {
    const onGuardChange = vi.fn();
    render(<GuardLengthPickerRow onGuardChange={onGuardChange} />);
    const r = screen.getByRole("radio", { name: "Guard 5, 15 mm" });
    expect(r.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(r);
    expect(onGuardChange).toHaveBeenCalledWith(5);
    expect(screen.getByRole("radio", { name: "Guard 5, 15 mm" }).getAttribute("aria-checked")).toBe("true");
  });
});
describe("HairColorFormulaCard", () => {
  it("renders formula rows", () => {
    render(<HairColorFormulaCard developerVolume={20} processingMinutes={35} />);
    expect(screen.getByText("20 vol")).toBeTruthy();
    expect(screen.getByText("35 min")).toBeTruthy();
  });
});
describe("PatchTestStatusRow", () => {
  it("rebooks only when expired", () => {
    const onRebook = vi.fn();
    const { rerender } = render(<PatchTestStatusRow onRebook={onRebook} />);
    expect(screen.getByText("Valid")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Rebook test" })).toBeNull();
    rerender(<PatchTestStatusRow expired onRebook={onRebook} />);
    fireEvent.click(screen.getByRole("button", { name: "Rebook test" }));
    expect(onRebook).toHaveBeenCalledOnce();
  });
});
describe("HairTypeProfileTile", () => {
  it("renders facts", () => {
    render(<HairTypeProfileTile hairType="Wavy, 2B" density="High" porosity="Medium" />);
    expect(screen.getByText("Wavy, 2B")).toBeTruthy();
    expect(screen.getByText("High")).toBeTruthy();
  });
});
describe("BusyHoursStripTile", () => {
  it("names the quietest hour", () => {
    render(<BusyHoursStripTile day="Sunday" hours={[{ hour: "10", load: 80 }, { hour: "2", load: 10 }]} />);
    expect(screen.getByRole("img", { name: /quietest around 2/ })).toBeTruthy();
  });
});
describe("ColorProcessingStageRow", () => {
  it("reports stage in progressbar", () => {
    render(<ColorProcessingStageRow client="Neha" stage="applying" />);
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("2");
    expect(bar.getAttribute("aria-label")).toContain("Applying");
  });
});
describe("ChairTimeSummaryTile", () => {
  it("sums minutes", () => {
    render(<ChairTimeSummaryTile services={[{ name: "Cut", minutes: 30 }, { name: "Beard", minutes: 15 }]} />);
    expect(screen.getByText("45 min")).toBeTruthy();
  });
});
