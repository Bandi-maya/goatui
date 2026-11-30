import { afterEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { ParkingTimer } from "../src/components/parking-timer";
import { ServiceBookingCard } from "../src/components/service-booking-card";
import { DriveTripSummary } from "../src/components/drive-trip-summary";
import { DrivingScoreCard } from "../src/components/driving-score-card";
import { OdometerReadout } from "../src/components/odometer-readout";
import { ChargeLimitSlider } from "../src/components/charge-limit-slider";

afterEach(() => vi.useRealTimers());
const tick = (n: number) => { for (let i = 0; i < n; i++) act(() => { vi.advanceTimersByTime(1000); }); };

describe("ParkingTimer", () => {
  it("counts down, warns, expires once and extends", () => {
    vi.useFakeTimers();
    const onExpire = vi.fn();
    const onExtend = vi.fn();
    render(<ParkingTimer initialSeconds={302} onExpire={onExpire} onExtend={onExtend} />);
    expect(screen.getByRole("timer")).toHaveTextContent("05:02");
    tick(3);
    expect(screen.getByRole("timer")).toHaveTextContent("04:59");
    expect(screen.getByRole("status")).toHaveTextContent("Under 5 minutes left");
    tick(300);
    expect(screen.getByRole("timer")).toHaveTextContent("Expired");
    expect(onExpire).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Add 15 min" }));
    expect(onExtend).toHaveBeenCalledWith(15);
    expect(screen.getByRole("timer")).toHaveTextContent("15:00");
  });
});

describe("ServiceBookingCard", () => {
  it("needs a service and a slot before booking", () => {
    const onBook = vi.fn();
    render(<ServiceBookingCard services={[{ id: "oil", label: "Oil change", price: 80 }, { id: "tyre", label: "Tyre rotation", price: 40 }]} slots={[{ id: "s1", label: "Mon 10:00" }]} onBook={onBook} />);
    const book = screen.getByRole("button", { name: "Book" });
    expect(book).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: /Tyre rotation/ }));
    expect(book).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Time slot"), { target: { value: "s1" } });
    const go = screen.getByRole("button", { name: "Book · $40" });
    expect(go).toBeEnabled();
    fireEvent.click(go);
    expect(onBook).toHaveBeenCalledWith({ service: { id: "tyre", label: "Tyre rotation", price: 40 }, slot: { id: "s1", label: "Mon 10:00" } });
  });
});

describe("DriveTripSummary", () => {
  it("renders stats as a definition list", () => {
    render(<DriveTripSummary from="Home" to="Office" stats={[{ label: "Distance", value: "18 km" }]} />);
    expect(screen.getByText("Distance").tagName).toBe("DT");
    expect(screen.getByText("18 km").tagName).toBe("DD");
  });
});

describe("DrivingScoreCard", () => {
  it("grades and lists factors", () => {
    render(<DrivingScoreCard score={82} factors={[{ label: "Braking", value: 70 }]} />);
    expect(screen.getByRole("status")).toHaveAccessibleName("Driving score 82 out of 100, Good");
    expect(screen.getByRole("meter", { name: "Braking" })).toHaveAttribute("aria-valuenow", "70");
  });
});

describe("OdometerReadout", () => {
  it("pads digits and reads as one number", () => {
    render(<OdometerReadout value={12345} />);
    expect(screen.getByRole("img")).toHaveAccessibleName("Odometer 12,345 km");
    expect(document.querySelectorAll("span[aria-hidden]").length).toBe(7);
  });
});

describe("ChargeLimitSlider", () => {
  it("changes and updates the hint", () => {
    const onValueChange = vi.fn();
    render(<ChargeLimitSlider onValueChange={onValueChange} />);
    expect(screen.getByText("Good for daily use.")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Charge limit"), { target: { value: "100" } });
    expect(onValueChange).toHaveBeenCalledWith(100);
    expect(screen.getByText(/Best for long trips/)).toBeInTheDocument();
  });
});
