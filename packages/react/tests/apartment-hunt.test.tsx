import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ListingShortlistRow } from "../src/components/listing-shortlist-row";
import { ViewingSlotRow } from "../src/components/viewing-slot-row";
import { RentBreakdownTile } from "../src/components/rent-breakdown-tile";
import { CommuteTimeChip } from "../src/components/commute-time-chip";
import { ProsConsNoteRow } from "../src/components/pros-cons-note-row";
import { LandlordReplyStatusRow } from "../src/components/landlord-reply-status-row";
import { LeaseTermPickerRow } from "../src/components/lease-term-picker-row";
import { NeighbourhoodScoreTile } from "../src/components/neighbourhood-score-tile";
import { MoveInDateRow } from "../src/components/move-in-date-row";
import { DepositAmountTile } from "../src/components/deposit-amount-tile";
import { ReferenceRequestRow } from "../src/components/reference-request-row";
import { OfferDeadlineRow } from "../src/components/offer-deadline-row";

describe("ListingShortlistRow", () => {
  it("toggles shortlist", () => {
    const onToggleSave = vi.fn();
    render(<ListingShortlistRow saved={false} onToggleSave={onToggleSave} />);
    const b = screen.getByRole("button", { name: "Shortlist" });
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(onToggleSave).toHaveBeenCalledWith(true);
  });
});
describe("ViewingSlotRow", () => {
  it("confirms", () => {
    const onConfirm = vi.fn();
    render(<ViewingSlotRow onConfirm={onConfirm} />);
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });
});
describe("RentBreakdownTile", () => {
  it("sums lines", () => {
    render(<RentBreakdownTile lines={[{ label: "Base rent", amount: 1000 }, { label: "Parking", amount: 500 }]} />);
    expect(screen.getByText("1,500")).toBeTruthy();
    expect(screen.getByText("Parking")).toBeTruthy();
  });
});
describe("CommuteTimeChip", () => {
  it("shows minutes and mode", () => {
    render(<CommuteTimeChip mode="walk" minutes={12} destination="school" />);
    expect(screen.getByText("12 min")).toBeTruthy();
    expect(screen.getByText(/Walk to school/)).toBeTruthy();
  });
});
describe("ProsConsNoteRow", () => {
  it("renders both lists", () => {
    render(<ProsConsNoteRow pros={["Balcony"]} cons={["Noise"]} />);
    expect(screen.getByText(/Balcony/)).toBeTruthy();
    expect(screen.getByText(/Noise/)).toBeTruthy();
  });
});
describe("LandlordReplyStatusRow", () => {
  it("nudges while waiting only", () => {
    const onNudge = vi.fn();
    const { rerender } = render(<LandlordReplyStatusRow status="waiting" onNudge={onNudge} />);
    fireEvent.click(screen.getByRole("button", { name: "Nudge" }));
    expect(onNudge).toHaveBeenCalledOnce();
    rerender(<LandlordReplyStatusRow status="replied" onNudge={onNudge} />);
    expect(screen.queryByRole("button", { name: "Nudge" })).toBeNull();
  });
});
describe("LeaseTermPickerRow", () => {
  it("selects a term", () => {
    const onMonthsChange = vi.fn();
    render(<LeaseTermPickerRow onMonthsChange={onMonthsChange} />);
    const r = screen.getByRole("radio", { name: /24 months/ });
    expect(r.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(r);
    expect(onMonthsChange).toHaveBeenCalledWith(24);
    expect(screen.getByRole("radio", { name: /24 months/ }).getAttribute("aria-checked")).toBe("true");
  });
});
describe("NeighbourhoodScoreTile", () => {
  it("computes overall and bars", () => {
    render(<NeighbourhoodScoreTile scores={[{ label: "Transit", score: 90 }, { label: "Parks", score: 70 }]} />);
    expect(screen.getByText("80")).toBeTruthy();
    expect(screen.getByRole("progressbar", { name: "Transit: 90 of 100" })).toBeTruthy();
  });
});
describe("MoveInDateRow", () => {
  it("toggles flexibility", () => {
    const onFlexibleChange = vi.fn();
    render(<MoveInDateRow onFlexibleChange={onFlexibleChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Fixed date" }));
    expect(onFlexibleChange).toHaveBeenCalledWith(true);
  });
});
describe("DepositAmountTile", () => {
  it("shows amount and months", () => {
    render(<DepositAmountTile amount={100000} months={2} />);
    expect(screen.getByText(/1,00,000/)).toBeTruthy();
    expect(screen.getByText("2 months rent")).toBeTruthy();
  });
});
describe("ReferenceRequestRow", () => {
  it("reminds then shows received", () => {
    const onRemind = vi.fn();
    const { rerender } = render(<ReferenceRequestRow onRemind={onRemind} />);
    fireEvent.click(screen.getByRole("button", { name: "Send reminder" }));
    expect(onRemind).toHaveBeenCalledOnce();
    rerender(<ReferenceRequestRow received />);
    expect(screen.getByText("Received")).toBeTruthy();
  });
});
describe("OfferDeadlineRow", () => {
  it("fires offer", () => {
    const onOffer = vi.fn();
    render(<OfferDeadlineRow otherApplicants={3} onOffer={onOffer} />);
    expect(screen.getByText(/other applicants/)).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Make offer" }));
    expect(onOffer).toHaveBeenCalledOnce();
  });
});
