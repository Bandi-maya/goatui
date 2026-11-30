import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { BoardingGateChangeRow } from "../src/components/boarding-gate-change-row";
import { SeatSelectionStatusRow } from "../src/components/seat-selection-status-row";
import { SecurityQueueWaitChip } from "../src/components/security-queue-wait-chip";
import { LoungeAccessRow } from "../src/components/lounge-access-row";
import { PassportVisaDocumentRow } from "../src/components/passport-visa-document-row";
import { CarouselBaggageClaimRow } from "../src/components/carousel-baggage-claim-row";
import { UpgradeOfferRow } from "../src/components/upgrade-offer-row";
import { GroundTransportPickupRow } from "../src/components/ground-transport-pickup-row";
import { BoardingGroupCallRow } from "../src/components/boarding-group-call-row";
import { BaggageDropDeskRow } from "../src/components/baggage-drop-desk-row";
import { CustomsDeclarationStatusRow } from "../src/components/customs-declaration-status-row";
import { TerminalWalkTimeChip } from "../src/components/terminal-walk-time-chip";

describe("airport companion", () => {
  it("gate change shows old gate", () => {
    const { rerender } = render(<BoardingGateChangeRow />);
    expect(screen.getByText("Gate changed")).toBeTruthy();
    expect(screen.getByText("Gate B12")).toBeTruthy();
    rerender(<BoardingGateChangeRow fromGate="C4" toGate="C4" />);
    expect(screen.queryByText("Gate changed")).toBeNull();
  });
  it("seat states and choose", () => {
    const fn = vi.fn();
    const { rerender } = render(<SeatSelectionStatusRow state="unselected" onChoose={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Choose" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<SeatSelectionStatusRow />);
    expect(screen.getByText("Seat held")).toBeTruthy();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<SeatSelectionStatusRow state="confirmed" />);
    expect(screen.getByText("Confirmed")).toBeTruthy();
  });
  it("security queue wait text", () => {
    render(<SecurityQueueWaitChip minutes={32} checkpoint="Fast track" />);
    expect(screen.getByText("32 min")).toBeTruthy();
    expect(screen.getByText("Fast track")).toBeTruthy();
  });
  it("lounge access labels", () => {
    const { rerender } = render(<LoungeAccessRow />);
    expect(screen.getByText("Access included")).toBeTruthy();
    rerender(<LoungeAccessRow access="paid" price="$40 at the door" />);
    expect(screen.getByText("$40 at the door")).toBeTruthy();
    rerender(<LoungeAccessRow access="none" />);
    expect(screen.getByText("No access")).toBeTruthy();
  });
  it("document states", () => {
    const { rerender } = render(<PassportVisaDocumentRow />);
    expect(screen.getByText("Valid")).toBeTruthy();
    rerender(<PassportVisaDocumentRow state="expiring" />);
    expect(screen.getByText("Expiring soon")).toBeTruthy();
    rerender(<PassportVisaDocumentRow state="expired" />);
    expect(screen.getByText("Expired")).toBeTruthy();
    rerender(<PassportVisaDocumentRow state="missing" />);
    expect(screen.getByText("Missing")).toBeTruthy();
  });
  it("carousel status", () => {
    const { rerender } = render(<CarouselBaggageClaimRow />);
    expect(screen.getByText("Bags on the belt")).toBeTruthy();
    expect(screen.getByLabelText("Carousel 7")).toBeTruthy();
    rerender(<CarouselBaggageClaimRow status="waiting" />);
    expect(screen.getByText("Bags on the way")).toBeTruthy();
    rerender(<CarouselBaggageClaimRow status="collected" />);
    expect(screen.getByText("Collected")).toBeTruthy();
  });
  it("upgrade toggle", () => {
    const fn = vi.fn();
    render(<UpgradeOfferRow onAcceptedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Upgrade" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Upgrade added" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("ground transport states", () => {
    const { rerender } = render(<GroundTransportPickupRow />);
    expect(screen.getByText("Booked")).toBeTruthy();
    rerender(<GroundTransportPickupRow state="driver-waiting" />);
    expect(screen.getByText("Driver waiting")).toBeTruthy();
    rerender(<GroundTransportPickupRow state="completed" />);
    expect(screen.getByText("Completed")).toBeTruthy();
  });
  it("boarding group call alerts when called", () => {
    const { rerender } = render(<BoardingGroupCallRow />);
    expect(screen.getByText("Not called yet")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
    rerender(<BoardingGroupCallRow called />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("Now boarding")).toBeTruthy();
  });
  it("bag drop closing", () => {
    const { rerender } = render(<BaggageDropDeskRow />);
    expect(screen.getByText("Closes in 55 min")).toBeTruthy();
    rerender(<BaggageDropDeskRow minutesToClose={20} />);
    expect(screen.getByText("Closes in 20 min")).toBeTruthy();
    rerender(<BaggageDropDeskRow minutesToClose={0} />);
    expect(screen.getByText("Closed")).toBeTruthy();
  });
  it("customs start only when not started", () => {
    const fn = vi.fn();
    const { rerender } = render(<CustomsDeclarationStatusRow onStart={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    expect(fn).toHaveBeenCalledOnce();
    rerender(<CustomsDeclarationStatusRow state="done" />);
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<CustomsDeclarationStatusRow state="officer-check" />);
    expect(screen.getByText("Officer check")).toBeTruthy();
  });
  it("walk time verdicts", () => {
    const { rerender } = render(<TerminalWalkTimeChip />);
    expect(screen.getByText("Plenty of time")).toBeTruthy();
    rerender(<TerminalWalkTimeChip minutesToBoarding={18} />);
    expect(screen.getByText("Tight")).toBeTruthy();
    rerender(<TerminalWalkTimeChip minutesToBoarding={8} />);
    expect(screen.getByText("Run")).toBeTruthy();
  });
});
