import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DistanceChip, formatDistance, OpeningHoursTable, RouteSteps, PinClusterLegend, StoreLocatorList, PlaceDetailsCard, DeliveryMapCard, SvgPinMap, LocationPickerCard } from "../src";
import { LocationPickerCardWorker } from "../src/components/location-picker-card-worker";
import { formatDistance as formatDistanceChip } from "../src/components/distance-chip";

describe("maps and location UI", () => {
  it("DistanceChip flips units", () => {
    const fn = vi.fn();
    render(<DistanceChip km={1.6} onUnitChange={fn} />);
    fireEvent.click(screen.getByRole("button"));
    expect(fn).toHaveBeenCalledWith("mi");
    expect(screen.getByRole("button")).toHaveTextContent("1.0 mi");
  });
  it("OpeningHoursTable marks today and shows closed days", () => {
    render(<OpeningHoursTable today={1} openNow days={[{ day: "Mon", hours: null }, { day: "Tue", hours: "9:00 - 17:00" }]} />);
    expect(screen.getByText("Open now")).toBeInTheDocument();
    expect(screen.getByText("Closed")).toBeInTheDocument();
    expect(screen.getByText("Tue").closest("tr")).toHaveAttribute("aria-current", "date");
  });
  it("RouteSteps marks the active step and moves on click", () => {
    const fn = vi.fn();
    render(<RouteSteps onCurrentChange={fn} total="5 min" steps={[{ id: "a", instruction: "Head north", distance: "100 m" }, { id: "b", instruction: "Turn left", distance: "300 m", turn: "left" }]} />);
    expect(screen.getByRole("button", { name: /Head north/ })).toHaveAttribute("aria-current", "step");
    fireEvent.click(screen.getByRole("button", { name: /Turn left/ }));
    expect(fn).toHaveBeenCalledWith(1);
  });
  it("PinClusterLegend toggles categories and updates the shown total", () => {
    render(<PinClusterLegend categories={[{ id: "a", label: "Cafes", count: 4, color: "#e11" }, { id: "b", label: "Parks", count: 2, color: "#1a1" }]} />);
    expect(screen.getByLabelText(/6 pins shown/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Cafes/ }));
    expect(screen.getByLabelText(/2 pins shown/)).toBeInTheDocument();
  });
  it("StoreLocatorList sorts by distance, filters open stores and selects", () => {
    const fn = vi.fn();
    render(<StoreLocatorList onValueChange={fn} stores={[{ id: "far", name: "Far", address: "x", km: 5, open: true }, { id: "near", name: "Near", address: "y", km: 0.3, open: false }]} />);
    expect(screen.getAllByRole("option")[0]).toHaveTextContent("Near");
    fireEvent.click(screen.getByRole("button", { name: "Open now" }));
    expect(screen.queryByText("Near")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Far/ }));
    expect(fn).toHaveBeenCalledWith("far");
  });
  it("PlaceDetailsCard shows rating, price and fires actions", () => {
    const fn = vi.fn();
    render(<PlaceDetailsCard name="Cafe" address="1 Main St" rating={4.6} reviewCount={1200} price={2} open actions={[{ id: "d", label: "Directions", onPress: fn }]} />);
    expect(screen.getByLabelText("Rated 4.6 out of 5")).toBeInTheDocument();
    expect(screen.getByText("(1,200)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Directions" }));
    expect(fn).toHaveBeenCalled();
  });
  it("DeliveryMapCard describes progress and shows the ETA", () => {
    render(<DeliveryMapCard progress={0.5} eta="6:42 PM" courier="Sam" />);
    expect(screen.getByRole("img", { name: "Sam is 50 percent of the way" })).toBeInTheDocument();
    expect(screen.getByText("6:42 PM")).toBeInTheDocument();
  });
  it("SvgPinMap selects a pin and shows its label", () => {
    const fn = vi.fn();
    render(<SvgPinMap onValueChange={fn} pins={[{ id: "a", label: "Pin A", x: 20, y: 40 }, { id: "b", label: "Pin B", x: 60, y: 70 }]} />);
    fireEvent.click(screen.getByRole("button", { name: "Pin B" }));
    expect(fn).toHaveBeenCalledWith("b");
    expect(screen.getByRole("button", { name: "Pin B" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const formatDistance = formatDistanceChip;
  const LocationPickerCard = LocationPickerCardWorker;
  it("formatDistance handles metres, km, feet and miles", () => {
    expect(formatDistance(0.4, "km")).toBe("400 m");
    expect(formatDistance(4.23, "km")).toBe("4.2 km");
    expect(formatDistance(1.6, "mi")).toBe("1.0 mi");
    expect(formatDistance(0.02, "mi")).toBe("66 ft");
  });

  it("LocationPickerCard moves with arrow keys and uses current location", () => {
    const fn = vi.fn(), cur = vi.fn();
    render(<LocationPickerCard onValueChange={fn} onUseCurrent={cur} defaultValue="h" places={[{ id: "h", label: "Home", address: "1 A St" }, { id: "w", label: "Work", address: "2 B St" }]} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: /Home/ }), { key: "ArrowDown" });
    expect(fn).toHaveBeenCalledWith("w");
    fireEvent.click(screen.getByRole("button", { name: "Use current location" }));
    expect(cur).toHaveBeenCalled();
  });
});
