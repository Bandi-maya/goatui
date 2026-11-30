import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import {
  RecurrencePicker, describeRecurrence, DurationPicker, formatDuration, DrilldownDatePicker,
  SlotGridPicker, slotKey, HeatmapCalendar, heatLevel,
} from "../src";
import { formatDuration as formatDurationPicker } from "../src/components/duration-picker";

describe("RecurrencePicker", () => {
  it("describes rules in plain English", () => {
    expect(describeRecurrence({ mode: "daily", interval: 1, weekdays: [0], monthDay: 1 })).toBe("Repeats every day");
    expect(describeRecurrence({ mode: "weekly", interval: 2, weekdays: [0, 2], monthDay: 1 })).toBe("Repeats every 2 weeks on Mon and Wed");
    expect(describeRecurrence({ mode: "monthly", interval: 1, weekdays: [0], monthDay: 22 })).toBe("Repeats every month on the 22nd");
    expect(describeRecurrence({ mode: "monthly", interval: 3, weekdays: [0], monthDay: 11 })).toBe("Repeats every 3 months on the 11th");
  });
  it("changes mode, interval and weekdays uncontrolled and reports the rule", () => {
    const onValueChange = vi.fn();
    render(<RecurrencePicker onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Increase interval" }));
    expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ interval: 2 }));
    fireEvent.click(screen.getByRole("button", { name: "Fri" }));
    expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ weekdays: [0, 2, 4] }));
    expect(screen.getByText("Repeats every 2 weeks on Mon, Wed and Fri")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("radio", { name: "monthly" }));
    expect(screen.getByRole("button", { name: "Increase day of month" })).toBeInTheDocument();
  });
  it("keeps at least one weekday and clamps the interval", () => {
    render(<RecurrencePicker defaultValue={{ mode: "weekly", interval: 1, weekdays: [3], monthDay: 1 }} />);
    fireEvent.click(screen.getByRole("button", { name: "Thu" }));
    expect(screen.getByRole("button", { name: "Thu" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Decrease interval" })).toBeDisabled();
  });
  it("is controlled and forwards ref and className", () => {
    const ref = React.createRef<HTMLDivElement>();
    const rule = { mode: "daily" as const, interval: 3, weekdays: [0], monthDay: 1 };
    const onValueChange = vi.fn();
    render(<RecurrencePicker ref={ref} className="custom" value={rule} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "Increase interval" }));
    expect(onValueChange).toHaveBeenCalledWith({ ...rule, interval: 4 });
    expect(screen.getByText("Repeats every 3 days")).toBeInTheDocument();
    expect(ref.current).toHaveClass("custom");
  });
});

describe("DurationPicker", () => {
  it("steps, uses presets and the keyboard", () => {
    const onValueChange = vi.fn();
    render(<DurationPicker defaultValue={1800} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "More hours" }));
    expect(onValueChange).toHaveBeenLastCalledWith(5400);
    fireEvent.click(screen.getByRole("button", { name: "2h" }));
    expect(onValueChange).toHaveBeenLastCalledWith(7200);
    expect(screen.getByRole("button", { name: "2h" })).toHaveAttribute("aria-pressed", "true");
    const min = screen.getByRole("spinbutton", { name: "min" });
    fireEvent.keyDown(min, { key: "ArrowUp" });
    expect(onValueChange).toHaveBeenLastCalledWith(7260);
    expect(screen.getByText("2 h 1 min")).toBeInTheDocument();
  });
  it("clamps at zero and the max, and can hide seconds", () => {
    render(<DurationPicker defaultValue={0} hideSeconds />);
    expect(screen.getByRole("button", { name: "Fewer hours" })).toBeDisabled();
    expect(screen.queryByRole("spinbutton", { name: "sec" })).toBeNull();
    expect(screen.getByText("No duration set")).toBeInTheDocument();
  });
  it("is controlled", () => {
    const onValueChange = vi.fn();
    render(<DurationPicker value={900} onValueChange={onValueChange} />);
    fireEvent.click(screen.getByRole("button", { name: "More min" }));
    expect(onValueChange).toHaveBeenCalledWith(960);
    expect(screen.getByRole("spinbutton", { name: "min" })).toHaveAttribute("aria-valuenow", "15");
  });
});

