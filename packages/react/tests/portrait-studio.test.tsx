import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { SessionSlotRow } from "../src/components/session-slot-row";
import { PackagePrintCreditRow } from "../src/components/package-print-credit-row";
import { OutfitChangeCountRow } from "../src/components/outfit-change-count-row";
import { FamilyGroupSizeRow } from "../src/components/family-group-size-row";
import { MiniSessionQueueRow } from "../src/components/mini-session-queue-row";
import { UsageLicenceOptionRow } from "../src/components/usage-licence-option-row";
import { RescheduleWeatherNoteRow } from "../src/components/reschedule-weather-note-row";
import { ShotListMustHaveRow } from "../src/components/shot-list-must-have-row";
import { StudioLightingSetupRow } from "../src/components/studio-lighting-setup-row";
import { WardrobeColourAdviceRow } from "../src/components/wardrobe-colour-advice-row";
import { PropRentalOptionRow } from "../src/components/prop-rental-option-row";
import { ClientArrivalWindowChip } from "../src/components/client-arrival-window-chip";

describe("portrait studio", () => {
  it("session slot states and book", () => {
    const fn = vi.fn();
    const { rerender } = render(<SessionSlotRow onBook={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Book" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<SessionSlotRow state="held" />);
    expect(screen.getByText("Held for you")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<SessionSlotRow state="booked" />);
    expect(screen.getByText("Booked")).toBeTruthy();
  });
  it("print credits left and used up", () => {
    const { rerender } = render(<PackagePrintCreditRow />);
    expect(screen.getByText("5 of 8 print credits left")).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("3 of 8 print credits used");
    rerender(<PackagePrintCreditRow usedCredits={8} />);
    expect(screen.getByText("All print credits used")).toBeTruthy();
  });
  it("outfit stepper and extra fee", () => {
    const fn = vi.fn();
    render(<OutfitChangeCountRow onChange={fn} />);
    expect(screen.getByText("2 included")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("More outfits"));
    expect(fn).toHaveBeenCalledWith(3);
    expect(screen.getByText("1 extra, $15 each extra")).toBeTruthy();
  });
  it("family group steppers and large note", () => {
    const fn = vi.fn();
    render(<FamilyGroupSizeRow adults={3} children={3} onChange={fn} />);
    expect(screen.getByText("6 in the portrait")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("More children"));
    expect(fn).toHaveBeenCalledWith({ adults: 3, children: 4 });
    expect(screen.getByText(/Large group/)).toBeTruthy();
    expect((screen.getByLabelText("Fewer adults") as HTMLButtonElement).disabled).toBe(false);
  });
  it("mini queue states", () => {
    const { rerender } = render(<MiniSessionQueueRow />);
    expect(screen.getByText("About 35 min")).toBeTruthy();
    expect(screen.getByLabelText("Position 4")).toBeTruthy();
    rerender(<MiniSessionQueueRow state="next" />);
    expect(screen.getByText("You are next")).toBeTruthy();
    expect(screen.queryByText(/About/)).toBeNull();
    rerender(<MiniSessionQueueRow state="in-studio" />);
    expect(screen.getByText("In the studio")).toBeTruthy();
  });
  it("licence option select", () => {
    const fn = vi.fn();
    render(<UsageLicenceOptionRow onSelectedChange={fn} />);
    const b = screen.getByRole("button");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    expect(b.getAttribute("aria-pressed")).toBe("true");
  });
  it("weather call and reschedule", () => {
    const fn = vi.fn();
    const { rerender } = render(<RescheduleWeatherNoteRow onReschedule={fn} />);
    expect(screen.getByText("Watching")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<RescheduleWeatherNoteRow call="move" onReschedule={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Reschedule" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<RescheduleWeatherNoteRow call="go" />);
    expect(screen.getByText("Going ahead")).toBeTruthy();
  });
  it("shot captured toggle", () => {
    const fn = vi.fn();
    render(<ShotListMustHaveRow onCapturedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Mark captured" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Captured" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("lighting ready toggle", () => {
    const fn = vi.fn();
    render(<StudioLightingSetupRow onReadyChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Set up lights" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Set up" })).toBeTruthy();
  });
  it("wardrobe verdicts", () => {
    const { rerender } = render(<WardrobeColourAdviceRow />);
    expect(screen.getByText("Wear")).toBeTruthy();
    rerender(<WardrobeColourAdviceRow verdict="avoid" colour="Bright white" />);
    expect(screen.getByText("Avoid")).toBeTruthy();
  });
  it("prop add and unavailable", () => {
    const fn = vi.fn();
    const { rerender } = render(<PropRentalOptionRow onAddedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Add" }));
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<PropRentalOptionRow available={false} />);
    expect(screen.getByText("In use for another session")).toBeTruthy();
    expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);
  });
  it("arrival window early, on time, late", () => {
    const { rerender } = render(<ClientArrivalWindowChip />);
    expect(screen.getByText("On time")).toBeTruthy();
    rerender(<ClientArrivalWindowChip offsetMinutes={-5} />);
    expect(screen.getByText("Early")).toBeTruthy();
    rerender(<ClientArrivalWindowChip offsetMinutes={17} />);
    expect(screen.getByText("7 min late")).toBeTruthy();
  });
});
