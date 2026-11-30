"use client";

import * as React from "react";
import { AllDayEventBar, AvailabilityStrip, CalendarViewSwitch, DayAgendaList, EventChipStack, MiniRangeCalendar, MonthEventGrid, RecurrenceSummary, TimeRangeSelector, TimeSlotGrid, TimezoneChip, WeekTimeGrid } from "@goatui/react";

function MonthDemo() {
  const [month, setMonth] = React.useState("2026-11");
  const [day, setDay] = React.useState("2026-11-12");
  const ev = [
    { id: "1", date: "2026-11-12" }, { id: "2", date: "2026-11-12", tone: "success" as const }, { id: "3", date: "2026-11-12", tone: "warning" as const }, { id: "4", date: "2026-11-12" },
    { id: "5", date: "2026-11-05", tone: "destructive" as const }, { id: "6", date: "2026-11-18" }, { id: "7", date: "2026-11-18", tone: "success" as const }, { id: "8", date: "2026-11-27" },
  ];
  return <MonthEventGrid className="max-w-sm" month={month} onMonthChange={setMonth} today="2026-11-29" value={day} onValueChange={setDay} events={ev} />;
}
function WeekDemo() {
  const e = (id: string, date: string, s: number, en: number, title: string, tone?: "success" | "warning" | "destructive") => ({ id, date, start: s * 60, end: en * 60, title, tone });
  return <WeekTimeGrid date="2026-11-26" weekStart={1} now={{ date: "2026-11-26", minutes: 11 * 60 + 20 }} events={[
    e("1", "2026-11-23", 9, 10, "Standup"), e("2", "2026-11-24", 10, 12, "Workshop", "success"), e("3", "2026-11-24", 11, 13, "Client call", "warning"),
    e("4", "2026-11-25", 14, 15.5, "Design review"), e("5", "2026-11-26", 9.5, 11, "Planning"), e("6", "2026-11-26", 13, 14, "Lunch", "success"), e("7", "2026-11-27", 16, 17, "Demo", "destructive"),
  ]} />;
}
function SlotDemo() {
  const times = ["9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "1:00 PM", "1:30 PM", "2:00 PM"];
  return <TimeSlotGrid className="max-w-sm" defaultValue="s4" slots={times.map((t, i) => ({ id: "s" + i, label: t, disabled: i === 1 || i === 6 }))} />;
}
function RangeDemo() {
  const [r, setR] = React.useState<{ start: number; end: number } | null>({ start: 10 * 60, end: 11 * 60 + 30 });
  return <div className="max-w-sm space-y-1"><TimeRangeSelector value={r} onValueChange={setR} onCreate={() => {}} /><p className="text-xs text-muted-foreground">Drag to draw a new range, or focus the grid and use arrow keys.</p></div>;
}

export const CALENDAR_DEMOS: Record<string, () => React.ReactElement> = {
  "month-event-grid": () => <MonthDemo />,
  "week-time-grid": () => <WeekDemo />,
  "day-agenda-list": () => <DayAgendaList className="max-w-md" today="2026-11-29" days={[{ date: "2026-11-29", items: [{ id: "a", title: "Design review", start: 600, end: 660, meta: "Room 4" }, { id: "b", title: "Lunch with Asha", start: 780, end: 840, tone: "success" }, { id: "c", title: "Birthday", tone: "warning" }] }, { date: "2026-11-30", items: [] }, { date: "2026-12-01", items: [{ id: "d", title: "Sprint planning", start: 570, end: 630 }] }]} />,
  "mini-range-calendar": () => <MiniRangeCalendar today="2026-11-29" defaultMonth="2026-11" defaultValue={{ start: "2026-11-12", end: "2026-11-18" }} />,
  "event-chip-stack": () => <EventChipStack className="max-w-[11rem]" max={2} chips={[{ id: "a", label: "Standup" }, { id: "b", label: "Design review", tone: "success" }, { id: "c", label: "1:1 with Sam", tone: "warning" }, { id: "d", label: "Retro", tone: "destructive" }]} />,
  "time-slot-grid": () => <SlotDemo />,
  "recurrence-summary": () => <div className="grid max-w-md gap-2"><RecurrenceSummary rule={{ freq: "daily" }} /><RecurrenceSummary rule={{ freq: "weekly", interval: 2, byDay: [1, 3], until: "2027-03-03" }} onEdit={() => {}} /><RecurrenceSummary rule={{ freq: "monthly", monthDay: 22, count: 6 }} /></div>,
  "timezone-chip": () => <div className="flex flex-wrap gap-2"><TimezoneChip timeZone="Asia/Kolkata" at={Date.UTC(2026, 10, 29, 12)} showTime /><TimezoneChip timeZone="America/New_York" at={Date.UTC(2026, 10, 29, 12)} showTime /><TimezoneChip timeZone="Europe/London" at={Date.UTC(2026, 10, 29, 12)} /></div>,
  "availability-strip": () => <div className="grid max-w-lg gap-4"><AvailabilityStrip values={[0, 0.3, 1, 1, 0.6, 0, 0, 0.9, 1, 0.2]} /><AvailabilityStrip tone="success" startHour={8} slotMinutes={30} values={[0, 0, 0.5, 1, 1, 1, 0.5, 0, 0, 0, 0.4, 0.8]} legend={false} /></div>,
  "all-day-event-bar": () => <AllDayEventBar className="max-w-xl" date="2026-11-26" events={[{ id: "a", title: "Conference", start: "2026-11-24", end: "2026-11-26" }, { id: "b", title: "Team offsite", start: "2026-11-25", end: "2026-12-02", tone: "success" }, { id: "c", title: "Holiday", start: "2026-11-28", end: "2026-11-28", tone: "warning" }]} />,
  "calendar-view-switch": () => <CalendarViewSwitch defaultValue="week" />,
  "time-range-selector": () => <RangeDemo />,
};