describe("DrilldownDatePicker", () => {
  const today = new Date(2026, 10, 29);
  it("picks a day and reports it", () => {
    const onValueChange = vi.fn();
    render(<DrilldownDatePicker today={today} onValueChange={onValueChange} />);
    expect(screen.getByText("November 2026")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("gridcell", { name: "Wed Nov 11 2026" }));
    expect(onValueChange.mock.calls[0][0]).toEqual(new Date(2026, 10, 11));
    expect(screen.getByText("Wed, Nov 11, 2026")).toBeInTheDocument();
    expect(screen.getByRole("gridcell", { name: "Wed Nov 11 2026" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("gridcell", { name: "Sun Nov 29 2026" })).toHaveAttribute("aria-current", "date");
  });
  it("zooms out to months and years and back in", () => {
    render(<DrilldownDatePicker today={today} />);
    fireEvent.click(screen.getByRole("button", { name: /zoom out/i }));
    expect(screen.getByText("2026")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /zoom out/i }));
    expect(screen.getByText("2019 - 2030")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "2030" }));
    fireEvent.click(screen.getByRole("button", { name: "March 2030" }));
    expect(screen.getByText("March 2030")).toBeInTheDocument();
  });
  it("navigates months and disables out-of-range days", () => {
    render(<DrilldownDatePicker today={today} minDate={new Date(2026, 10, 10)} maxDate={new Date(2026, 10, 20)} />);
    expect(screen.getByRole("gridcell", { name: "Mon Nov 09 2026" })).toBeDisabled();
    expect(screen.getByRole("gridcell", { name: "Tue Nov 10 2026" })).toBeEnabled();
    expect(screen.getByRole("gridcell", { name: "Sat Nov 21 2026" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("December 2026")).toBeInTheDocument();
  });
  it("starts the week on Sunday when asked and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<DrilldownDatePicker ref={ref} today={today} weekStartsOn={0} />);
    const grid = screen.getByRole("grid");
    expect(within(grid).getAllByText(/^[A-Z]$/)[0]).toHaveTextContent("S");
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("SlotGridPicker", () => {
  const start = new Date(2026, 11, 7); // Monday
  it("builds slot keys", () => {
    expect(slotKey(start, 9)).toBe("2026-12-07T09");
  });
  it("toggles slots, skips unavailable ones and summarises the earliest", () => {
    const onValueChange = vi.fn();
    render(<SlotGridPicker startDate={start} hours={[9, 10]} unavailable={[slotKey(start, 10)]} onValueChange={onValueChange} />);
    expect(screen.getByRole("button", { name: "Mon 7, 10:00, booked" })).toBeDisabled();
    const slot = screen.getByRole("button", { name: "Tue 8, 9:00" });
    fireEvent.pointerDown(slot);
    expect(onValueChange).toHaveBeenLastCalledWith(["2026-12-08T09"]);
    expect(slot).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Earliest: Tue, Dec 8 at 9:00")).toBeInTheDocument();
    expect(screen.getByText("1 selected")).toBeInTheDocument();
    fireEvent.pointerDown(slot);
    expect(screen.getByText("0 selected")).toBeInTheDocument();
  });
  it("works from the keyboard and as a controlled component", () => {
    const onValueChange = vi.fn();
    render(<SlotGridPicker startDate={start} hours={[9]} value={["2026-12-07T09"]} onValueChange={onValueChange} />);
    const mon = screen.getByRole("button", { name: "Mon 7, 9:00" });
    expect(mon).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyDown(mon, { key: "Enter" });
    expect(onValueChange).toHaveBeenCalledWith([]);
    expect(mon).toHaveAttribute("aria-pressed", "true");
  });
  it("accepts explicit days and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<SlotGridPicker ref={ref} days={[start, new Date(2026, 11, 9)]} hours={[9]} />);
    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("HeatmapCalendar", () => {
  it("maps counts to levels", () => {
    expect(heatLevel(0)).toBe(0);
    expect(heatLevel(1)).toBe(1);
    expect(heatLevel(5)).toBe(2);
    expect(heatLevel(6)).toBe(3);
    expect(heatLevel(40)).toBe(4);
    expect(heatLevel(2, [2, 4, 6, 8])).toBe(1);
  });
  it("renders one cell per day of the year and selects a day", () => {
    const onValueChange = vi.fn();
    render(<HeatmapCalendar year={2026} data={{ "2026-03-05": 7 }} onValueChange={onValueChange} />);
    expect(screen.getAllByRole("button")).toHaveLength(365);
    const day = screen.getByRole("button", { name: "Mar 5, 2026: 7 contributions" });
    expect(day).toHaveAttribute("data-level", "3");
    fireEvent.click(day);
    expect(onValueChange.mock.calls[0][1]).toBe(7);
    expect(screen.getByText("7 on Mar 5, 2026")).toBeInTheDocument();
    expect(day).toHaveAttribute("aria-pressed", "true");
  });
  it("handles leap years, missing data and a custom unit", () => {
    render(<HeatmapCalendar year={2028} data={{}} unit="commits" />);
    expect(screen.getAllByRole("button")).toHaveLength(366);
    expect(screen.getByRole("button", { name: "Feb 29, 2028: 0 commits" })).toHaveAttribute("data-level", "0");
    expect(screen.getByText("Select a day")).toBeInTheDocument();
  });
  it("is controlled and forwards className", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<HeatmapCalendar ref={ref} className="custom" year={2026} data={{ "2026-01-02": 2 }} value={new Date(2026, 0, 2)} />);
    expect(screen.getByText("2 on Jan 2, 2026")).toBeInTheDocument();
    expect(ref.current).toHaveClass("custom");
  });
});

describe("restored tests (recovered from worker patches)", () => {
  const formatDuration = formatDurationPicker;
  it("formats durations", () => {
    expect(formatDuration(0)).toBe("No duration set");
    expect(formatDuration(5400)).toBe("1 h 30 min");
    expect(formatDuration(3661)).toBe("1 h 1 min 1 sec");
  });
});
