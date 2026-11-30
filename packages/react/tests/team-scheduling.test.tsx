import * as React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { WorkingHoursRow } from "../src/components/working-hours-row";
import { TimezoneChipList } from "../src/components/timezone-chip-list";
import { PollOptionGrid } from "../src/components/poll-option-grid";
import { AvailabilityHeatmap } from "../src/components/availability-heatmap";
import { TeamFreeBusyBar } from "../src/components/team-free-busy-bar";
import { RescheduleCard } from "../src/components/reschedule-card";
import { OutOfOfficeBanner } from "../src/components/out-of-office-banner";
import { RecurrenceChip } from "../src/components/recurrence-chip";
import { BufferTimeStepper } from "../src/components/buffer-time-stepper";
import { BookingLinkCard } from "../src/components/booking-link-card";
import { EventTypeCard } from "../src/components/event-type-card";
import { TimezoneOverlapSlider } from "../src/components/timezone-overlap-slider";

describe("WorkingHoursRow", () => {
  it("toggles the day and edits start/end", () => {
    const onChange = vi.fn();
    render(<WorkingHoursRow day="Tuesday" value={{ enabled: true, start: "09:00", end: "17:00" }} onChange={onChange} />);
    fireEvent.click(screen.getByRole("switch", { name: "Tuesday working day" }));
    expect(onChange).toHaveBeenCalledWith({ enabled: false, start: "09:00", end: "17:00" });
    fireEvent.change(screen.getByLabelText("Tuesday end"), { target: { value: "18:30" } });
    expect(onChange).toHaveBeenCalledWith({ enabled: true, start: "09:00", end: "18:30" });
  });
});

describe("TimezoneChipList", () => {
  it("renders offsets and removes a zone", () => {
    const onRemove = vi.fn();
    render(<TimezoneChipList zones={[{ id: "ist", label: "Kolkata", offset: "GMT+5:30", localTime: "20:45" }]} onRemove={onRemove} />);
    expect(screen.getByText(/GMT\+5:30/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Remove Kolkata" }));
    expect(onRemove).toHaveBeenCalledWith("ist");
  });
});

describe("PollOptionGrid", () => {
  it("toggles votes and shows counts", () => {
    const onToggle = vi.fn();
    render(<PollOptionGrid options={[{ id: "a", day: "Tue 3", time: "10:00", votes: 4 }]} voterCount={6} onToggle={onToggle} />);
    expect(screen.getByText("4/6 votes")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /10:00/ }));
    expect(onToggle).toHaveBeenCalledWith("a", true);
  });
});

describe("AvailabilityHeatmap", () => {
  it("labels cells with free counts", () => {
    render(<AvailabilityHeatmap free={{ 2: { 10: 4 } }} teamSize={5} startHour={10} endHour={10} days={[2]} />);
    expect(screen.getByRole("img", { name: "Tue 10:00, 4 of 5 free" })).toBeInTheDocument();
    expect(screen.getByText((_, el) => el?.tagName === "P" && !!el.textContent?.includes("More free"))).toBeInTheDocument();
  });
});

describe("TeamFreeBusyBar", () => {
  it("renders one bar per person with busy spans", () => {
    render(<TeamFreeBusyBar people={[{ name: "Priya Rao", blocks: [{ start: 10, end: 11 }] }]} />);
    expect(screen.getByText("Priya Rao")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Priya Rao: busy 10-11" })).toBeInTheDocument();
  });
});

describe("RescheduleCard", () => {
  it("shows current vs proposed and fires accept", () => {
    const onAccept = vi.fn();
    render(<RescheduleCard title="Design review" currentTime="Tue 3 Jun, 10:00" proposedTime="Tue 3 Jun, 14:00" proposer="Priya Rao" onAccept={onAccept} />);
    expect(screen.getByText("Tue 3 Jun, 14:00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Accept" }));
    expect(onAccept).toHaveBeenCalled();
  });
});

describe("OutOfOfficeBanner", () => {
  it("shows range, return date, delegate and dismisses", () => {
    const onDismiss = vi.fn();
    render(<OutOfOfficeBanner range="12-20 Jun" returnDate="Mon 23 Jun" delegate="Tom Aldis" onDismiss={onDismiss} />);
    expect(screen.getByText(/Back Mon 23 Jun/)).toBeInTheDocument();
    expect(screen.getByText(/Tom Aldis is covering/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
    expect(onDismiss).toHaveBeenCalled();
  });
});

describe("RecurrenceChip", () => {
  it("edits and clears the rule", () => {
    const onEdit = vi.fn();
    const onClear = vi.fn();
    render(<RecurrenceChip summary="Every 2 weeks on Tue" until="until 30 Sep" onEdit={onEdit} onClear={onClear} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit recurrence: Every 2 weeks on Tue" }));
    expect(onEdit).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Clear recurrence" }));
    expect(onClear).toHaveBeenCalled();
  });
});

describe("BufferTimeStepper", () => {
  it("steps within min and max", () => {
    const onChange = vi.fn();
    render(<BufferTimeStepper value={10} onChange={onChange} min={0} max={15} step={5} />);
    fireEvent.click(screen.getByRole("button", { name: "Increase buffer" }));
    expect(onChange).toHaveBeenCalledWith(15);
    fireEvent.click(screen.getByRole("button", { name: "Decrease buffer" }));
    expect(onChange).toHaveBeenCalledWith(5);
  });
});

describe("BookingLinkCard", () => {
  it("copies the link and toggles active", () => {
    const onCopy = vi.fn();
    const onActiveChange = vi.fn();
    render(<BookingLinkCard title="Intro" slug="bandi/intro-30" origin="goatcal.com/" onCopy={onCopy} onActiveChange={onActiveChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Copy link goatcal.com/bandi/intro-30" }));
    expect(onCopy).toHaveBeenCalledWith("goatcal.com/bandi/intro-30");
    fireEvent.click(screen.getByRole("switch", { name: "Intro link active" }));
    expect(onActiveChange).toHaveBeenCalledWith(false);
  });
});

describe("EventTypeCard", () => {
  it("renders duration, kind and fires click", () => {
    const onClick = vi.fn();
    render(<EventTypeCard title="Intro call" duration={30} kind="One-on-one" onClick={onClick} />);
    expect(screen.getByText(/30 min · One-on-one/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Intro call/ }));
    expect(onClick).toHaveBeenCalled();
  });
});

describe("TimezoneOverlapSlider", () => {
  it("computes the overlap window across the offset", () => {
    render(<TimezoneOverlapSlider labelA="Kolkata" labelB="London" hoursA={[9, 18]} hoursB={[9, 17]} offsetHours={-5.5} />);
    expect(screen.getByRole("img", { name: /Working hours overlap: 3.5 hours, 14:30 to 18:00 Kolkata time/ })).toBeInTheDocument();
  });
});
