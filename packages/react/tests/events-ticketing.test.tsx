import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  TicketCard, SeatMapPicker, EventLineup, VenueInfoCard, TicketTierSelector,
  CheckInScannerFrame, AttendeeList, EventCountdown, ScheduleTrackTabs,
  TicketOrderSummary, TicketTransferCard, EventFlyerCard,
} from "../src";
import { TicketTierSelectorWorker } from "../src/components/ticket-tier-selector-worker";
import { TicketTransferCardWorker } from "../src/components/ticket-transfer-card-worker";
import { VenueInfoCardWorker } from "../src/components/venue-info-card-worker";

describe("TicketCard", () => {
  it("renders event, holder, seat and reference", () => {
    render(<TicketCard eventName="Aurora Live" when="Fri 12 Dec, 19:00" venue="City Arena" holderName="Maya Bandi" seat="Sec B · Row 4 · Seat 12" ticketType="VIP" reference="TK-991" />);
    expect(screen.getByText("Aurora Live")).toBeInTheDocument();
    expect(screen.getByText("Maya Bandi")).toBeInTheDocument();
    expect(screen.getAllByText("TK-991").length).toBeGreaterThan(0);
  });
});

describe("SeatMapPicker", () => {
  const rows = [
    { row: "A", seats: [{ id: "A1" }, { id: "A2", state: "sold" as const }, null, { id: "A3" }] },
    { row: "B", seats: [{ id: "B1", state: "held" as const }, { id: "B2" }] },
  ];
  it("selects available seats, skips sold/held, reports ids", () => {
    const onChange = vi.fn();
    render(<SeatMapPicker rows={rows} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Seat A1" }));
    expect(onChange).toHaveBeenCalledWith(["A1"]);
    expect(screen.getByRole("button", { name: "Seat A2 sold" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Seat B1 held" })).toBeDisabled();
  });
  it("enforces max and shows the selection", () => {
    render(<SeatMapPicker rows={rows} max={1} />);
    fireEvent.click(screen.getByRole("button", { name: "Seat A1" }));
    fireEvent.click(screen.getByRole("button", { name: "Seat A3" }));
    expect(screen.getByText("A1")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Seat A3" })).toHaveAttribute("aria-pressed", "false");
  });
});

describe("EventLineup", () => {
  it("renders entries and selects", () => {
    const onSelect = vi.fn();
    render(<EventLineup entries={[{ id: "e1", name: "DJ Nova", role: "Headliner", time: "21:00", stage: "Main" }]} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: /dj nova/i }));
    expect(onSelect).toHaveBeenCalledWith("e1");
  });
});



describe("CheckInScannerFrame", () => {
  it("shows the valid state with attendee and reset", () => {
    const onReset = vi.fn();
    render(<CheckInScannerFrame state="valid" attendeeName="Maya Bandi" ticketType="VIP" onReset={onReset} />);
    expect(screen.getByText("Checked in")).toBeInTheDocument();
    expect(screen.getByText(/maya bandi/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /scan next/i }));
    expect(onReset).toHaveBeenCalled();
  });
  it("shows invalid detail", () => {
    render(<CheckInScannerFrame state="invalid" detail="Code not found" />);
    expect(screen.getByText("Invalid ticket")).toBeInTheDocument();
    expect(screen.getByText("Code not found")).toBeInTheDocument();
  });
});

describe("AttendeeList", () => {
  const attendees = [
    { id: "a1", name: "Maya Bandi", ticketType: "VIP", reference: "TK-1", checkedIn: true },
    { id: "a2", name: "Dev Rao", ticketType: "GA", reference: "TK-2" },
  ];
  it("filters by search and toggles check-in", () => {
    const onToggle = vi.fn();
    render(<AttendeeList attendees={attendees} onToggleCheckIn={onToggle} />);
    expect(screen.getByText("1/2 checked in")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText(/search attendees/i), { target: { value: "dev" } });
    expect(screen.queryByText("Maya Bandi")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /check in dev rao/i }));
    expect(onToggle).toHaveBeenCalledWith("a2", true);
  });
});

