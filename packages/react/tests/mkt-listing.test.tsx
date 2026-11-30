import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { VehicleListingCard } from "../src/components/vehicle-listing-card";
import { PriceDropBadgeRow } from "../src/components/price-drop-badge-row";
import { VinLookupField } from "../src/components/vin-lookup-field";
import { MileageYearFilter } from "../src/components/mileage-year-filter";
import { TradeInEstimateCard } from "../src/components/trade-in-estimate-card";
import { TestDriveSlotPicker } from "../src/components/test-drive-slot-picker";

describe("VehicleListingCard", () => {
  it("shows specs, saves and opens", () => {
    const onOpen = vi.fn();
    const onSavedChange = vi.fn();
    render(<VehicleListingCard title="2019 Civic" price="$18,500" specs={["Automatic", "42,000 km"]} badge="One owner" onOpen={onOpen} onSavedChange={onSavedChange} />);
    expect(screen.getByText("42,000 km")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "2019 Civic" }));
    expect(onOpen).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Save 2019 Civic" }));
    expect(onSavedChange).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Remove 2019 Civic from saved" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("PriceDropBadgeRow", () => {
  it("words drop, rise and same", () => {
    const { rerender } = render(<PriceDropBadgeRow from={20000} to={18800} />);
    expect(screen.getByText("Price dropped $1,200 (6%)")).toBeInTheDocument();
    rerender(<PriceDropBadgeRow from={20000} to={21000} />);
    expect(screen.getByText("Price rose $1,000 (5%)")).toBeInTheDocument();
    rerender(<PriceDropBadgeRow from={20000} to={20000} />);
    expect(screen.getByText("Price unchanged")).toBeInTheDocument();
  });
});

describe("VinLookupField", () => {
  it("uppercases, explains errors only after a try, and looks up a valid VIN", () => {
    const onLookup = vi.fn();
    render(<VinLookupField onLookup={onLookup} />);
    const input = screen.getByLabelText("VIN");
    fireEvent.change(input, { target: { value: "1hgcm82633a004352" } });
    expect(input).toHaveValue("1HGCM82633A004352");
    fireEvent.change(input, { target: { value: "1hgcm8263" } });
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    fireEvent.click(screen.getByRole("button", { name: "Look up" }));
    expect(screen.getByRole("status")).toHaveTextContent("9 of 17 characters");
    expect(onLookup).not.toHaveBeenCalled();
    fireEvent.change(input, { target: { value: "1HGCM82633A00435O" } });
    expect(screen.getByRole("status")).toHaveTextContent("I, O or Q");
    fireEvent.change(input, { target: { value: "1HGCM82633A004352" } });
    fireEvent.click(screen.getByRole("button", { name: "Look up" }));
    expect(onLookup).toHaveBeenCalledWith("1HGCM82633A004352");
  });
});

describe("MileageYearFilter", () => {
  it("reports each select and clears to null", () => {
    const onValueChange = vi.fn();
    render(<MileageYearFilter years={[2018, 2020]} mileages={[50000, 100000]} onValueChange={onValueChange} />);
    fireEvent.change(screen.getByLabelText("Year from"), { target: { value: "2020" } });
    expect(onValueChange).toHaveBeenLastCalledWith({ yearFrom: 2020, maxMileage: null });
    fireEvent.change(screen.getByLabelText("Max mileage"), { target: { value: "50000" } });
    expect(onValueChange).toHaveBeenLastCalledWith({ yearFrom: 2020, maxMileage: 50000 });
    fireEvent.change(screen.getByLabelText("Year from"), { target: { value: "" } });
    expect(onValueChange).toHaveBeenLastCalledWith({ yearFrom: null, maxMileage: 50000 });
  });
});

describe("TradeInEstimateCard", () => {
  it("shows the range, says it is an estimate and changes condition", () => {
    const onConditionChange = vi.fn();
    render(<TradeInEstimateCard vehicle="2016 Golf" low={8000} high={9200} onConditionChange={onConditionChange} onAccept={() => {}} />);
    expect(screen.getByRole("status")).toHaveTextContent("$8,000 to $9,200");
    expect(screen.getByText(/An estimate only/)).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Condition"), { target: { value: "excellent" } });
    expect(onConditionChange).toHaveBeenCalledWith("excellent");
  });
});

describe("TestDriveSlotPicker", () => {
  const slots = [{ id: "a", day: "Sat", time: "10:00" }, { id: "b", day: "Sat", time: "11:00", taken: true }];
  it("disables taken slots and confirms the pick", () => {
    const onConfirm = vi.fn();
    render(<TestDriveSlotPicker slots={slots} onConfirm={onConfirm} />);
    expect(screen.getByRole("radio", { name: /11:00/ })).toBeDisabled();
    expect(screen.getByText("Taken")).toBeInTheDocument();
    const confirm = screen.getByRole("button", { name: "Confirm slot" });
    expect(confirm).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: /10:00/ }));
    fireEvent.click(confirm);
    expect(onConfirm).toHaveBeenCalledWith(slots[0]);
  });
});
