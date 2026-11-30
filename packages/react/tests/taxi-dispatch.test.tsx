import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { BookingPickupTimeRow } from "../src/components/booking-pickup-time-row";
import { DriverAssignedStatusRow } from "../src/components/driver-assigned-status-row";
import { FareEstimateSurgeRow } from "../src/components/fare-estimate-surge-row";
import { VehicleTypeOptionRow } from "../src/components/vehicle-type-option-row";
import { PassengerLuggageCountRow } from "../src/components/passenger-luggage-count-row";
import { PickupWaitTimeChip } from "../src/components/pickup-wait-time-chip";
import { AirportFixedFareRow } from "../src/components/airport-fixed-fare-row";
import { DriverShiftHoursRow } from "../src/components/driver-shift-hours-row";
import { TripReceiptLineRow } from "../src/components/trip-receipt-line-row";
import { CancellationFeeNoticeRow } from "../src/components/cancellation-fee-notice-row";
import { CorporateAccountTripRow } from "../src/components/corporate-account-trip-row";
import { TripShareContactRow } from "../src/components/trip-share-contact-row";

describe("taxi dispatch", () => {
  it("pickup time asap vs scheduled", () => {
    const { rerender } = render(<BookingPickupTimeRow />);
    expect(screen.getByText("Scheduled")).toBeTruthy();
    expect(screen.getByText("Today, 6:45 PM")).toBeTruthy();
    rerender(<BookingPickupTimeRow asap />);
    expect(screen.getByText("ASAP")).toBeTruthy();
    expect(screen.getByText("As soon as possible")).toBeTruthy();
  });
  it("driver dispatch states", () => {
    const { rerender } = render(<DriverAssignedStatusRow />);
    expect(screen.getByText("Driver assigned")).toBeTruthy();
    expect(screen.getByText("6 min away")).toBeTruthy();
    rerender(<DriverAssignedStatusRow state="searching" />);
    expect(screen.getByText("Looking for a nearby driver")).toBeTruthy();
    expect(screen.queryByText("Suresh Kumar")).toBeNull();
    rerender(<DriverAssignedStatusRow state="arrived" />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.queryByText(/min away/)).toBeNull();
  });
  it("fare range and surge", () => {
    const { rerender } = render(<FareEstimateSurgeRow />);
    expect(screen.getByText("$14 to $18")).toBeTruthy();
    expect(screen.getByText("Standard fare")).toBeTruthy();
    rerender(<FareEstimateSurgeRow surge={1.4} />);
    expect(screen.getByText("1.4x demand")).toBeTruthy();
  });
  it("vehicle option select", () => {
    const fn = vi.fn();
    render(<VehicleTypeOptionRow onSelectedChange={fn} />);
    const b = screen.getByRole("button");
    expect(b.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(b);
    expect(fn).toHaveBeenCalledWith(true);
    expect(b.getAttribute("aria-pressed")).toBe("true");
  });
  it("passenger and bag steppers respect limits", () => {
    const fn = vi.fn();
    render(<PassengerLuggageCountRow passengers={4} bags={0} onChange={fn} />);
    expect((screen.getByLabelText("More passengers") as HTMLButtonElement).disabled).toBe(true);
    expect((screen.getByLabelText("Fewer bags") as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByLabelText("More bags"));
    expect(fn).toHaveBeenCalledWith({ passengers: 4, bags: 1 });
    fireEvent.click(screen.getByLabelText("Fewer passengers"));
    expect(fn).toHaveBeenLastCalledWith({ passengers: 3, bags: 1 });
  });
  it("wait time free then charge", () => {
    const { rerender } = render(<PickupWaitTimeChip />);
    expect(screen.getByText("3 free min left")).toBeTruthy();
    rerender(<PickupWaitTimeChip waitedMinutes={8} />);
    expect(screen.getByText("Waiting charge from min 6")).toBeTruthy();
  });
  it("airport fixed or metered", () => {
    const { rerender } = render(<AirportFixedFareRow />);
    expect(screen.getByText("$38")).toBeTruthy();
    rerender(<AirportFixedFareRow metered />);
    expect(screen.getByText("Metered")).toBeTruthy();
    expect(screen.queryByText("$38")).toBeNull();
  });
  it("shift hours notes", () => {
    const { rerender } = render(<DriverShiftHoursRow />);
    expect(screen.getByText(/3 h left/)).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toBe("7 of 10 hours worked");
    rerender(<DriverShiftHoursRow hoursWorked={9} />);
    expect(screen.getByText(/Close to the limit/)).toBeTruthy();
    rerender(<DriverShiftHoursRow hoursWorked={10} />);
    expect(screen.getByText(/Limit reached/)).toBeTruthy();
  });
  it("receipt line kinds", () => {
    const { rerender } = render(<TripReceiptLineRow />);
    expect(screen.getByText("$11.40")).toBeTruthy();
    rerender(<TripReceiptLineRow kind="discount" amount={2} label="Promo" />);
    expect(screen.getByText("-$2.00")).toBeTruthy();
    rerender(<TripReceiptLineRow kind="total" amount={19.4} label="Total" />);
    expect(screen.getByText("$19.40")).toBeTruthy();
  });
  it("cancellation fee waived", () => {
    const { rerender } = render(<CancellationFeeNoticeRow />);
    expect(screen.getByText("Cancellation fee")).toBeTruthy();
    rerender(<CancellationFeeNoticeRow waived />);
    expect(screen.getByText("Cancellation fee waived")).toBeTruthy();
  });
  it("corporate approval states", () => {
    const { rerender } = render(<CorporateAccountTripRow />);
    expect(screen.getByText("Awaiting approval")).toBeTruthy();
    rerender(<CorporateAccountTripRow approval="approved" />);
    expect(screen.getByText("Approved")).toBeTruthy();
    rerender(<CorporateAccountTripRow approval="rejected" />);
    expect(screen.getByText("Rejected")).toBeTruthy();
  });
  it("trip share toggle", () => {
    const fn = vi.fn();
    render(<TripShareContactRow onSharedChange={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Share trip" }));
    expect(fn).toHaveBeenCalledWith(true);
    expect(screen.getByRole("button", { name: "Sharing" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/Following your trip live/)).toBeTruthy();
  });
});
