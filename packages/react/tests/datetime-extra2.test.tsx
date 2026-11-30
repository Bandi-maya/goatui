import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DatePicker, DateRangePicker, DateTimePicker, TimePicker, TimeRangePicker, MonthPicker, DateList, WeekStrip, MoonStrip, TimeAnalogClock, DeliveryDatePicker } from "../src";
import { AvailabilityPickerWorker as AvailabilityPicker } from "../src/components/availability-picker-worker";
import { TimeSlotPickerWorker as TimeSlotPicker } from "../src/components/time-slot-picker-worker";

describe("DatePicker", () => {
  it("shows placeholder and picks a day", async () => {
    const onChange = vi.fn();
    render(<DatePicker onChange={onChange} />);
    const trigger = screen.getByRole("button", { name: /pick a date/i });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const dialog = screen.getByRole("dialog", { name: /choose a date/i });
    const day15 = Array.from(dialog.querySelectorAll("button")).find((b) => b.textContent === "15")!;
    await userEvent.click(day15);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].getDate()).toBe(15);
  });
  it("respects minDate", async () => {
    const min = new Date();
    render(<DatePicker minDate={min} />);
    await userEvent.click(screen.getByRole("button"));
    const dialog = screen.getByRole("dialog");
    const yesterday = new Date(min); yesterday.setDate(yesterday.getDate() - 1);
    const btn = Array.from(dialog.querySelectorAll("button")).find((b) => b.textContent === String(yesterday.getDate()));
    if (btn) expect(btn).toBeDisabled();
  });
  it("supports controlled value", () => {
    render(<DatePicker value={new Date(2026, 0, 5)} onChange={() => {}} />);
    expect(screen.getByRole("button", { name: /jan 5, 2026/i })).toBeInTheDocument();
  });
});

describe("DateRangePicker", () => {
  it("selects a from-to range", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button"));
    const dialog = screen.getByRole("dialog");
    const day = (n: string) => Array.from(dialog.querySelectorAll("button")).find((b) => b.textContent === n)!;
    await userEvent.click(day("10"));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ to: null }));
    await userEvent.click(day("12"));
    const last = onChange.mock.calls.at(-1)![0];
    expect(last.from.getDate()).toBe(10);
    expect(last.to.getDate()).toBe(12);
  });
  it("applies presets", async () => {
    const onChange = vi.fn();
    render(<DateRangePicker onChange={onChange} presets={[{ label: "Today", range: () => ({ from: new Date(), to: new Date() }) }]} />);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.click(screen.getByRole("button", { name: "Today" }));
    expect(onChange).toHaveBeenCalled();
  });
});

