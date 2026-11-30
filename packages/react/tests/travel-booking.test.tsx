import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  FlightResultRow, SeatMapMini, HotelRoomCard, BookingSummaryCard, CheckInCountdown,
  BaggageAllowanceChips, FareClassSelector, TravellerDetailsRow, ItineraryDayTimeline,
  BoardingPassCard, FlightSegmentList, FlightDelayBanner,
} from "../src";
import { ItineraryDayTimelineWorker } from "../src/components/itinerary-day-timeline-worker";

describe("FlightResultRow", () => {
  it("renders route, price and selects", () => {
    const onSelect = vi.fn();
    render(<FlightResultRow airline="IndiGo" flightNumber="6E-123" departTime="06:20" departCode="BLR" arriveTime="08:30" arriveCode="GOI" duration="2 h 10 m" stops="Non-stop" price="₹5,240" onSelect={onSelect} />);
    expect(screen.getByText("06:20")).toBeInTheDocument();
    expect(screen.getByText("₹5,240")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Select" }));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("SeatMapMini", () => {
  const seats = { "1A": "occupied" as const, "2C": "exit" as const, "3D": "extra-legroom" as const };
  it("picks a seat and skips occupied", () => {
    const onChange = vi.fn();
    render(<SeatMapMini rows={[1, 2, 3]} seats={seats} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Seat 3D extra legroom" }));
    expect(onChange).toHaveBeenCalledWith("3D");
    expect(screen.getByRole("button", { name: "Seat 1A occupied" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Seat 3D extra legroom" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("HotelRoomCard", () => {
  it("renders room details, scarcity and select", () => {
    const onSelect = vi.fn();
    render(<HotelRoomCard name="Deluxe King" bed="1 king bed" size="32 m²" maxGuests={2} perks={["Breakfast", "Sea view"]} pricePerNight="₹4,200" totalPrice="₹8,400" cancellation="Free cancellation until 10 Dec" roomsLeft={2} onSelect={onSelect} />);
    expect(screen.getByText("Deluxe King")).toBeInTheDocument();
    expect(screen.getByText(/only 2 left/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /select room/i }));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe("BookingSummaryCard", () => {
  it("renders lines, total and confirm", () => {
    const onConfirm = vi.fn();
    render(<BookingSummaryCard tripLine="BLR → GOI · 12-14 Dec" lines={[{ id: "l1", label: "Flight", detail: "2 travellers", amount: "₹10,480" }, { id: "l2", label: "Hotel", amount: "₹8,400" }]} total="₹18,880" onConfirm={onConfirm} />);
    expect(screen.getByText("₹18,880")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /confirm booking/i }));
    expect(onConfirm).toHaveBeenCalled();
  });
});

describe("CheckInCountdown", () => {
  it("shows the countdown before opening", () => {
    render(<CheckInCountdown flightLine="6E-123 · BLR to GOI" departureLine="Mon 14 Dec, 06:20" opensAt={new Date(Date.now() + 3600000 * 5)} />);
    expect(screen.getByText(/check-in opens in/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /check in now/i })).not.toBeInTheDocument();
  });
  it("swaps to the check-in action once open", () => {
    render(<CheckInCountdown flightLine="6E-123" opensAt={new Date(Date.now() - 1000)} checkInHref="/checkin" />);
    expect(screen.getByRole("link", { name: /check in now/i })).toHaveAttribute("href", "/checkin");
  });
});

describe("BaggageAllowanceChips", () => {
  it("renders included and not-included allowances", () => {
    render(<BaggageAllowanceChips allowances={[
      { id: "cabin", label: "Cabin bag", allowance: "7 kg" },
      { id: "checked", label: "Checked", allowance: "23 kg", included: false, note: "Add for ₹1,800" },
    ]} />);
    expect(screen.getByText("Cabin bag")).toBeInTheDocument();
    expect(screen.getByText("Not included")).toBeInTheDocument();
  });
});

describe("FareClassSelector", () => {
  it("selects a fare class", () => {
    const onSelect = vi.fn();
    render(<FareClassSelector fares={[
      { id: "eco", name: "Economy", priceNote: "Included" },
      { id: "biz", name: "Business", priceNote: "+₹18,400", perks: ["Lie-flat", "Lounge"] },
    ]} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("radio", { name: /business/i }));
    expect(onSelect).toHaveBeenCalledWith("biz");
    expect(screen.getByRole("radio", { name: /business/i })).toHaveAttribute("aria-checked", "true");
  });
});

describe("TravellerDetailsRow", () => {
  it("edits fields and reports the full record", () => {
    const onChange = vi.fn();
    render(<TravellerDetailsRow index={2} kindLabel="Child" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: "Kai Bandi" } });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ fullName: "Kai Bandi" }));
    expect(screen.getByText("Traveller 2")).toBeInTheDocument();
    expect(screen.getByText("Child")).toBeInTheDocument();
  });
  it("can hide passport fields", () => {
    render(<TravellerDetailsRow index={1} showPassport={false} />);
    expect(screen.queryByLabelText(/passport number/i)).not.toBeInTheDocument();
  });
});


describe("BoardingPassCard", () => {
  it("renders route, seat, group and reference", () => {
    render(<BoardingPassCard passengerName="Maya Bandi" flightNumber="6E-123" fromCode="BLR" toCode="GOI" seat="12A" boardingGroup="2" gate="G4" boardsAt="Boards 05:50" reference="ABC123" />);
    expect(screen.getByText("BLR → GOI")).toBeInTheDocument();
    expect(screen.getByText("12A")).toBeInTheDocument();
    expect(screen.getByText("ABC123")).toBeInTheDocument();
  });
});

describe("FlightSegmentList", () => {
  it("renders segments with layover notes", () => {
    render(<FlightSegmentList segments={[
      { id: "s1", flightNumber: "6E-123", fromCode: "BLR", toCode: "DEL", departTime: "06:20", arriveTime: "09:05", duration: "2 h 45 m" },
      { id: "s2", flightNumber: "6E-456", fromCode: "DEL", toCode: "GOI", departTime: "11:20", arriveTime: "13:50", duration: "2 h 30 m" },
    ]} layovers={{ s1: "2 h 15 m in DEL" }} />);
    expect(screen.getByText("6E-123")).toBeInTheDocument();
    expect(screen.getByText(/layover: 2 h 15 m in DEL/i)).toBeInTheDocument();
  });
});

describe("FlightDelayBanner", () => {
  it("renders delay info with action and dismiss", () => {
    const onAction = vi.fn();
    const onDismiss = vi.fn();
    render(<FlightDelayBanner flightNumber="6E-123" delayLine="Delayed 1 h 40 m" newTimeLine="New departure 08:00" reason="Late inbound aircraft" onAction={onAction} onDismiss={onDismiss} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /see options/i }));
    expect(onAction).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /dismiss/i }));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const ItineraryDayTimeline = ItineraryDayTimelineWorker;
  it("groups items by day with kinds", () => {
    render(<ItineraryDayTimeline days={[{ label: "Day 1 · Mon 12 Dec", items: [
      { id: "i1", time: "06:20", title: "Fly BLR to GOI", kind: "flight" },
      { id: "i2", time: "14:00", title: "Check in", detail: "Beach Resort", kind: "stay" },
    ] }]} />);
    expect(screen.getByText("Day 1 · Mon 12 Dec")).toBeInTheDocument();
    expect(screen.getByText("Fly BLR to GOI")).toBeInTheDocument();
  });
});
