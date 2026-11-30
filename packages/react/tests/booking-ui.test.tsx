import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { DaypartSlots, WeekAvailabilityStrip, AppointmentCard, BookingSummary, RescheduleBanner, WaitlistJoinCard, ProviderPicker, DurationChips, formatMinutes, RecurrenceRow, SyncStatusPill, AppointmentCountdown, splitDuration, CheckInConfirmation } from "../src";

describe("booking and scheduling UI", () => {
  it("DaypartSlots groups by part of day, skips taken slots and selects", () => {
    const fn = vi.fn();
    render(<DaypartSlots onValueChange={fn} slots={[{ id: "a", label: "9:00 AM", hour: 9 }, { id: "b", label: "9:30 AM", hour: 9, taken: true }, { id: "c", label: "2:00 PM", hour: 14 }, { id: "d", label: "6:00 PM", hour: 18 }]} />);
    expect(screen.getByRole("region", { name: "Morning" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Evening" })).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "9:30 AM" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "2:00 PM" }));
    expect(fn).toHaveBeenCalledWith("c");
    fireEvent.keyDown(screen.getByRole("radio", { name: "2:00 PM" }), { key: "ArrowLeft" });
    expect(fn).toHaveBeenLastCalledWith("a");
  });
  it("WeekAvailabilityStrip disables full days", () => {
    const fn = vi.fn();
    render(<WeekAvailabilityStrip onValueChange={fn} days={[{ id: "m", weekday: "Mon", date: "24", open: 5 }, { id: "t", weekday: "Tue", date: "25", open: 0 }]} />);
    expect(screen.getByRole("radio", { name: "Tue 25, full" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Mon 24, 5 open" }));
    expect(fn).toHaveBeenCalledWith("m");
  });
  it("BookingSummary locks Confirm while busy", () => {
    const fn = vi.fn();
    const { rerender } = render(<BookingSummary lines={[{ label: "Service", value: "Haircut" }]} total="$40" onConfirm={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Confirm booking" }));
    expect(fn).toHaveBeenCalledTimes(1);
    rerender(<BookingSummary lines={[]} onConfirm={fn} busy />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
  it("RescheduleBanner collapses to a result", () => {
    const fn = vi.fn();
    render(<RescheduleBanner from="Mon 10:00" to="Tue 11:00" by="Dr. Rao" onAccept={fn} />);
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("New time accepted: Tue 11:00")).toBeInTheDocument();
  });
  it("ProviderPicker defaults to any, disables unavailable people", () => {
    const fn = vi.fn();
    render(<ProviderPicker onValueChange={fn} providers={[{ id: "r", name: "Dr Rao", role: "Dentist", next: "Tue 10:00" }, { id: "k", name: "Dr Kim", role: "Hygienist", available: false }]} />);
    expect(screen.getByRole("radio", { name: /Any available/ })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: /Dr Kim/ })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: /Dr Rao/ }));
    expect(fn).toHaveBeenCalledWith("r");
  });
  it("formatMinutes and DurationChips", () => {
    expect(formatMinutes(90)).toBe("1 hr 30 min");
    expect(formatMinutes(60)).toBe("1 hr");
    expect(formatMinutes(45)).toBe("45 min");
    const fn = vi.fn();
    render(<DurationChips onValueChange={fn} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: "15 min" }), { key: "ArrowRight" });
    expect(fn).toHaveBeenCalledWith(30);
  });
  it("RecurrenceRow shows the stepper only when repeating and clamps", () => {
    render(<RecurrenceRow defaultCount={2} />);
    expect(screen.queryByLabelText("More times")).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: "Weekly" }));
    expect(screen.getByLabelText("Fewer times")).toBeDisabled();
    fireEvent.click(screen.getByLabelText("More times"));
    expect(screen.getByRole("status")).toHaveTextContent("3");
  });
  it("splitDuration and AppointmentCountdown", () => {
    expect(splitDuration(90061000)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 });
    expect(splitDuration(-5)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
    const { rerender } = render(<AppointmentCountdown target={90061000} now={0} />);
    expect(screen.getByText("1 days, 1 hours, 1 minutes")).toBeInTheDocument();
    rerender(<AppointmentCountdown target={1000} now={2000} />);
    expect(screen.getByText("Starting now")).toBeInTheDocument();
  });
  it("CheckInConfirmation reveals the code after check-in", () => {
    const fn = vi.fn();
    render(<CheckInConfirmation name="Maya" appointment="Cleaning, 10:30" code="K7Q2" onCheckIn={fn} />);
    expect(screen.queryByText("K7Q2")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Check in" }));
    expect(fn).toHaveBeenCalled();
    expect(screen.getByText("K7Q2")).toBeInTheDocument();
  });
});
