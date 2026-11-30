import * as React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import {
  ItineraryDayTimeline,
  FlightLegCard,
  HotelStayStrip,
  PackingChecklist,
  TripBudgetBar,
  DestinationWeatherStrip,
  VisaChecklistRow,
  TripMembers,
  MapPinList,
  BookingCodeCard,
  CurrencyConverterCard,
  ActivitySuggestionCard,
} from "../src";

beforeAll(() => {
  class IO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  // @ts-expect-error jsdom lacks IntersectionObserver
  global.IntersectionObserver = IO;
});

afterEach(cleanup);

describe("travel and trip planning UI", () => {
  it("ItineraryDayTimeline lists time-stamped stops on a rail", () => {
    render(
      <ItineraryDayTimeline
        aria-label="Day 2"
        day="Day 2 · Jaipur"
        stops={[
          { id: "a", time: "09:00", title: "Amber Fort", detail: "Guide meets at gate" },
          { id: "b", time: "13:00", title: "Lunch at LMB" },
        ]}
      />
    );
    const items = screen.getAllByRole("listitem");
    expect(items.length).toBe(2);
    expect(items[0].textContent).toContain("09:00");
    expect(items[0].textContent).toContain("Amber Fort");
    expect(items[1].textContent).toContain("Lunch at LMB");
  });

  it("FlightLegCard shows codes, times and the layover chip", () => {
    render(
      <FlightLegCard aria-label="Flight" airline="IndiGo" flightNo="6E-204" fromCode="HYD" toCode="JAI" depart="06:20" arrive="10:35" duration="4h 15m" layover="DEL 1h 20m" date="Dec 12" />
    );
    const region = screen.getByRole("region", { name: "Flight" });
    expect(region.textContent).toContain("HYD");
    expect(region.textContent).toContain("JAI");
    expect(region.textContent).toContain("06:20");
    expect(region.textContent).toContain("Layover in DEL 1h 20m");
    expect(region.textContent).toContain("6E-204");
  });

  it("HotelStayStrip lays out dates, nights and check times", () => {
    render(<HotelStayStrip aria-label="Stay" hotel="Trident" area="Hitec City" dates="Dec 12 - 15" nights={3} checkIn="2 PM" checkOut="11 AM" href="#" />);
    const link = screen.getByRole("link");
    expect(link.textContent).toContain("Trident");
    expect(link.textContent).toContain("3 nights");
    expect(link.textContent).toContain("in 2 PM / out 11 AM");
  });

  it("PackingChecklist tracks packed items and progress", () => {
    const onToggle = vi.fn();
    render(
      <PackingChecklist aria-label="Packing" items={[{ id: "p", label: "Passport", packed: true }, { id: "c", label: "Charger" }]} onToggle={onToggle} />
    );
    const bar = screen.getByRole("progressbar");
    expect(bar.getAttribute("aria-valuenow")).toBe("50");
    expect(screen.getByText("1 of 2 packed")).toBeTruthy();
    const charger = screen.getByRole("checkbox", { name: "Charger" });
    fireEvent.click(charger);
    expect(onToggle).toHaveBeenCalledWith("c", true);
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");
  });

  it("TripBudgetBar splits the total across categories", () => {
    render(
      <TripBudgetBar aria-label="Budget" total={50000} categories={[{ label: "Flights", amount: 20000 }, { label: "Stay", amount: 18000 }, { label: "Food", amount: 12000 }]} />
    );
    const region = screen.getByRole("region", { name: "Budget" });
    expect(region.textContent).toContain("₹50,000");
    expect(region.textContent).toContain("₹18,000");
    expect(screen.getByRole("img", { name: /flights ₹20,000/i })).toBeTruthy();
    expect(screen.getAllByRole("listitem").length).toBe(3);
  });

  it("DestinationWeatherStrip speaks each day's forecast", () => {
    render(
      <DestinationWeatherStrip
        aria-label="Weather"
        destination="Jaipur"
        days={[
          { label: "Mon", sky: "sun", high: 31, low: 18 },
          { label: "Tue", sky: "rain", high: 26, low: 17 },
        ]}
      />
    );
    expect(screen.getByRole("listitem", { name: "Mon, Sunny, high 31, low 18 degrees Celsius" })).toBeTruthy();
    expect(screen.getByRole("listitem", { name: /Tue, Rain/ })).toBeTruthy();
  });

  it("VisaChecklistRow colours each document status", () => {
    render(
      <div>
        <VisaChecklistRow aria-label="Passport" document="Passport" note="Valid till Mar 2031" status="ready" />
        <VisaChecklistRow aria-label="Visa" document="Schengen visa" note="Appointment Dec 3" status="pending" />
      </div>
    );
    expect(screen.getByText("Ready").className).toContain("text-success");
    expect(screen.getByText("Pending").className).toContain("text-warning");
    expect(screen.getByRole("region", { name: "Visa" }).textContent).toContain("Appointment Dec 3");
  });

  it("TripMembers stacks avatars with roles and overflow", () => {
    const onSelect = vi.fn();
    render(
      <TripMembers aria-label="Members" title="Travellers" members={[{ id: "a", name: "Asha Rao", role: "Organizer" }, { id: "b", name: "Dev Patel", role: "Viewer" }]} overflow={3} onSelect={onSelect} />
    );
    fireEvent.click(screen.getByRole("button", { name: "Asha Rao, Organizer" }));
    expect(onSelect).toHaveBeenCalledWith("a");
    expect(screen.getByText("+3")).toBeTruthy();
  });

  it("MapPinList reorders stops with labelled buttons", () => {
    const onReorder = vi.fn();
    render(
      <MapPinList aria-label="Route" title="Day route" pins={[{ id: "a", name: "Amber Fort" }, { id: "b", name: "Hawa Mahal" }, { id: "c", name: "City Palace" }]} onReorder={onReorder} />
    );
    expect(screen.getByRole("button", { name: "Move Amber Fort up" }).hasAttribute("disabled")).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Move Hawa Mahal up" }));
    expect(onReorder).toHaveBeenCalledWith(["b", "a", "c"]);
    const items = screen.getAllByRole("listitem");
    expect(items[0].textContent).toContain("Hawa Mahal");
  });

  it("BookingCodeCard copies the code and confirms", () => {
    render(<BookingCodeCard aria-label="Confirmation" label="Flight HYD-JAI" code="XKCD42" note="Booked Nov 24 · Refundable" />);
    expect(screen.getByText("XKCD42")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /copy code/i }));
    expect(screen.getByText("Copied")).toBeTruthy();
  });

  it("CurrencyConverterCard converts by the given rate", () => {
    const onAmountChange = vi.fn();
    render(<CurrencyConverterCard aria-label="Converter" from="USD" to="INR" rate={84.2} defaultAmount={100} rateNote="1 USD = 84.2 INR · Nov 29" onAmountChange={onAmountChange} />);
    const live = screen.getByText(/8,420/);
    expect(live.textContent).toContain("INR");
    fireEvent.change(screen.getByLabelText("Amount in USD"), { target: { value: "50" } });
    expect(onAmountChange).toHaveBeenCalledWith(50);
    expect(screen.getByText(/4,210/)).toBeTruthy();
  });

  it("ActivitySuggestionCard adds once and shows the added state", () => {
    const onAdd = vi.fn();
    render(<ActivitySuggestionCard aria-label="Suggestion" name="Old city walk" kind="Walking tour" duration="3h" price="₹1,200" rating={4.7} onAdd={onAdd} />);
    const region = screen.getByRole("region", { name: "Suggestion" });
    expect(region.textContent).toContain("Walking tour · 3h · ₹1,200 · 4.7 rating");
    const btn = screen.getByRole("button", { name: "Add" });
    fireEvent.click(btn);
    expect(onAdd).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Added" }));
    expect(onAdd).toHaveBeenCalledTimes(1);
  });
});
