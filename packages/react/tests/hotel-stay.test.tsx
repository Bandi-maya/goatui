import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CheckInRoomReadyRow } from "../src/components/check-in-room-ready-row";
import { RoomKeyCardIssueRow } from "../src/components/room-key-card-issue-row";
import { GuestRequestHousekeepingRow } from "../src/components/guest-request-housekeeping-row";
import { LateCheckoutOfferRow } from "../src/components/late-checkout-offer-row";
import { BreakfastIncludedChip } from "../src/components/breakfast-included-chip";
import { MinibarChargeRow } from "../src/components/minibar-charge-row";
import { WakeUpCallSlotRow } from "../src/components/wake-up-call-slot-row";
import { FolioBalanceTile } from "../src/components/folio-balance-tile";
import { ShuttlePickupSlotRow } from "../src/components/shuttle-pickup-slot-row";
import { CheckoutExpressInvoiceRow } from "../src/components/checkout-express-invoice-row";
import { GuestPreferenceNoteRow } from "../src/components/guest-preference-note-row";
import { DoNotDisturbToggleRow } from "../src/components/do-not-disturb-toggle-row";

describe("hotel stay", () => {
  it("room ready states", () => {
    const { rerender } = render(<CheckInRoomReadyRow />);
    expect(screen.getByText("Room ready")).toBeTruthy();
    rerender(<CheckInRoomReadyRow ready={false} />);
    expect(screen.getByText("Being prepared")).toBeTruthy();
  });
  it("key card issue and limit", () => {
    const fn = vi.fn();
    const { rerender } = render(<RoomKeyCardIssueRow onIssue={fn} />);
    expect(screen.getByText("1 of 2 cards issued")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Issue card" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<RoomKeyCardIssueRow issued={2} onIssue={fn} />);
    expect((screen.getByRole("button", { name: "Issue card" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("housekeeping statuses", () => {
    const { rerender } = render(<GuestRequestHousekeepingRow />);
    expect(screen.getByText("Requested")).toBeTruthy();
    rerender(<GuestRequestHousekeepingRow status="on-the-way" />);
    expect(screen.getByText("On the way")).toBeTruthy();
    rerender(<GuestRequestHousekeepingRow status="done" />);
    expect(screen.getByText("Done")).toBeTruthy();
  });
  it("late checkout accept", () => {
    const fn = vi.fn();
    render(<LateCheckoutOfferRow onAcceptedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Accepted" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("breakfast chip", () => {
    const { rerender } = render(<BreakfastIncludedChip />);
    expect(screen.getByText("Breakfast included")).toBeTruthy();
    expect(screen.getByText("6:30 to 10:30 AM")).toBeTruthy();
    rerender(<BreakfastIncludedChip included={false} />);
    expect(screen.getByText("Breakfast not included")).toBeTruthy();
    expect(screen.queryByText("6:30 to 10:30 AM")).toBeNull();
  });
  it("minibar charge and dispute", () => {
    const fn = vi.fn();
    render(<MinibarChargeRow onDispute={fn} />);
    expect(screen.getByText("$9.00")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Dispute" }));
    expect(fn).toHaveBeenCalledOnce();
  });
  it("wake up call toggle", () => {
    const fn = vi.fn();
    render(<WakeUpCallSlotRow onSetChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Set call" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Call set" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("folio balance due, settled, credit", () => {
    const { rerender } = render(<FolioBalanceTile />);
    expect(screen.getByText("Balance due")).toBeTruthy();
    expect(screen.getByText("$484.50")).toBeTruthy();
    rerender(<FolioBalanceTile charges={100} payments={100} />);
    expect(screen.getByText("Folio settled")).toBeTruthy();
    rerender(<FolioBalanceTile charges={100} payments={130} />);
    expect(screen.getByText("Credit on folio")).toBeTruthy();
  });
  it("shuttle seats and full", () => {
    const fn = vi.fn();
    const { rerender } = render(<ShuttlePickupSlotRow onBook={fn} />);
    expect(screen.getByText("3 seats left")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Book" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<ShuttlePickupSlotRow seatsLeft={1} />);
    expect(screen.getByText("1 seat left")).toBeTruthy();
    rerender(<ShuttlePickupSlotRow seatsLeft={0} />);
    expect(screen.getByText("Full")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Book" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("express invoice email toggle", () => {
    const fn = vi.fn();
    render(<CheckoutExpressInvoiceRow onEmailedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Email invoice" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Invoice emailed" })).toBeTruthy();
  });
  it("preference note states", () => {
    const { rerender } = render(<GuestPreferenceNoteRow />);
    expect(screen.getByText("Pending")).toBeTruthy();
    rerender(<GuestPreferenceNoteRow honoured />);
    expect(screen.getByText("Honoured")).toBeTruthy();
  });
  it("do not disturb switch", () => {
    const fn = vi.fn();
    render(<DoNotDisturbToggleRow onOnChange={fn} />);
    const sw = screen.getByRole("switch");
    expect(sw.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(sw);
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Housekeeping will skip this room")).toBeTruthy();
  });
});
