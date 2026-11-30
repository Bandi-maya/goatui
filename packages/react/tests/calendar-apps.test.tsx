import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  BookingSlotPicker, AvailabilityGrid, AppointmentCardList, EventCreationSheet,
  WeekPlanner, DaySchedule, ResourceTimeline, ShiftSchedule, RsvpCard,
  EventCard, MeetingPoll, BookingConfirmCard, AgendaList,
} from "../src";

const day = (offset: number) => new Date(2026, 10, 29 + offset);
const isoOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

describe("BookingSlotPicker", () => {
  const days = [
    { date: day(1), slots: ["09:00", "09:30", "10:00"] },
    { date: day(2), slots: ["11:00"] },
    { date: day(3), slots: ["12:00"] },
    { date: day(4), slots: ["13:00"] },
    { date: day(5), slots: ["14:00"] },
  ];
  it("selects a slot and confirms with the summary", () => {
    const onConfirm = vi.fn();
    render(<BookingSlotPicker days={days} onConfirm={onConfirm} />);
    fireEvent.click(screen.getByRole("button", { name: "09:30" }));
    fireEvent.click(screen.getByRole("button", { name: /confirm booking/i }));
    expect(onConfirm).toHaveBeenCalledWith(day(1), "09:30");
  });
  it("paged navigation moves to the next set of days", () => {
    render(<BookingSlotPicker days={days} />);
    expect(screen.getByText("09:00")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /next days/i }));
    expect(screen.queryByText("09:00")).not.toBeInTheDocument();
    expect(screen.getByText("14:00")).toBeInTheDocument();
  });
});

describe("AvailabilityGrid", () => {
  it("toggles a cell and reports the new selection", () => {
    const onChange = vi.fn();
    render(<AvailabilityGrid hours={["09:00", "10:00"]} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", { name: /m 09:00 unavailable/i }));
    const arg = onChange.mock.calls[0][0] as Record<number, string[]>;
    expect(arg[1]).toContain("09:00");
  });
  it("respects controlled value", () => {
    render(<AvailabilityGrid hours={["09:00", "10:00"]} available={{ 1: ["09:00"] }} />);
    expect(screen.getByRole("button", { name: /m 09:00 available/i })).toHaveAttribute("aria-pressed", "true");
    const pressed = screen.getAllByRole("button").filter((b) => b.getAttribute("aria-pressed") === "true");
    expect(pressed).toHaveLength(1);
  });
});

describe("AppointmentCardList", () => {
  const appointments = [
    { id: "a1", person: "Maya Bandi", title: "Checkup", when: "Mon 09:00", status: "confirmed" as const },
    { id: "a2", person: "Dev Rao", title: "Consult", when: "Tue 14:00", status: "pending" as const },
  ];
  it("renders cards with status badges and actions", () => {
    const onCancel = vi.fn();
    render(<AppointmentCardList appointments={appointments} onCancel={onCancel} />);
    expect(screen.getByText("Maya Bandi")).toBeInTheDocument();
    expect(screen.getByText("confirmed")).toBeInTheDocument();
    expect(screen.getByText("pending")).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: /cancel/i })[0]);
    expect(onCancel).toHaveBeenCalledWith("a1");
  });
  it("shows empty state", () => {
    render(<AppointmentCardList appointments={[]} />);
    expect(screen.getByText(/no appointments/i)).toBeInTheDocument();
  });
});

describe("EventCreationSheet", () => {
  it("creates an event with title and times", () => {
    const onCreate = vi.fn();
    render(<EventCreationSheet onCreate={onCreate} />);
    fireEvent.change(screen.getByLabelText(/title/i), { target: { value: "Design review" } });
    fireEvent.change(screen.getByLabelText(/^date$/i), { target: { value: "2026-11-30" } });
    fireEvent.click(screen.getByRole("button", { name: /create event/i }));
    expect(onCreate).toHaveBeenCalledWith(expect.objectContaining({ title: "Design review" }));
  });
  it("hides times for all-day events", () => {
    render(<EventCreationSheet />);
    expect(screen.getByLabelText(/start/i)).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText(/all day/i));
    expect(screen.queryByLabelText(/start/i)).not.toBeInTheDocument();
  });
  it("calls onCancel", () => {
    const onCancel = vi.fn();
    render(<EventCreationSheet onCancel={onCancel} />);
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));
    expect(onCancel).toHaveBeenCalled();
  });
});