describe("EventCountdown", () => {
  it("renders the four tiles before the event", () => {
    render(<EventCountdown target={new Date(Date.now() + 90061000)} title="Doors open in" />);
    expect(screen.getByText("Days")).toBeInTheDocument();
    expect(screen.getByText("Sec")).toBeInTheDocument();
  });
  it("shows the started label after the target", () => {
    render(<EventCountdown target={new Date(Date.now() - 1000)} />);
    expect(screen.getByText(/the event has started/i)).toBeInTheDocument();
  });
});

describe("ScheduleTrackTabs", () => {
  const tracks = [
    { id: "t1", label: "Stage A", sessions: [{ id: "s1", title: "Opening", time: "10:00", speaker: "DJ Nova" }] },
    { id: "t2", label: "Stage B", sessions: [{ id: "s2", title: "Talk", time: "11:00", room: "Hall 2" }] },
  ];
  it("switches tracks and selects sessions", () => {
    const onTrackChange = vi.fn();
    const onSelectSession = vi.fn();
    render(<ScheduleTrackTabs tracks={tracks} onTrackChange={onTrackChange} onSelectSession={onSelectSession} />);
    expect(screen.getByText("Opening")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Stage B" }));
    expect(onTrackChange).toHaveBeenCalledWith("t2");
    expect(screen.getByText("Talk")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /talk/i }));
    expect(onSelectSession).toHaveBeenCalledWith("s2");
  });
});

describe("TicketOrderSummary", () => {
  it("renders lines, total and checkout", () => {
    const onCheckout = vi.fn();
    render(<TicketOrderSummary lines={[{ id: "l1", label: "VIP", detail: "2 x ₹2,499", amount: "₹4,998" }, { id: "l2", label: "Fees", amount: "₹150" }]} total="₹5,148" onCheckout={onCheckout} />);
    expect(screen.getByText("₹5,148")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /checkout/i }));
    expect(onCheckout).toHaveBeenCalled();
  });
});


describe("EventFlyerCard", () => {
  it("renders as link CTA and sold-out state", () => {
    render(<EventFlyerCard title="Aurora Live" date="Fri 12 Dec" venue="City Arena" priceFrom="From ₹999" href="/events/aurora" />);
    expect(screen.getByRole("link", { name: /get tickets/i })).toHaveAttribute("href", "/events/aurora");
  });
  it("disables CTA when sold out", () => {
    render(<EventFlyerCard title="Aurora Live" soldOut />);
    expect(screen.getByRole("button", { name: /get tickets/i })).toBeDisabled();
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const VenueInfoCard = VenueInfoCardWorker;
  const TicketTransferCard = TicketTransferCardWorker;
  const TicketTierSelector = TicketTierSelectorWorker;
  const tiers = [
    { id: "ga", name: "General", price: "₹999", remaining: 200 },
    { id: "vip", name: "VIP", price: "₹2,499", perks: ["Front rows", "Lounge"], remaining: 8 },
    { id: "vvip", name: "VVIP", price: "₹9,999", soldOut: true },
  ];
  it("renders details, amenities and directions link", () => {
    render(<VenueInfoCard name="City Arena" address="12 MG Road" capacity="4,500" amenities={["Parking", "Bar"]} directionsHref="/directions" />);
    expect(screen.getByText("City Arena")).toBeInTheDocument();
    expect(screen.getByText("Parking")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /get directions/i })).toHaveAttribute("href", "/directions");
  });

  it("selects a tier as radio and reports it", () => {
    const onSelect = vi.fn();
    render(<TicketTierSelector tiers={tiers} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("radio", { name: /^vip/i }));
    expect(onSelect).toHaveBeenCalledWith("vip");
    expect(screen.getByRole("radio", { name: /^vip/i })).toHaveAttribute("aria-checked", "true");
  });

  it("shows scarcity and disables sold out", () => {
    render(<TicketTierSelector tiers={tiers} />);
    expect(screen.getByText("Only 8 left")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: /vvip/i })).toBeDisabled();
  });

  it("gates transfer on a valid email", () => {
    const onTransfer = vi.fn();
    render(<TicketTransferCard eventName="Aurora Live" seat="B4-12" onTransfer={onTransfer} />);
    const btn = screen.getByRole("button", { name: /transfer ticket/i });
    expect(btn).toBeDisabled();
    fireEvent.change(screen.getByLabelText(/recipient email/i), { target: { value: "dev@example.com" } });
    expect(btn).toBeEnabled();
    fireEvent.click(btn);
    expect(onTransfer).toHaveBeenCalledWith("dev@example.com");
  });
});
