// jsdom lacks IntersectionObserver; framer-motion's whileInView requires it.
// Scoped to this file so other suites keep their no-IO fallback behaviour.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}
// @ts-expect-error test stub
globalThis.IntersectionObserver = IntersectionObserverStub;

import { describe, expect, it, afterEach, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Calendar } from "../src/components/calendar";
import { MiniCalendar } from "../src/components/mini-calendar";
import { MultiMonthCalendar } from "../src/components/multi-month-calendar";
import { RangeCalendar } from "../src/components/range-calendar";
import { WeekCalendar } from "../src/components/week-calendar";
import { YearCalendar } from "../src/components/year-calendar";
import { AgendaCalendar } from "../src/components/agenda-calendar";
import { EventCalendar } from "../src/components/event-calendar";

afterEach(cleanup);

const dayLabel = (d: Date) =>
  d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });

describe("Calendar", () => {
  it("renders a 42-cell day grid and selects a day", () => {
    const onChange = vi.fn();
    render(<Calendar onChange={onChange} />);
    const grid = screen.getByRole("grid");
    expect(grid.querySelectorAll("button")).toHaveLength(42);
    const today = new Date();
    fireEvent.click(screen.getByRole("button", { name: dayLabel(today) }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(dayLabel(onChange.mock.calls[0][0])).toBe(dayLabel(today));
  });

  it("navigates months with the chevrons", async () => {
    render(<Calendar />);
    const before = screen.getByRole("grid").getAttribute("aria-label");
    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    // AnimatePresence mode=wait: the new grid mounts after the old one exits.
    await waitFor(() =>
      expect(screen.getByRole("grid").getAttribute("aria-label")).not.toBe(before)
    );
  });

  it("opens the month picker and picks a month", async () => {
    render(<Calendar />);
    fireEvent.click(screen.getByRole("button", { name: /Choose month/ }));
    await waitFor(() => expect(screen.getByRole("grid", { name: /Choose month in/ })).toBeInTheDocument());
    fireEvent.click(screen.getByRole("button", { name: "March" }));
    await waitFor(() =>
      expect(screen.getByRole("grid").getAttribute("aria-label")).toMatch(/^March /)
    );
  });

  it("respects minDate and disabledDates", () => {
    const today = new Date();
    const onChange = vi.fn();
    render(<Calendar minDate={today} disabledDates={[today]} onChange={onChange} />);
    const cell = screen.getByRole("button", { name: dayLabel(today) });
    expect(cell).toBeDisabled();
    fireEvent.click(cell);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("moves focus with arrow keys", () => {
    render(<Calendar />);
    const today = new Date();
    const cell = screen.getByRole("button", { name: dayLabel(today) });
    cell.focus();
    fireEvent.keyDown(cell, { key: "ArrowRight" });
    const next = new Date(today.getTime() + 86400000);
    expect(document.activeElement?.getAttribute("aria-label")).toBe(dayLabel(next));
  });

  it("forwards the ref", () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<Calendar ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("MiniCalendar", () => {
  it("selects a date uncontrolled and reports it", () => {
    const onChange = vi.fn();
    render(<MiniCalendar onChange={onChange} />);
    const today = new Date();
    const cell = screen.getByRole("button", { name: dayLabel(today) });
    fireEvent.click(cell);
    expect(cell).toHaveAttribute("aria-pressed", "true");
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("changes month with the nav buttons", () => {
    render(<MiniCalendar />);
    const before = screen.getByRole("grid").getAttribute("aria-label");
    fireEvent.click(screen.getByRole("button", { name: "Previous month" }));
    expect(screen.getByRole("grid").getAttribute("aria-label")).not.toBe(before);
  });
});

describe("MultiMonthCalendar", () => {
  it("renders three months and reads back the pick", () => {
    render(<MultiMonthCalendar defaultValue={new Date(2026, 0, 15)} monthCount={3} />);
    expect(screen.getByText("Jan 2026")).toBeInTheDocument();
    expect(screen.getByText("Feb 2026")).toBeInTheDocument();
    expect(screen.getByText("Mar 2026")).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: dayLabel(new Date(2026, 1, 10)) })[0]);
    expect(screen.getByText("Feb 10, 2026")).toBeInTheDocument();
  });
});

describe("RangeCalendar", () => {
  it("shows the default range with a nights count", () => {
    render(<RangeCalendar />);
    expect(screen.getByText("4 nights")).toBeInTheDocument();
  });

  it("restarts the range on the next pick", () => {
    render(<RangeCalendar />);
    const today = new Date();
    fireEvent.click(screen.getAllByRole("button", { name: dayLabel(today) })[0]);
    expect(screen.queryByText("4 nights")).not.toBeInTheDocument();
    expect(screen.getByText(/\.\.\./)).toBeInTheDocument();
  });
});

describe("WeekCalendar", () => {
  it("renders event blocks and reads back a selection", () => {
    render(<WeekCalendar />);
    const blocks = screen.getAllByRole("button", { name: /Sync/ });
    fireEvent.click(blocks[0]);
    expect(screen.getByText(/Mon 10:00 to 11:00/)).toBeInTheDocument();
  });
});

describe("YearCalendar", () => {
  it("renders 12 months and navigates years", () => {
    render(<YearCalendar />);
    expect(screen.getByText("Jan")).toBeInTheDocument();
    expect(screen.getByText("Dec")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next year" }));
    expect(screen.getByText(String(new Date().getFullYear() + 1))).toBeInTheDocument();
  });

  it("picks a date", () => {
    const onChange = vi.fn();
    render(<YearCalendar year={2026} onChange={onChange} />);
    fireEvent.click(screen.getAllByRole("button", { name: dayLabel(new Date(2026, 5, 12)) })[0]);
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});

describe("AgendaCalendar", () => {
  it("lists events per day and pages days", () => {
    render(<AgendaCalendar />);
    expect(screen.getByText("Design review")).toBeInTheDocument();
    expect(screen.getByText("Call with Acme")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next days" }));
    expect(screen.getByText("Design review")).toBeInTheDocument();
  });
});

describe("EventCalendar", () => {
  it("shows the selected day's events and handles empty days", async () => {
    render(<EventCalendar />);
    // Title shows in the grid chip and in the selected-day panel.
    expect(screen.getAllByText("Design review").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Ship UI kit").length).toBeGreaterThanOrEqual(1);
    // Default events land on today, +1, +3 and +6 days, so +2 is always empty
    // and always visible (in-month or in the next-month padding row).
    const empty = new Date();
    empty.setDate(empty.getDate() + 2);
    fireEvent.click(screen.getAllByRole("button", { name: dayLabel(empty) })[0]);
    // AnimatePresence mode=wait: the new panel mounts after the old one exits.
    await waitFor(() => expect(screen.getByText("No events this day.")).toBeInTheDocument());
  });

  it("reports the selected day with its events", () => {
    const onSelectDay = vi.fn();
    render(<EventCalendar onSelectDay={onSelectDay} />);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    fireEvent.click(screen.getAllByRole("button", { name: dayLabel(tomorrow) })[0]);
    expect(onSelectDay).toHaveBeenCalledTimes(1);
    expect(onSelectDay.mock.calls[0][1].map((e: { title: string }) => e.title)).toContain("Call Acme");
  });
});
