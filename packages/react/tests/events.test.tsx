import { describe, expect, it, vi } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TicketTypeSelector } from "../src/components/ticket-type-selector";
import { SeatPriceLegend } from "../src/components/seat-price-legend";
import { AttendeeCheckInRow } from "../src/components/attendee-check-in-row";
import { QrTicketCard } from "../src/components/qr-ticket-card";
import { AgendaSessionRow } from "../src/components/agenda-session-row";
import { SpeakerCard } from "../src/components/speaker-card";
import { SponsorTierGrid } from "../src/components/sponsor-tier-grid";
import { DoorsCountdown, splitRemaining } from "../src/components/doors-countdown";
import { WaitlistJoinCard } from "../src/components/waitlist-join-card";
import { VenueInfoCard } from "../src/components/venue-info-card";
import { BadgePrintPreview } from "../src/components/badge-print-preview";
import { TicketTransferCard } from "../src/components/ticket-transfer-card";
import { WaitlistJoinCardWorker } from "../src/components/waitlist-join-card-worker";

describe("TicketTypeSelector", () => {
  it("steps within stock and totals", async () => {
    const onChange = vi.fn();
    render(<TicketTypeSelector types={[{ id: "ga", name: "General", price: 50, remaining: 2 }, { id: "vip", name: "VIP", price: 200, remaining: 0 }]} onChange={onChange} />);
    expect(screen.getByRole("button", { name: "More VIP" })).toBeDisabled();
    expect(screen.getByText("Sold out")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "More General" }));
    await userEvent.click(screen.getByRole("button", { name: "More General" }));
    expect(screen.getByRole("button", { name: "More General" })).toBeDisabled();
    expect(onChange).toHaveBeenLastCalledWith({ ga: 2 }, 100);
    expect(screen.getByRole("status")).toHaveTextContent("2 tickets$100.00");
    await userEvent.click(screen.getByRole("button", { name: "Fewer General" }));
    expect(screen.getByRole("status")).toHaveTextContent("1 ticket$50.00");
  });
});

describe("SeatPriceLegend", () => {
  it("highlights a section and clears it", async () => {
    const onActiveChange = vi.fn();
    render(<SeatPriceLegend sections={[{ id: "a", name: "Floor", price: 120, color: "#2a6" }, { id: "b", name: "Balcony", price: 60, color: "#26c", available: 0 }]} onActiveChange={onActiveChange} />);
    await userEvent.click(screen.getByRole("button", { name: /Floor/ }));
    expect(onActiveChange).toHaveBeenLastCalledWith("a");
    expect(screen.getByRole("button", { name: /Floor/ })).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(screen.getByRole("button", { name: /Floor/ }));
    expect(onActiveChange).toHaveBeenLastCalledWith(undefined);
    expect(screen.getByText("Sold out")).toBeInTheDocument();
  });
});

describe("AttendeeCheckInRow", () => {
  it("checks in and undoes", async () => {
    const onCheckedInChange = vi.fn();
    render(<AttendeeCheckInRow name="Ana" ticket="VIP" onCheckedInChange={onCheckedInChange} />);
    expect(screen.getByText("Not arrived")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("switch", { name: "Check in Ana" }));
    expect(onCheckedInChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByText("Checked in")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("switch", { name: "Check in Ana" }));
    expect(onCheckedInChange).toHaveBeenLastCalledWith(false);
  });
});