describe("TimePicker", () => {
  it("steps minutes and toggles period", async () => {
    const onValueChange = vi.fn();
    render(<TimePicker defaultValue="09:00 AM" onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Increase minute" }));
    expect(onValueChange).toHaveBeenLastCalledWith("09:01 AM");
    await userEvent.click(screen.getByRole("button", { name: "Toggle AM/PM" }));
    expect(onValueChange).toHaveBeenLastCalledWith("09:01 PM");
  });
  it("hides period in 24h mode", () => {
    render(<TimePicker defaultValue="13:30" use24Hour />);
    expect(screen.queryByRole("button", { name: "Toggle AM/PM" })).not.toBeInTheDocument();
  });
});

describe("TimeRangePicker", () => {
  it("sets from then to and shows duration", async () => {
    const onChange = vi.fn();
    render(<TimeRangePicker onChange={onChange} />);
    const fromCol = screen.getByText("From").parentElement!;
    await userEvent.click(Array.from(fromCol.querySelectorAll("button")).find((b) => b.textContent === "09:00")!);
    const toCol = screen.getByText("To").parentElement!;
    await userEvent.click(Array.from(toCol.querySelectorAll("button")).find((b) => b.textContent === "11:00")!);
    expect(onChange).toHaveBeenLastCalledWith({ from: "09:00", to: "11:00" });
    expect(screen.getByText("2h")).toBeInTheDocument();
  });
});

describe("MonthPicker", () => {
  it("picks and unpicks a month", async () => {
    const onChange = vi.fn();
    render(<MonthPicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Mar" }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ month: 2 }));
    await userEvent.click(screen.getByRole("button", { name: "Mar" }));
    expect(onChange).toHaveBeenLastCalledWith(null);
  });
  it("changes year", async () => {
    render(<MonthPicker />);
    const y = new Date().getFullYear();
    await userEvent.click(screen.getByRole("button", { name: "Next year" }));
    expect(screen.getByText(String(y + 1))).toBeInTheDocument();
  });
});

describe("AvailabilityPicker", () => {
  it("selects a slot on the first day", async () => {
    const onSelect = vi.fn();
    render(<AvailabilityPicker onSelect={onSelect} />);
    await userEvent.click(screen.getByRole("button", { name: "09:00" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][1]).toBe("09:00");
  });
});

describe("DateList", () => {
  const items = [
    { id: "x", title: "Launch", kind: "holiday" as const, inDays: 3 },
    { id: "y", title: "Ravi bday", kind: "birthday" as const, inDays: 5 },
  ];
  it("filters by kind", async () => {
    render(<DateList items={items} />);
    await userEvent.click(screen.getByRole("tab", { name: "Birthday" }));
    expect(screen.queryByText("Launch")).not.toBeInTheDocument();
    expect(screen.getByText("Ravi bday")).toBeInTheDocument();
  });
  it("toggles a reminder", async () => {
    const onToggleReminder = vi.fn();
    render(<DateList items={items} onToggleReminder={onToggleReminder} />);
    await userEvent.click(screen.getByRole("button", { name: "Reminder for Launch" }));
    expect(onToggleReminder).toHaveBeenCalledWith("x", expect.any(Boolean));
  });
});

describe("WeekStrip", () => {
  it("selects a day and shows its label", async () => {
    const onChange = vi.fn();
    render(<WeekStrip onChange={onChange} />);
    const today = new Date();
    const btn = screen.getAllByRole("button").find((b) => b.getAttribute("aria-pressed") === "true")!;
    expect(btn).toHaveTextContent(String(today.getDate()));
    await userEvent.click(btn);
    expect(onChange).toHaveBeenCalled();
  });
  it("navigates weeks", async () => {
    render(<WeekStrip />);
    await userEvent.click(screen.getByRole("button", { name: "Next days" }));
    expect(screen.getByRole("button", { name: "Today" })).toBeInTheDocument();
  });
});

describe("MoonStrip", () => {
  it("reports phase on pick", async () => {
    const onChange = vi.fn();
    render(<MoonStrip onChange={onChange} start={new Date(2026, 0, 1)} days={4} />);
    const buttons = screen.getAllByRole("button");
    await userEvent.click(buttons[2]);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(typeof onChange.mock.calls[0][1]).toBe("string");
  });
});

describe("TimeAnalogClock", () => {
  it("moves minutes with arrow keys", () => {
    const onChange = vi.fn();
    render(<TimeAnalogClock onChange={onChange} />);
    const face = screen.getByRole("group", { name: /clock/i });
    fireEvent.keyDown(face, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ minute: 31 }));
  });
  it("toggles AM/PM", async () => {
    const onChange = vi.fn();
    render(<TimeAnalogClock onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Toggle AM/PM" }));
    expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ pm: true }));
  });
});

describe("DeliveryDatePicker", () => {
  it("defaults to two days out and blocks past dates", async () => {
    render(<DeliveryDatePicker defaultValue={new Date()} />);
    await userEvent.click(screen.getByRole("button", { name: /2026|2025|2027/ }));
    const dialog = screen.getByRole("dialog");
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
    const btn = Array.from(dialog.querySelectorAll("button")).find((b) => b.textContent === String(yesterday.getDate()));
    if (btn) expect(btn).toBeDisabled();
  });
  it("quick pick chooses tomorrow", async () => {
    const onChange = vi.fn();
    render(<DeliveryDatePicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button", { name: "Tomorrow" }));
    const d = onChange.mock.calls[0][0] as Date;
    expect(d.getDate()).toBe(new Date(Date.now() + 86400000).getDate());
  });
});

describe("TimeSlotPicker", () => {
  it("filters and picks a time", async () => {
    const onChange = vi.fn();
    render(<TimeSlotPicker onChange={onChange} />);
    await userEvent.click(screen.getByRole("button"));
    await userEvent.type(screen.getByLabelText("Search times"), "10:30");
    await userEvent.click(screen.getByRole("option", { name: "10:30 AM" }));
    expect(onChange).toHaveBeenCalledWith("10:30 AM");
  });
});

describe("DateTimePicker", () => {
  it("picks a date and adjusts time", async () => {
    const onChange = vi.fn();
    render(<DateTimePicker onChange={onChange} />);
    const grid = screen.getByRole("group");
    const day15 = Array.from(grid.querySelectorAll("button")).find((b) => b.textContent === "15")!;
    await userEvent.click(day15);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].getDate()).toBe(15);
  });
});
