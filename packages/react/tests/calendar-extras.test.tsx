import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { MonthEventGrid } from "../src/components/month-event-grid";
import { WeekTimeGrid } from "../src/components/week-time-grid";
import { DayAgendaList } from "../src/components/day-agenda-list";
import { MiniRangeCalendar } from "../src/components/mini-range-calendar";
import { EventChipStack } from "../src/components/event-chip-stack";
import { TimeSlotGrid } from "../src/components/time-slot-grid";
import { RecurrenceSummary, summarizeRecurrence } from "../src/components/recurrence-summary";
import { TimezoneChip } from "../src/components/timezone-chip";
import { AvailabilityStrip } from "../src/components/availability-strip";
import { AllDayEventBar } from "../src/components/all-day-event-bar";
import { CalendarViewSwitch } from "../src/components/calendar-view-switch";
import { TimeRangeSelector } from "../src/components/time-range-selector";
import { addDays, addMonths, monthGrid, startOfWeek, weekday, fmtMinutes } from "../src/lib/cal-utils";

describe("cal-utils", () => {
  it("does date maths in UTC", () => {
    expect(addDays("2026-02-27", 2)).toBe("2026-03-01");
    expect(addMonths("2026-12", 1)).toBe("2027-01");
    expect(weekday("2026-11-29")).toBe(0);
    expect(startOfWeek("2026-11-29", 1)).toBe("2026-11-23");
    const g = monthGrid("2026-11", 0);
    expect(g).toHaveLength(42);
    expect(g[0]).toBe("2026-11-01");
    expect(fmtMinutes(0)).toBe("12:00 AM");
    expect(fmtMinutes(13 * 60 + 5)).toBe("1:05 PM");
    expect(fmtMinutes(13 * 60 + 5, true)).toBe("13:05");
  });
});

describe("MonthEventGrid", () => {
  it("renders days with event counts, selects and moves by keyboard", () => {
    const sel = vi.fn(); const mo = vi.fn();
    render(<MonthEventGrid month="2026-11" today="2026-11-29" className="x" onValueChange={sel} onMonthChange={mo}
      events={[{ id: "a", date: "2026-11-10" }, { id: "b", date: "2026-11-10" }, { id: "c", date: "2026-11-10" }, { id: "d", date: "2026-11-10" }]} />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
    const d = screen.getByRole("gridcell", { name: "Tuesday, November 10, 4 events" });
    fireEvent.click(d);
    expect(sel).toHaveBeenCalledWith("2026-11-10");
    expect(screen.getByRole("gridcell", { name: /November 29/ })).toHaveAttribute("aria-current", "date");
    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    expect(mo).toHaveBeenLastCalledWith("2026-12");
    fireEvent.keyDown(d, { key: "ArrowRight" });
  });
  it("goes to the next month when arrowing past the end", () => {
    const mo = vi.fn();
    render(<MonthEventGrid month="2026-11" value="2026-11-30" onMonthChange={mo} />);
    fireEvent.keyDown(screen.getByRole("gridcell", { name: /November 30/ }), { key: "ArrowRight" });
    expect(mo).toHaveBeenCalledWith("2026-12");
  });
});

describe("WeekTimeGrid", () => {
  const ev = [
    { id: "1", date: "2026-11-24", start: 9 * 60, end: 10 * 60, title: "Standup" },
    { id: "2", date: "2026-11-24", start: 9 * 60 + 30, end: 11 * 60, title: "Review" },
    { id: "3", date: "2026-11-25", start: 13 * 60, end: 14 * 60, title: "Lunch" },
  ];
  it("lays out events, splits overlaps and draws the now line", () => {
    const click = vi.fn();
    const { container } = render(<WeekTimeGrid date="2026-11-26" weekStart={1} events={ev} now={{ date: "2026-11-25", minutes: 12 * 60 }} onEventClick={click} />);
    const a = screen.getByRole("button", { name: /Standup/ });
    const b = screen.getByRole("button", { name: /Review/ });
    expect(a.style.width).toContain("50%");
    expect(a.style.left).not.toBe(b.style.left);
    expect(screen.getByRole("button", { name: /Lunch/ }).style.width).toContain("100%");
    expect(container.querySelectorAll("[data-now]")).toHaveLength(1);
    fireEvent.click(a);
    expect(click).toHaveBeenCalledWith(ev[0]);
    expect(screen.getByRole("group", { name: "Tuesday, November 24" })).toBeInTheDocument();
  });
  it("omits the now line outside the hours", () => {
    const { container } = render(<WeekTimeGrid date="2026-11-26" events={[]} now={{ date: "2026-11-26", minutes: 3 * 60 }} />);
    expect(container.querySelector("[data-now]")).toBeNull();
  });
});

describe("DayAgendaList", () => {
  it("lists days, sorts by time, marks today and shows empty days", () => {
    const click = vi.fn();
    render(<DayAgendaList today="2026-11-29" onItemClick={click} days={[
      { date: "2026-11-29", items: [{ id: "b", title: "Later", start: 600, end: 660 }, { id: "a", title: "Early", start: 480 }, { id: "c", title: "Holiday" }] },
      { date: "2026-11-30", items: [] },
    ]} />);
    const rows = screen.getAllByRole("button").map((b) => b.textContent);
    expect(rows[0]).toContain("Holiday");
    expect(rows[1]).toContain("Early");
    expect(rows[2]).toContain("10:00 AM - 11:00 AM");
    expect(screen.getByText("Today")).toBeInTheDocument();
    expect(screen.getByText("No events")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Early/ }));
    expect(click).toHaveBeenCalledWith(expect.objectContaining({ id: "a" }), "2026-11-29");
  });
});

