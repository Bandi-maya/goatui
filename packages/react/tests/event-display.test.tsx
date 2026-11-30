import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { PerforatedTicketCard } from "../src/components/perforated-ticket-card";
import { SeatSelectionSummaryRow } from "../src/components/seat-selection-summary-row";
import { SectionPriceLegend } from "../src/components/section-price-legend";
import { DoorsOpenCountdown } from "../src/components/doors-open-countdown";
import { VenueInfoStrip } from "../src/components/venue-info-strip";
import { OrderSummaryMini } from "../src/components/order-summary-mini";
import { EntryGateStatusChip } from "../src/components/entry-gate-status-chip";

afterEach(() => vi.useRealTimers());

describe("PerforatedTicketCard", () => {
  it("writes out the code and seat", () => {
    render(<PerforatedTicketCard event="Indie Night" date="Sat 14 Dec, 7 PM" venue="Hall 3" seat="Section B, Row 4, Seat 12" code="TK-4821-XQ" />);
    expect(screen.getByRole("article", { name: "Ticket for Indie Night" })).toBeInTheDocument();
    expect(screen.getByText("TK-4821-XQ")).toBeInTheDocument();
    expect(screen.getByText("Section B, Row 4, Seat 12")).toBeInTheDocument();
  });
});

describe("SeatSelectionSummaryRow", () => {
  it("adds seat prices in cents and clears", () => {
    const onClear = vi.fn();
    render(<SeatSelectionSummaryRow seats={[{ label: "B4", price: 45.5 }, { label: "B5", price: 45.5 }]} onClear={onClear} />);
    expect(screen.getByText("2 seats · $91.00")).toBeInTheDocument();
    expect(screen.getByText("B4, B5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear seats" }));
    expect(onClear).toHaveBeenCalled();
  });
  it("says when empty and uses the singular", () => {
    const { rerender } = render(<SeatSelectionSummaryRow seats={[]} onClear={() => {}} />);
    expect(screen.getByText("No seats selected")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<SeatSelectionSummaryRow seats={[{ label: "A1", price: 10 }]} />);
    expect(screen.getByText("1 seat · $10.00")).toBeInTheDocument();
  });
});

describe("SectionPriceLegend", () => {
  it("lists prices and writes Sold out", () => {
    render(<SectionPriceLegend sections={[{ section: "Floor", price: 80 }, { section: "Balcony", price: 45, soldOut: true }]} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
    expect(screen.getByText("$80.00")).toBeInTheDocument();
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});

describe("DoorsOpenCountdown", () => {
  const doors = Date.UTC(2026, 11, 14, 18, 0, 0);
  it("formats hours and minutes from a given now", () => {
    render(<DoorsOpenCountdown doorsAt={doors} now={doors - (2 * 3600 + 5 * 60 + 9) * 1000} />);
    expect(screen.getByText("02:05:09")).toBeInTheDocument();
    expect(screen.getByText("Doors open in 2 h 05 m")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Doors open in 2 hours 5 minutes");
  });
  it("switches to minutes and seconds under an hour", () => {
    render(<DoorsOpenCountdown doorsAt={doors} now={doors - 125 * 1000} />);
    expect(screen.getByText("Doors open in 2 m 05 s")).toBeInTheDocument();
  });
  it("says open at and after doors", () => {
    render(<DoorsOpenCountdown doorsAt={new Date(doors)} now={doors + 1000} />);
    expect(screen.getByText("Open now")).toBeInTheDocument();
    expect(screen.getAllByText("Doors are open").length).toBeGreaterThan(0);
  });
  it("ticks itself when now is omitted", () => {
    vi.useFakeTimers();
    vi.setSystemTime(doors - 3000);
    render(<DoorsOpenCountdown doorsAt={doors} />);
    expect(screen.getByText("00:00:03")).toBeInTheDocument();
    for (let i = 0; i < 3; i++) act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByText("Open now")).toBeInTheDocument();
  });
});

describe("VenueInfoStrip", () => {
  it("links to the map in a new tab and says so", () => {
    render(<VenueInfoStrip name="Hall 3" address="14 Harbour Road" mapHref="https://maps.example.com/x" />);
    const a = screen.getByRole("link", { name: "Open in maps (opens in a new tab)" });
    expect(a).toHaveAttribute("target", "_blank");
    expect(a).toHaveAttribute("rel", "noopener noreferrer");
  });
  it("has no link without a href", () => {
    render(<VenueInfoStrip name="Hall 3" address="x" />);
    expect(screen.queryByRole("link")).toBeNull();
  });
});

describe("OrderSummaryMini", () => {
  it("adds tickets, fees and discount in cents", () => {
    render(<OrderSummaryMini items={[{ label: "General", quantity: 2, unitPrice: 45.5 }]} fees={[{ label: "Service fee", amount: 6.3 }, { label: "Facility fee", amount: 2.1 }]} discount={10} />);
    expect(screen.getByText("2 × General").nextSibling).toHaveTextContent("$91.00");
    expect(screen.getByText("-$10.00")).toBeInTheDocument();
    expect(screen.getByText("Total").nextSibling).toHaveTextContent("$89.40");
  });
  it("never goes below zero", () => {
    render(<OrderSummaryMini items={[{ label: "Free", quantity: 1, unitPrice: 5 }]} discount={20} />);
    expect(screen.getByText("Total").nextSibling).toHaveTextContent("$0.00");
  });
});

describe("EntryGateStatusChip", () => {
  it("writes the status", () => {
    const { rerender } = render(<EntryGateStatusChip gate="Gate A" status="open" />);
    expect(screen.getByRole("status")).toHaveTextContent("Gate A" + "Open");
    rerender(<EntryGateStatusChip gate="Gate B" status="busy" waitMinutes={12} />);
    expect(screen.getByRole("status")).toHaveTextContent("Busy · about 12 min wait");
    rerender(<EntryGateStatusChip gate="Gate C" status="closed" />);
    expect(screen.getByRole("status")).toHaveTextContent("Closed");
  });
});