describe("WeekPlanner", () => {
  const days = [day(0), day(1), day(2), day(3), day(4), day(5), day(6)];
  it("renders event blocks and selects them", () => {
    const onSelectEvent = vi.fn();
    render(<WeekPlanner days={days} events={[{ id: "e1", dayIso: isoOf(day(1)), title: "Standup", startMinutes: 60, durationMinutes: 30 }]} onSelectEvent={onSelectEvent} />);
    fireEvent.click(screen.getByRole("button", { name: /standup/i }));
    expect(onSelectEvent).toHaveBeenCalledWith("e1");
  });
  it("fires onCreateAt for empty slots", () => {
    const onCreateAt = vi.fn();
    render(<WeekPlanner days={days} onCreateAt={onCreateAt} />);
    fireEvent.click(screen.getAllByRole("button", { name: /create event/i })[0]);
    expect(onCreateAt).toHaveBeenCalledWith(isoOf(day(0)), 0);
  });
});

describe("DaySchedule", () => {
  it("renders events and a now line", () => {
    render(<DaySchedule title="Today" nowMinutes={120} events={[{ id: "e1", title: "Focus", startMinutes: 30, durationMinutes: 60 }]} />);
    expect(screen.getByText("Today")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /focus/i })).toBeInTheDocument();
  });
});

describe("ResourceTimeline", () => {
  it("renders resource rows with booking bars", () => {
    const onSelectBooking = vi.fn();
    render(<ResourceTimeline resources={[{ id: "r1", name: "Room A", bookings: [{ id: "b1", label: "Standup", startMinutes: 60, durationMinutes: 60 }] }]} onSelectBooking={onSelectBooking} />);
    expect(screen.getByText("Room A")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /standup/i }));
    expect(onSelectBooking).toHaveBeenCalledWith("r1", "b1");
  });
});

describe("ShiftSchedule", () => {
  const days = [day(0), day(1)];
  it("renders shifts and off days", () => {
    const onSelectShift = vi.fn();
    render(<ShiftSchedule days={days} rows={[{ id: "r1", person: "Maya", role: "Nurse", shifts: { [isoOf(day(0))]: { id: "s1", label: "Morning", time: "06:00-14:00", tone: "success" } } }]} onSelectShift={onSelectShift} />);
    expect(screen.getByText("Maya")).toBeInTheDocument();
    expect(screen.getByText("Off")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /morning/i }));
    expect(onSelectShift).toHaveBeenCalledWith("r1", "s1");
  });
});

describe("RsvpCard", () => {
  it("selects a response and reports it", () => {
    const onRespond = vi.fn();
    render(<RsvpCard title="Launch party" counts={{ going: 12, maybe: 3 }} onRespond={onRespond} />);
    fireEvent.click(screen.getByRole("radio", { name: /going/i }));
    expect(onRespond).toHaveBeenCalledWith("going");
    expect(screen.getByRole("radio", { name: /going/i })).toHaveAttribute("aria-checked", "true");
  });
});

describe("EventCard", () => {
  it("renders as a button and fires onSelect", () => {
    const onSelect = vi.fn();
    render(<EventCard title="Sync" when="10:00 - 10:30" attendeeNames={["Maya Bandi", "Dev Rao", "Ana", "Kai"]} onSelect={onSelect} />);
    fireEvent.click(screen.getByRole("button", { name: /sync/i }));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.getByText("+1")).toBeInTheDocument();
  });
});

describe("MeetingPoll", () => {
  const options = [
    { id: "o1", label: "Tue 10:00", votes: 4 },
    { id: "o2", label: "Wed 14:00", votes: 7 },
  ];
  it("toggles votes and submits the count", () => {
    const onToggle = vi.fn();
    const onSubmit = vi.fn();
    render(<MeetingPoll options={options} onToggle={onToggle} onSubmit={onSubmit} />);
    const submit = screen.getByRole("button", { name: /submit votes/i });
    expect(submit).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: /tue 10:00/i }));
    expect(onToggle).toHaveBeenCalledWith("o1", true);
    expect(submit).toBeEnabled();
    fireEvent.click(submit);
    expect(onSubmit).toHaveBeenCalled();
  });
});

describe("BookingConfirmCard", () => {
  it("renders details and fires actions", () => {
    const onCancelBooking = vi.fn();
    render(<BookingConfirmCard when="Tue 10:00" with="Dev" reference="BK-123" onCancelBooking={onCancelBooking} />);
    expect(screen.getByText("BK-123")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /cancel booking/i }));
    expect(onCancelBooking).toHaveBeenCalled();
  });
});

describe("AgendaList", () => {
  it("groups items by day and selects them", () => {
    const onSelectItem = vi.fn();
    render(<AgendaList days={[{ label: "Today", items: [{ id: "a1", title: "Standup", when: "09:00" }] }]} onSelectItem={onSelectItem} />);
    expect(screen.getByText("Today")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /standup/i }));
    expect(onSelectItem).toHaveBeenCalledWith("a1");
  });
  it("shows empty state with no days", () => {
    render(<AgendaList days={[]} />);
    expect(screen.getByText(/no events/i)).toBeInTheDocument();
  });
});
