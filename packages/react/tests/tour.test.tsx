import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { TourRouteRow } from "../src/components/tour-route-row";
import { TourElevationRow } from "../src/components/tour-elevation-row";
import { TourBikeRow } from "../src/components/tour-bike-row";
import { TourLuggageRow } from "../src/components/tour-luggage-row";
import { TourStopRow } from "../src/components/tour-stop-row";
import { TourVanRow } from "../src/components/tour-van-row";
import { TourPaceRow } from "../src/components/tour-pace-row";
import { TourKitRow } from "../src/components/tour-kit-row";
import { TourWeatherRow } from "../src/components/tour-weather-row";
import { TourMealStopRow } from "../src/components/tour-meal-stop-row";
import { TourPriceRow } from "../src/components/tour-price-row";
import { TourTrackerRow } from "../src/components/tour-tracker-row";

describe("tour family", () => {
  it("TourRouteRow totals the distance", () => {
    render(<TourRouteRow days={[{ id: "1", day: "Day 1", from: "A", to: "B", distance: 54 }, { id: "2", day: "Day 2", from: "B", to: "C", distance: 71 }]} />);
    expect(screen.getByText("2 days, 125 km")).toBeTruthy();
    expect(screen.getByText("Day 2, B to C")).toBeTruthy();
  });
  it("TourElevationRow words the grade", () => {
    const { rerender } = render(<TourElevationRow climb={420} descent={400} grade="easy" />);
    expect(screen.getByText("Easy grade")).toBeTruthy();
    expect(screen.getByText("Climb 420 m, descent 400 m")).toBeTruthy();
    rerender(<TourElevationRow climb={2600} descent={2550} grade="hard" />);
    expect(screen.getByText("Hard grade")).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("Climb 2600 metres of 2000");
  });
  it("TourBikeRow writes out the choice", () => {
    const kfn = vi.fn();
    render(<TourBikeRow onKindChange={kfn} defaultKind="road" defaultSize="m" kinds={[{ id: "road", name: "Road bike", fee: 0 }, { id: "e", name: "Electric bike", fee: 60 }]} sizes={[{ id: "s", label: "S", fits: "155 cm" }, { id: "m", label: "M", fits: "170 cm" }]} />);
    expect(screen.getByText("Road bike, size M")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("radio")[1]);
    expect(kfn).toHaveBeenCalledWith("e");
    expect(screen.getByText("Electric bike, size M, +$60.00")).toBeTruthy();
  });
  it("TourLuggageRow steps bags and the fee", () => {
    const fn = vi.fn();
    render(<TourLuggageRow feePerBag={25} maxBags={2} onBagsChange={fn} />);
    expect(screen.getByText("No luggage transfer")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "More bags" }));
    fireEvent.click(screen.getByRole("button", { name: "More bags" }));
    expect(fn).toHaveBeenLastCalledWith(2);
    expect(screen.getByText("2 bags moved each day, $50.00")).toBeTruthy();
    expect((screen.getByRole("button", { name: "More bags" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("TourStopRow counts stops and nights", () => {
    render(<TourStopRow stops={[{ id: "a", place: "Hillford", name: "Inn", nights: 2 }, { id: "b", place: "Old Mill", name: "Hostel", nights: 1 }]} />);
    expect(screen.getByText("2 stops, 3 nights")).toBeTruthy();
    expect(screen.getByText("Hillford, Inn")).toBeTruthy();
  });
  it("TourVanRow words seats and disables at none", () => {
    const fn = vi.fn();
    const { rerender } = render(<TourVanRow key="a" day="Day 3" seatsLeft={1} onRideChange={fn} />);
    expect(screen.getByText("Only 1 seat left")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Van seat reserved")).toBeTruthy();
    rerender(<TourVanRow key="b" day="Day 4" seatsLeft={0} />);
    expect(screen.getByText("No seats left")).toBeTruthy();
    expect((screen.getByRole("switch") as HTMLButtonElement).disabled).toBe(true);
  });
  it("TourPaceRow disables full groups", () => {
    const fn = vi.fn();
    render(<TourPaceRow onSelectedChange={fn} groups={[{ id: "a", name: "Steady", pace: "18 km/h", riders: 9, capacity: 10 }, { id: "b", name: "Brisk", pace: "22 km/h", riders: 8, capacity: 8 }]} />);
    expect(screen.getByText("1 place left")).toBeTruthy();
    expect(screen.getByText("Full")).toBeTruthy();
    expect((screen.getAllByRole("radio")[1] as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(fn).toHaveBeenCalledWith("a");
  });
  it("TourKitRow totals hired kit", () => {
    const fn = vi.fn();
    render(<TourKitRow onHireChange={fn} pieces={[{ id: "h", name: "Helmet", size: "M", fee: 6 }, { id: "l", name: "Lock", fee: 3 }]} />);
    expect(screen.getByText("Nothing hired")).toBeTruthy();
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    fireEvent.click(screen.getAllByRole("checkbox")[1]);
    expect(fn).toHaveBeenCalledWith("l", true);
    expect(screen.getByText("2 items hired, $9.00")).toBeTruthy();
  });
  it("TourWeatherRow shows the change only when there is one", () => {
    const fn = vi.fn();
    const { rerender } = render(<TourWeatherRow key="a" day="Day 3" forecast="Rain" status="proposed" change="Valley road" onAcknowledgedChange={fn} />);
    expect(screen.getByText("Route change proposed")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Got it" }));
    expect(fn).toHaveBeenCalledWith(true);
    rerender(<TourWeatherRow key="b" day="Day 2" forecast="Dry" status="none" change="Hidden" />);
    expect(screen.getByText("Route unchanged")).toBeTruthy();
    expect(screen.queryByText("Hidden")).toBeNull();
  });
  it("TourMealStopRow words the kind and who pays", () => {
    render(<TourMealStopRow stops={[{ id: "a", time: "12:45", place: "Cafe", kind: "lunch", included: true }, { id: "b", time: "15:00", place: "Bench", kind: "rest" }, { id: "c", time: "18:30", place: "Pub", kind: "lunch" }]} />);
    expect(screen.getByText("Lunch, Included")).toBeTruthy();
    expect(screen.getByText("Rest stop")).toBeTruthy();
    expect(screen.getByText("Lunch, Pay yourself")).toBeTruthy();
  });
  it("TourPriceRow works the total, deposit and balance", () => {
    const fn = vi.fn();
    render(<TourPriceRow price={590} deposit={100} onRidersChange={fn} />);
    expect(screen.getByText("2 riders, $1,180.00")).toBeTruthy();
    expect(screen.getByText("Deposit $200.00, balance $980.00")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Fewer riders" }));
    expect(fn).toHaveBeenCalledWith(1);
    expect((screen.getByRole("button", { name: "Fewer riders" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("TourTrackerRow names the format and passes it on", () => {
    const fn = vi.fn();
    render(<TourTrackerRow className="mx-auto" onGetFile={fn} formats={[{ id: "gpx", name: "GPX" }, { id: "fit", name: "FIT" }]} />);
    expect((screen.getByRole("button", { name: "Choose a format" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    fireEvent.click(screen.getByRole("button", { name: "Get route file, FIT" }));
    expect(fn).toHaveBeenCalledWith("fit");
  });
});