describe("MiniRangeCalendar", () => {
  it("picks a range in two clicks, previews on hover and swaps reversed ends", () => {
    const on = vi.fn();
    const { container } = render(<MiniRangeCalendar defaultMonth="2026-11" onValueChange={on} className="x" />);
    const day = (n: number) => container.querySelector(`[data-date="2026-11-${String(n).padStart(2, "0")}"]`)!;
    fireEvent.click(day(10));
    expect(on).toHaveBeenLastCalledWith({ start: "2026-11-10" });
    fireEvent.mouseEnter(day(13));
    expect(day(12)).toHaveAttribute("data-in-range");
    fireEvent.click(day(8));
    expect(on).toHaveBeenLastCalledWith({ start: "2026-11-08", end: "2026-11-10" });
    expect(day(9)).toHaveAttribute("data-in-range");
    fireEvent.click(day(20));
    expect(on).toHaveBeenLastCalledWith({ start: "2026-11-20" });
  });
  it("changes month", () => {
    render(<MiniRangeCalendar defaultMonth="2026-11" />);
    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByText("December 2026")).toBeInTheDocument();
  });
});

describe("EventChipStack", () => {
  const chips = Array.from({ length: 5 }, (_, i) => ({ id: String(i), label: `Event ${i}` }));
  it("collapses overflow into a toggle", () => {
    render(<EventChipStack chips={chips} max={2} className="x" />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    const more = screen.getByRole("button", { name: "+3 more" });
    expect(more).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(more);
    expect(screen.getByText("Event 4")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Show less" }));
    expect(screen.queryByText("Event 4")).toBeNull();
  });
  it("has no toggle when everything fits and reports clicks", () => {
    const click = vi.fn();
    render(<EventChipStack chips={chips.slice(0, 2)} max={3} onChipClick={click} />);
    expect(screen.queryByRole("button", { name: /more/ })).toBeNull();
    fireEvent.click(screen.getByText("Event 1"));
    expect(click).toHaveBeenCalledWith(chips[1]);
  });
});

describe("TimeSlotGrid", () => {
  const slots = [{ id: "a", label: "9:00" }, { id: "b", label: "9:30", disabled: true }, { id: "c", label: "10:00" }];
  it("is a radio group, skips disabled slots with arrows", () => {
    const on = vi.fn();
    render(<TimeSlotGrid slots={slots} onValueChange={on} defaultValue="a" />);
    expect(screen.getByRole("radiogroup")).toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "9:00" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "9:30" })).toBeDisabled();
    fireEvent.keyDown(screen.getByRole("radio", { name: "9:00" }), { key: "ArrowRight" });
    expect(on).toHaveBeenLastCalledWith("c");
    expect(screen.getByRole("radio", { name: "10:00" })).toHaveAttribute("aria-checked", "true");
  });
  it("supports controlled value", () => {
    const { rerender } = render(<TimeSlotGrid slots={slots} value="c" />);
    expect(screen.getByRole("radio", { name: "10:00" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "9:00" }));
    rerender(<TimeSlotGrid slots={slots} value="a" />);
    expect(screen.getByRole("radio", { name: "9:00" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("RecurrenceSummary", () => {
  it("writes rules in words", () => {
    expect(summarizeRecurrence({ freq: "daily" })).toBe("Every day");
    expect(summarizeRecurrence({ freq: "weekly", interval: 2, byDay: [3, 1], until: "2027-03-03" })).toBe("Every 2 weeks on Mon, Wed until Mar 3, 2027");
    expect(summarizeRecurrence({ freq: "monthly", monthDay: 22, count: 6 })).toBe("Every month on the 22nd, 6 times");
    expect(summarizeRecurrence({ freq: "yearly", count: 1 })).toBe("Every year, 1 time");
  });
  it("shows an edit button only with a handler", () => {
    const edit = vi.fn();
    const { rerender } = render(<RecurrenceSummary rule={{ freq: "weekly", byDay: [1] }} />);
    expect(screen.getByText("Every week on Mon")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    rerender(<RecurrenceSummary rule={{ freq: "weekly", byDay: [1] }} onEdit={edit} />);
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(edit).toHaveBeenCalled();
  });
});

describe("TimezoneChip", () => {
  const at = Date.UTC(2026, 10, 29, 12, 0, 0);
  it("shows the offset and optionally the local time", () => {
    render(<TimezoneChip timeZone="Asia/Kolkata" at={at} showTime className="x" />);
    expect(screen.getByTitle("Asia/Kolkata")).toHaveClass("x");
    expect(screen.getByText("UTC+05:30")).toBeInTheDocument();
    expect(screen.getByText("5:30 PM")).toBeInTheDocument();
  });
  it("falls back to the name for an unknown zone", () => {
    render(<TimezoneChip timeZone="Mars/Olympus" at={at} />);
    expect(screen.getByText("Mars/Olympus")).toBeInTheDocument();
  });
});

describe("AvailabilityStrip", () => {
  it("renders one labelled cell per slot with clamped levels", () => {
    const { container } = render(<AvailabilityStrip values={[0, 0.5, 1, 3]} startHour={9} className="x" />);
    const cells = container.querySelectorAll("li");
    expect(cells).toHaveLength(4);
    expect(cells[3].getAttribute("data-level")).toBe("1");
    expect(screen.getByText("9:00 AM, free")).toBeInTheDocument();
    expect(screen.getByText("10:00 AM, 50% busy")).toBeInTheDocument();
    expect(screen.getByText("11:00 AM, busy")).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Availability" })).toBeInTheDocument();
  });
});

describe("AllDayEventBar", () => {
  it("places bars by column, stacks overlaps and marks clipped ends", () => {
    const click = vi.fn();
    render(<AllDayEventBar date="2026-11-26" weekStart={0} onEventClick={click} events={[
      { id: "a", title: "Conference", start: "2026-11-24", end: "2026-11-26" },
      { id: "b", title: "Trip", start: "2026-11-25", end: "2026-12-02" },
      { id: "c", title: "Holiday", start: "2026-11-28", end: "2026-11-28" },
      { id: "d", title: "Elsewhere", start: "2027-01-01", end: "2027-01-02" },
    ]} />);
    const a = screen.getByRole("button", { name: /Conference/ }).closest("[role=listitem]") as HTMLElement;
    const b = screen.getByRole("button", { name: /Trip/ }).closest("[role=listitem]") as HTMLElement;
    expect(a.style.gridColumn).toBe("3 / 6");
    expect(b.style.gridColumn).toBe("4 / 8");
    expect(a.style.gridRow).not.toBe(b.style.gridRow);
    expect((screen.getByRole("button", { name: /Holiday/ }).closest("[role=listitem]") as HTMLElement).style.gridRow).toBe(a.style.gridRow);
    expect(b.textContent).toContain("›");
    expect(screen.queryByText("Elsewhere")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /Conference/ }));
    expect(click).toHaveBeenCalled();
  });
  it("shows an empty line", () => {
    render(<AllDayEventBar date="2026-11-26" events={[]} />);
    expect(screen.getByText("No all-day events")).toBeInTheDocument();
  });
});

describe("CalendarViewSwitch", () => {
  it("switches with click and arrows, wrapping around", () => {
    const on = vi.fn();
    render(<CalendarViewSwitch onValueChange={on} defaultValue="week" />);
    expect(screen.getByRole("radio", { name: "Week" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "Month" }));
    expect(on).toHaveBeenLastCalledWith("month");
    fireEvent.keyDown(screen.getByRole("radio", { name: "Month" }), { key: "ArrowRight" });
    expect(on).toHaveBeenLastCalledWith("agenda");
    fireEvent.keyDown(screen.getByRole("radio", { name: "Agenda" }), { key: "ArrowRight" });
    expect(on).toHaveBeenLastCalledWith("day");
  });
  it("accepts custom options", () => {
    render(<CalendarViewSwitch options={[{ id: "a", label: "A" }, { id: "b", label: "B" }]} value="b" />);
    expect(screen.getAllByRole("radio")).toHaveLength(2);
    expect(screen.getByRole("radio", { name: "B" })).toHaveAttribute("aria-checked", "true");
  });
});

describe("TimeRangeSelector", () => {
  const setup = (p: Partial<React.ComponentProps<typeof TimeRangeSelector>> = {}) => {
    const r = render(<TimeRangeSelector startHour={8} endHour={18} hourHeight={40} {...p} />);
    const s = screen.getByRole("application");
    s.getBoundingClientRect = () => ({ top: 0, left: 0, right: 100, bottom: 400, width: 100, height: 400, x: 0, y: 0, toJSON() {} });
    return { ...r, s };
  };
  const ptr = (el: Element, type: string, clientY: number) => act(() => { el.dispatchEvent(Object.assign(new Event(type, { bubbles: true }), { clientY, button: 0, pointerId: 1 })); });
  it("drags to create a snapped range", () => {
    const on = vi.fn(); const create = vi.fn();
    const { s, container } = setup({ onValueChange: on, onCreate: create });
    ptr(s, "pointerdown", 40);
    ptr(s, "pointermove", 100);
    expect(on).toHaveBeenLastCalledWith({ start: 9 * 60, end: 10 * 60 + 30 });
    ptr(s, "pointerup", 100);
    expect(create).toHaveBeenCalledWith({ start: 540, end: 630 });
    expect(container.querySelector("[data-selection]")!.textContent).toBe("9:00 AM - 10:30 AM");
  });
  it("normalises an upward drag", () => {
    const on = vi.fn();
    const { s } = setup({ onValueChange: on });
    ptr(s, "pointerdown", 200);
    ptr(s, "pointermove", 120);
    expect(on).toHaveBeenLastCalledWith({ start: 11 * 60, end: 13 * 60 });
  });
  it("works from the keyboard", () => {
    const create = vi.fn(); const on = vi.fn();
    const { s } = setup({ onCreate: create, onValueChange: on, defaultValue: { start: 600, end: 660 } });
    fireEvent.keyDown(s, { key: "ArrowDown" });
    expect(on).toHaveBeenLastCalledWith({ start: 615, end: 675 });
    fireEvent.keyDown(s, { key: "ArrowDown", shiftKey: true });
    expect(on).toHaveBeenLastCalledWith({ start: 615, end: 690 });
    fireEvent.keyDown(s, { key: "Enter" });
    expect(create).toHaveBeenCalledWith({ start: 615, end: 690 });
    fireEvent.keyDown(s, { key: "Escape" });
    expect(on).toHaveBeenLastCalledWith(null);
  });
});