describe("QrTicketCard", () => {
  it("draws the matrix and states validity", () => {
    const { container, rerender } = render(<QrTicketCard event="Fest" holder="Ana" ticketType="VIP" code="AB-123" matrix={[[true, false], [false, true]]} />);
    expect(container.querySelectorAll("rect")).toHaveLength(2);
    expect(screen.getByRole("img", { name: "QR code AB-123" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Valid");
    rerender(<QrTicketCard event="Fest" holder="Ana" ticketType="VIP" code="AB-123" used />);
    expect(screen.getByText("No QR supplied")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Already used");
  });
});

describe("AgendaSessionRow", () => {
  it("names the track and toggles Save", async () => {
    const onSavedChange = vi.fn();
    render(<AgendaSessionRow title="Keynote" time="10:00" track="Main stage" trackColor="#2a6" onSavedChange={onSavedChange} />);
    expect(screen.getByText(/Main stage/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Add to my schedule: Keynote" }));
    expect(onSavedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Remove from my schedule: Keynote" })).toHaveTextContent("Saved");
  });
});

describe("SpeakerCard", () => {
  it("folds a long bio", async () => {
    render(<SpeakerCard name="Ana Ruiz" role="CTO" bio={"x".repeat(200)} />);
    const b = screen.getByRole("button", { name: "Read more" });
    expect(b).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(b);
    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
  });
});

describe("SponsorTierGrid", () => {
  it("groups by tier and links", () => {
    render(<SponsorTierGrid tiers={[{ id: "g", name: "Gold", sponsors: [{ id: "1", name: "Acme", href: "https://a.example" }] }, { id: "s", name: "Silver", sponsors: [{ id: "2", name: "Beta" }] }]} />);
    expect(screen.getByRole("region", { name: "Gold sponsors" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Acme" })).toHaveAttribute("href", "https://a.example");
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });
});

describe("DoorsCountdown", () => {
  it("splits time, ticks and opens", () => {
    expect(splitRemaining(90061000)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 });
    vi.useFakeTimers();
    let t = 0;
    const onDoorsOpen = vi.fn();
    render(<DoorsCountdown doors={3000} now={() => t} onDoorsOpen={onDoorsOpen} />);
    expect(screen.getByRole("status")).toHaveTextContent("Doors open in 0 days 0 hours 0 minutes");
    t = 3500;
    act(() => { vi.advanceTimersByTime(1000); });
    expect(screen.getByRole("status")).toHaveTextContent("Doors are open");
    expect(onDoorsOpen).toHaveBeenCalledTimes(1);
    vi.useRealTimers();
  });
});


describe("VenueInfoCard", () => {
  it("writes access in words", () => {
    render(<VenueInfoCard name="Hall" address="1 Main St" mapHref="#m" access={[{ id: "a", label: "Step-free entrance", detail: "Side door", available: true }, { id: "b", label: "Hearing loop", detail: "None", available: false }]} />);
    expect(screen.getByText("Available")).toBeInTheDocument();
    expect(screen.getByText("Not available")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open in maps" })).toHaveAttribute("href", "#m");
  });
});

describe("BadgePrintPreview", () => {
  it("passes size and copies to print", async () => {
    const onPrint = vi.fn();
    render(<BadgePrintPreview name="Ana Ruiz" event="Fest" badgeType="Speaker" onPrint={onPrint} />);
    await userEvent.selectOptions(screen.getByLabelText("Size"), "cr80");
    fireEvent.change(screen.getByLabelText("Copies"), { target: { value: "3" } });
    await userEvent.click(screen.getByRole("button", { name: "Print badge" }));
    expect(onPrint).toHaveBeenCalledWith({ size: "cr80", copies: 3 });
    expect(screen.getByRole("status")).toHaveTextContent("Sent 3 copies to print.");
  });
});

describe("TicketTransferCard", () => {
  it("needs an email, confirms, then can be cancelled", async () => {
    const onTransfer = vi.fn(), onCancel = vi.fn();
    render(<TicketTransferCard ticket="T-1" event="Fest" onTransfer={onTransfer} onCancel={onCancel} />);
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Recipient email"), "bo@x.co");
    await userEvent.click(screen.getByRole("button", { name: "Continue" }));
    expect(onTransfer).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Transfer ticket" }));
    expect(onTransfer).toHaveBeenCalledWith({ email: "bo@x.co", name: undefined });
    expect(screen.getByRole("status")).toHaveTextContent("Waiting for bo@x.co");
    await userEvent.click(screen.getByRole("button", { name: "Cancel transfer" }));
    expect(onCancel).toHaveBeenCalled();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const WaitlistJoinCard = WaitlistJoinCardWorker;
  it("validates email, joins and leaves", async () => {
    const onJoin = vi.fn();
    render(<WaitlistJoinCard event="Fest" waiting={12} onJoin={onJoin} />);
    await userEvent.click(screen.getByRole("button", { name: "Join waitlist" }));
    expect(screen.getByRole("alert")).toHaveTextContent("valid email");
    await userEvent.type(screen.getByLabelText("Email"), "a@b.co");
    await userEvent.selectOptions(screen.getByLabelText("Tickets"), "2");
    await userEvent.click(screen.getByRole("button", { name: "Join waitlist" }));
    expect(onJoin).toHaveBeenCalledWith({ email: "a@b.co", quantity: 2 });
    expect(screen.getByRole("status")).toHaveTextContent("2 tickets");
    await userEvent.click(screen.getByRole("button", { name: "Leave waitlist" }));
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });
});
