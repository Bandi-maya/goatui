import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { CrossingFareRow } from "../src/components/crossing-fare-row";
import { VehicleOnBoardRow } from "../src/components/vehicle-on-board-row";
import { FootPassengerRow } from "../src/components/foot-passenger-row";
import { SailingClassRow } from "../src/components/sailing-class-row";
import { SailingDelayRow } from "../src/components/sailing-delay-row";
import { CheckinClosingRow } from "../src/components/checkin-closing-row";
import { PetOnBoardRow } from "../src/components/pet-on-board-row";
import { BikeLuggageRow } from "../src/components/bike-luggage-row";
import { BoardingGroupRow } from "../src/components/boarding-group-row";
import { MealPreorderRow } from "../src/components/meal-preorder-row";
import { ReturnFlexRow } from "../src/components/return-flex-row";
import { GateBerthRow } from "../src/components/gate-berth-row";

describe("ferry family", () => {
  it("CrossingFareRow toggles and words the fare", () => {
    const fn = vi.fn();
    render(<CrossingFareRow departs="09:30" arrives="11:15" duration="1 h 45 min" route="Quay to Pier" fare={24} onSelectedChange={fn} />);
    expect(screen.getByText("09:30 to 11:15")).toBeTruthy();
    expect(screen.getByText("1 h 45 min, Quay to Pier")).toBeTruthy();
    expect(screen.getByText("$24.00 per adult")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Choose sailing" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("$24.00 per adult, Selected")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Selected, undo" }).getAttribute("aria-pressed")).toBe("true");
  });
  it("VehicleOnBoardRow picks a vehicle or none", () => {
    const fn = vi.fn();
    render(<VehicleOnBoardRow defaultSelected="car" onSelectedChange={fn} vehicles={[{ id: "car", name: "Car", limit: "up to 5.5 m long", fare: 65 }, { id: "bike", name: "Motorbike", fare: 0 }]} />);
    expect(screen.getByText("$65.00, up to 5.5 m long")).toBeTruthy();
    expect(screen.getByText("No charge")).toBeTruthy();
    expect(screen.getAllByRole("radio").length).toBe(3);
    fireEvent.click(screen.getByRole("radio", { name: /No vehicle/ }));
    expect(fn).toHaveBeenLastCalledWith("none");
    expect(screen.getAllByText("Selected").length).toBe(1);
    fireEvent.keyDown(screen.getByRole("radio", { name: /No vehicle/ }), { key: "ArrowRight" });
    expect(fn).toHaveBeenLastCalledWith("car");
  });
  it("FootPassengerRow steps and totals the party", () => {
    const fn = vi.fn();
    render(<FootPassengerRow adultFare={24} childFare={12} childAges="ages 5 to 15" max={2} onChildCountChange={fn} />);
    expect(screen.getByText("1 adult, 0 children, $24.00")).toBeTruthy();
    expect(screen.getByText("$12.00 each, ages 5 to 15")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add one child" }));
    expect(fn).toHaveBeenLastCalledWith(1);
    fireEvent.click(screen.getByRole("button", { name: "Add one adult" }));
    expect(screen.getByText("2 adults, 1 child, $60.00")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Add one adult" }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Remove one child" }));
    expect((screen.getByRole("button", { name: "Remove one child" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("FootPassengerRow stays controlled", () => {
    render(<FootPassengerRow adultFare={10} childFare={5} adultCount={1} childCount={0} />);
    fireEvent.click(screen.getByRole("button", { name: "Add one adult" }));
    expect(screen.getByText("1 adult, 0 children, $10.00")).toBeTruthy();
  });
  it("SailingClassRow words places left and disables sold out", () => {
    const fn = vi.fn();
    render(<SailingClassRow onSelectedChange={fn} classes={[{ id: "a", name: "Seat", left: 84 }, { id: "b", name: "Recliner", extra: 12, left: 2, detail: "Reserved" }, { id: "c", name: "Cabin", extra: 55, left: 0 }]} />);
    expect(screen.getByText("Seat, No extra")).toBeTruthy();
    expect(screen.getByText("84 places left")).toBeTruthy();
    expect(screen.getByText("Recliner, +$12.00")).toBeTruthy();
    expect(screen.getByText("Only 2 left")).toBeTruthy();
    expect(screen.getByText("Sold out")).toBeTruthy();
    expect((screen.getByRole("radio", { name: /Cabin/ }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: /Recliner/ }));
    expect(fn).toHaveBeenCalledWith("b");
  });
  it("SailingDelayRow words each status", () => {
    const { rerender } = render(<SailingDelayRow sailing="09:30 Quay" status="on-time" />);
    expect(screen.getByText("On time")).toBeTruthy();
    rerender(<SailingDelayRow sailing="13:00 Quay" status="delayed" delayMinutes={25} newDeparture="13:25" note="Late vessel" />);
    expect(screen.getByText("Delayed by 25 min")).toBeTruthy();
    expect(screen.getByText("Now departing 13:25")).toBeTruthy();
    expect(screen.getByText("Late vessel")).toBeTruthy();
    rerender(<SailingDelayRow sailing="18:30 Quay" status="cancelled" newDeparture="x" />);
    expect(screen.getByText("Cancelled")).toBeTruthy();
    expect(screen.queryByText("Now departing x")).toBeNull();
  });
  it("CheckinClosingRow words open, closing soon and closed", () => {
    const { rerender } = render(<CheckinClosingRow sailing="09:30 Quay" minutesLeft={80} closesAt="08:45" />);
    expect(screen.getByText("Check in open, 1 h 20 min left")).toBeTruthy();
    expect(screen.getByText("Closes 08:45")).toBeTruthy();
    rerender(<CheckinClosingRow sailing="x" minutesLeft={12} />);
    expect(screen.getByText("Closing soon, 12 min left")).toBeTruthy();
    rerender(<CheckinClosingRow sailing="x" minutesLeft={120} />);
    expect(screen.getByText("Check in open, 2 h left")).toBeTruthy();
    rerender(<CheckinClosingRow sailing="x" minutesLeft={-1} />);
    expect(screen.getByText("Check in closed")).toBeTruthy();
  });
  it("PetOnBoardRow words places, disables full and offers none", () => {
    const fn = vi.fn();
    render(<PetOnBoardRow onSelectedChange={fn} places={[{ id: "k", name: "Kennel deck", fee: 15, left: 2 }, { id: "c", name: "Cabin", fee: 25, left: 0 }, { id: "v", name: "Vehicle", fee: 0, left: 1 }]} />);
    expect(screen.getByText("$15.00, 2 places left")).toBeTruthy();
    expect(screen.getByText("$25.00, Full")).toBeTruthy();
    expect(screen.getByText("No fee, 1 place left")).toBeTruthy();
    expect((screen.getByRole("radio", { name: /Cabin/ }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole("radio", { name: /No pet/ }));
    expect(fn).toHaveBeenCalledWith("none");
    expect(screen.getAllByText("Selected").length).toBe(1);
  });
  it("BikeLuggageRow counts extras after included bags", () => {
    const fn = vi.fn();
    render(<BikeLuggageRow bikeFee={6} bagFee={3} bagsIncluded={2} defaultBags={2} onBikesChange={fn} />);
    expect(screen.getByText("0 bikes, 2 bags, $0.00 in extras")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add one bag" }));
    expect(screen.getByText("0 bikes, 3 bags, $3.00 in extras")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add one bike" }));
    expect(fn).toHaveBeenLastCalledWith(1);
    expect(screen.getByText("1 bike, 3 bags, $9.00 in extras")).toBeTruthy();
  });
  it("BoardingGroupRow words each state", () => {
    const { rerender } = render(<BoardingGroupRow group="B" who="Vehicles, rows 5 to 8" state="waiting" starts="09:05" />);
    expect(screen.getByText("Waiting, starts 09:05")).toBeTruthy();
    expect(screen.getByText("Group B")).toBeTruthy();
    rerender(<BoardingGroupRow group="B" who="x" state="boarding" starts="09:05" />);
    expect(screen.getByText("Boarding now")).toBeTruthy();
    rerender(<BoardingGroupRow group="B" who="x" state="closed" />);
    expect(screen.getByText("Boarding closed")).toBeTruthy();
  });
  it("MealPreorderRow steps meals and totals the order", () => {
    const fn = vi.fn();
    render(<MealPreorderRow max={2} onQuantitiesChange={fn} meals={[{ id: "f", name: "Fish", price: 9.5 }, { id: "v", name: "Curry", price: 8.5, note: "Vegetarian" }]} />);
    expect(screen.getByText("No meals ordered")).toBeTruthy();
    expect(screen.getByText("$8.50, Vegetarian")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Add one Fish" }));
    fireEvent.click(screen.getByRole("button", { name: "Add one Fish" }));
    fireEvent.click(screen.getByRole("button", { name: "Add one Curry" }));
    expect(fn).toHaveBeenLastCalledWith({ f: 2, v: 1 });
    expect(screen.getByText("3 meals, $27.50")).toBeTruthy();
    expect((screen.getByRole("button", { name: "Add one Fish" }) as HTMLButtonElement).disabled).toBe(true);
  });
  it("ReturnFlexRow switches and words the state", () => {
    const fn = vi.fn();
    const { rerender } = render(<ReturnFlexRow returnSailing="Return Sun 16:00" fee={8} terms="change up to 2 hours before" onCheckedChange={fn} />);
    expect(screen.getByText("Flexible return +$8.00, change up to 2 hours before")).toBeTruthy();
    expect(screen.getByText("Fixed return")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch"));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByText("Flexible return added")).toBeTruthy();
    rerender(<ReturnFlexRow returnSailing="x" fee={0} />);
    expect(screen.getByText("Flexible return free")).toBeTruthy();
  });
  it("GateBerthRow shows values and Not announced yet", () => {
    const { rerender } = render(<GateBerthRow port="Harbour Quay" gate="Gate 3" berth="Berth 2" note="Shown at check in" />);
    expect(screen.getByText("Gate 3")).toBeTruthy();
    expect(screen.getByText("Berth 2")).toBeTruthy();
    expect(screen.getByText("Shown at check in")).toBeTruthy();
    rerender(<GateBerthRow port="Island Pier" />);
    expect(screen.getAllByText("Not announced yet").length).toBe(2);
  });
});
