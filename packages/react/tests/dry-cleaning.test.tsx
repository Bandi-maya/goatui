import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { GarmentTagNumberRow } from "../src/components/garment-tag-number-row";
import { StainTreatmentNoteRow } from "../src/components/stain-treatment-note-row";
import { AlterationMeasurementNoteRow } from "../src/components/alteration-measurement-note-row";
import { GarmentBagStorageRow } from "../src/components/garment-bag-storage-row";
import { SubscriptionPickupDayRow } from "../src/components/subscription-pickup-day-row";
import { MissingButtonReplacementRow } from "../src/components/missing-button-replacement-row";
import { CollectedBySomeoneElseRow } from "../src/components/collected-by-someone-else-row";
import { UncollectedItemNoticeRow } from "../src/components/uncollected-item-notice-row";
import { SeasonalStorageRow } from "../src/components/seasonal-storage-row";
import { HangerOrFoldChoiceRow } from "../src/components/hanger-or-fold-choice-row";
import { PressOnlyServiceOptionRow } from "../src/components/press-only-service-option-row";
import { LostTicketReplacementNoteRow } from "../src/components/lost-ticket-replacement-note-row";

describe("dry cleaning", () => {
  it("tag stages", () => {
    const { rerender } = render(<GarmentTagNumberRow />);
    expect(screen.getByText("Received")).toBeTruthy();
    rerender(<GarmentTagNumberRow stage="in-process" />);
    expect(screen.getByText("In process")).toBeTruthy();
    rerender(<GarmentTagNumberRow stage="ready" tag="Tag 5" />);
    expect(screen.getByText("Ready")).toBeTruthy();
    expect(screen.getByText("Tag 5")).toBeTruthy();
  });
  it("stain outcomes", () => {
    const { rerender } = render(<StainTreatmentNoteRow />);
    expect(screen.getByText("Faded")).toBeTruthy();
    rerender(<StainTreatmentNoteRow outcome="removed" />);
    expect(screen.getByText("Removed")).toBeTruthy();
    rerender(<StainTreatmentNoteRow outcome="remains" />);
    expect(screen.getByText("Remains")).toBeTruthy();
  });
  it("alteration confirmed", () => {
    const { rerender } = render(<AlterationMeasurementNoteRow />);
    expect(screen.getByText("To confirm")).toBeTruthy();
    rerender(<AlterationMeasurementNoteRow confirmed />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("bag released", () => {
    const { rerender } = render(<GarmentBagStorageRow />);
    expect(screen.getByText("In store")).toBeTruthy();
    rerender(<GarmentBagStorageRow released />);
    expect(screen.getByText("Released")).toBeTruthy();
  });
  it("subscription paused", () => {
    const { rerender } = render(<SubscriptionPickupDayRow />);
    expect(screen.getByText("Active")).toBeTruthy();
    rerender(<SubscriptionPickupDayRow paused />);
    expect(screen.getByText("Paused")).toBeTruthy();
  });
  it("button add", () => {
    const fn = vi.fn();
    render(<MissingButtonReplacementRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Added" })).toBeTruthy();
  });
  it("collected by id check", () => {
    const { rerender } = render(<CollectedBySomeoneElseRow />);
    expect(screen.getByText("Awaiting ID")).toBeTruthy();
    rerender(<CollectedBySomeoneElseRow verified />);
    expect(screen.getByText("ID checked")).toBeTruthy();
  });
  it("uncollected days", () => {
    const { rerender } = render(<UncollectedItemNoticeRow />);
    expect(screen.getByText("9 days waiting").className).toContain("bg-muted");
    rerender(<UncollectedItemNoticeRow daysWaiting={20} />);
    expect(screen.getByText("20 days waiting").className).toContain("warning");
    rerender(<UncollectedItemNoticeRow daysWaiting={45} />);
    expect(screen.getByText("45 days waiting").className).toContain("destructive");
  });
  it("seasonal select", () => {
    const fn = vi.fn();
    render(<SeasonalStorageRow onSelectedChange={fn} />);
    expect(screen.getByText("$45")).toBeTruthy();
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("hanger select", () => {
    const fn = vi.fn();
    render(<HangerOrFoldChoiceRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("press only select", () => {
    const fn = vi.fn();
    render(<PressOnlyServiceOptionRow onSelectedChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it("lost ticket reissued", () => {
    const { rerender } = render(<LostTicketReplacementNoteRow />);
    expect(screen.getByText("Pending")).toBeTruthy();
    rerender(<LostTicketReplacementNoteRow reissued />);
    expect(screen.getByText("Reissued")).toBeTruthy();
  });
});
