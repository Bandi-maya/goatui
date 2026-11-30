import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { RideTypeTile } from "../src/components/ride-type-tile";
import { TripRatingTipCard } from "../src/components/trip-rating-tip-card";
import { SosShareTripRow } from "../src/components/sos-share-trip-row";
import { PickupPointChip } from "../src/components/pickup-point-chip";
import { DeliveryPinCard } from "../src/components/delivery-pin-card";
import { ScheduledRideReminderRow } from "../src/components/scheduled-ride-reminder-row";

describe("RideTypeTile", () => {
  it("toggles and writes Selected", () => {
    const onSelectedChange = vi.fn();
    render(<RideTypeTile name="Comfort" price={14.5} etaMinutes={4} seats={4} onSelectedChange={onSelectedChange} />);
    const b = screen.getByRole("button");
    expect(b).toHaveTextContent("$14.50");
    expect(b).toHaveTextContent("4 min away · 4 seats");
    fireEvent.click(b);
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    expect(b).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Selected")).toBeInTheDocument();
  });
});

describe("TripRatingTipCard", () => {
  it("keeps Submit disabled until rated, then sends rating and tip", () => {
    const onSubmit = vi.fn();
    render(<TripRatingTipCard driverName="Ravi" onSubmit={onSubmit} />);
    const submit = screen.getByRole("button", { name: "Submit" });
    expect(submit).toBeDisabled();
    expect(screen.getByRole("radio", { name: "No tip" })).toBeChecked();
    fireEvent.click(screen.getByRole("radio", { name: "4 stars" }));
    expect(screen.getByText("4 of 5 stars")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "$2" }));
    expect(submit).toBeEnabled();
    fireEvent.click(submit);
    expect(onSubmit).toHaveBeenCalledWith({ rating: 4, tip: 2 });
  });
  it("says 1 star in the singular", () => {
    render(<TripRatingTipCard driverName="Ravi" />);
    expect(screen.getByRole("radio", { name: "1 star" })).toBeInTheDocument();
  });
});

describe("SosShareTripRow", () => {
  it("toggles sharing with words and fires SOS", () => {
    const onSos = vi.fn(); const onSharingChange = vi.fn();
    render(<SosShareTripRow contacts={["Mum", "Dev"]} onSos={onSos} onSharingChange={onSharingChange} />);
    expect(screen.getByText("Not sharing")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("switch", { name: "Share trip status" }));
    expect(onSharingChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("Sharing live with Mum, Dev")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "SOS" }));
    expect(onSos).toHaveBeenCalled();
  });
});

describe("PickupPointChip", () => {
  it("writes the walk time and toggles", () => {
    const onSelectedChange = vi.fn();
    const { rerender } = render(<PickupPointChip label="Main gate" walkMinutes={3} onSelectedChange={onSelectedChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Main gate · 3 min walk" }));
    expect(onSelectedChange).toHaveBeenCalledWith(true);
    rerender(<PickupPointChip label="Here" walkMinutes={0} />);
    expect(screen.getByText("· At your location")).toBeInTheDocument();
  });
});

describe("DeliveryPinCard", () => {
  it("spells the PIN, hides and reveals it", () => {
    render(<DeliveryPinCard pin="4821" courierName="Asha" />);
    expect(screen.getByLabelText("PIN 4 8 2 1")).toHaveTextContent("4821");
    expect(screen.getByText(/only to Asha/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Hide PIN" }));
    expect(screen.getByLabelText("PIN hidden")).toHaveTextContent("••••");
    expect(screen.queryByText("4821")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Show PIN" }));
    expect(screen.getByText("4821")).toBeInTheDocument();
  });
});

describe("ScheduledRideReminderRow", () => {
  it("shows route and actions", () => {
    const onCancel = vi.fn();
    render(<ScheduledRideReminderRow when="Tomorrow 6:30 AM" from="Home" to="Airport" rideType="Comfort" onCancel={onCancel} />);
    expect(screen.getByText("Scheduled ride · Tomorrow 6:30 AM")).toBeInTheDocument();
    expect(screen.getByText("Home to Airport · Comfort")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Edit" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Cancel ride" }));
    expect(onCancel).toHaveBeenCalled();
  });
});
