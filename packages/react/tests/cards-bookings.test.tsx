import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { CryptoToken } from "../src/components/crypto-token";
import { HotelBooking } from "../src/components/hotel-booking";
import { FlightStatus } from "../src/components/flight-status";
import { ReservationCard } from "../src/components/reservation-card";
import { WorkoutCard } from "../src/components/workout-card";
import { BookCover } from "../src/components/book-cover";

describe("CryptoToken", () => {
  const timeframes = [
    { key: "24H", candles: [[1, 3, 0, 2], [2, 4, 1, 1]] as const },
    { key: "7D", candles: [[1, 2, 0, 2]] as const },
  ];
  it("switches timeframe and toggles the alert", () => {
    const onTimeframeChange = vi.fn();
    render(<CryptoToken name="Solana" pair="SOL / USD" price="$127.44" change="4.8%" timeframes={timeframes} onTimeframeChange={onTimeframeChange} />);
    expect(screen.getByRole("img", { name: "Candle chart, 24H" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "7D" }));
    expect(onTimeframeChange).toHaveBeenCalledWith("7D");
    expect(screen.getByRole("img", { name: "Candle chart, 7D" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Set price alert" }));
    expect(screen.getByRole("button", { name: "Price alert on" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("HotelBooking", () => {
  it("reprices and clamps nights", () => {
    const onReserve = vi.fn();
    render(<HotelBooking name="Hale House" location="Kyoto" checkIn="Thu 12 Dec" checkOut={(n) => `+${n}`} nightlyRate={100} defaultNights={6} maxNights={7} onReserve={onReserve} formatPrice={(t) => `T${t}`} />);
    expect(screen.getByText("T600")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "One night more" }));
    expect(screen.getByText("T700")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "One night more" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Reserve" }));
    expect(onReserve).toHaveBeenCalledWith(7);
  });
});

describe("FlightStatus", () => {
  it("toggles live and shows details", () => {
    render(<FlightStatus flight="MX 418" from={{ code: "BLR", time: "21:45" }} to={{ code: "SFO", time: "06:10" }} details={[{ label: "Gate", value: "C7" }]} />);
    expect(screen.getByText("C7")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Replay departure" }));
    expect(screen.getByRole("button", { name: "Back to live" })).toBeInTheDocument();
  });
});

describe("ReservationCard", () => {
  it("needs a slot and reports the booking", () => {
    const onRequest = vi.fn();
    render(<ReservationCard restaurant="Osteria Nove" dateLabel="Fri 12 Dec" slots={["19:00", "19:30"]} onRequest={onRequest} />);
    expect(screen.getByRole("button", { name: "Choose a time" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "More guests" }));
    fireEvent.click(screen.getByRole("button", { name: "19:30" }));
    fireEvent.click(screen.getByRole("button", { name: /Request table/ }));
    expect(onRequest).toHaveBeenCalledWith({ party: 3, slot: "19:30" });
  });
});

describe("WorkoutCard", () => {
  it("logs sets up to the target then restarts", () => {
    const onSetsChange = vi.fn();
    render(<WorkoutCard title="Upper body" exercises={[{ name: "Bench", scheme: "4 × 8" }]} targetSets={2} defaultSets={1} onSetsChange={onSetsChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Log a set" }));
    expect(onSetsChange).toHaveBeenLastCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: "Done, restart" }));
    expect(onSetsChange).toHaveBeenLastCalledWith(0);
    expect(screen.getByRole("img", { name: "0 of 2 sets done" })).toBeInTheDocument();
  });
});

describe("BookCover", () => {
  it("opens with Enter and reports it", () => {
    const onOpenChange = vi.fn();
    render(<BookCover title="The Salt Road" author="Amara Osei" excerpt="The road began." onOpenChange={onOpenChange} />);
    const book = screen.getByRole("button", { expanded: false });
    fireEvent.keyDown(book, { key: "Enter" });
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { expanded: true })).toBeInTheDocument();
  });
});
