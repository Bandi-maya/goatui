"use client";

import * as React from "react";
import {
  Calendar, MiniCalendar, MultiMonthCalendar, RangeCalendar, WeekCalendar, YearCalendar,
  AgendaCalendar, EventCalendar,
} from "@goatui/react";

function CalendarDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date());
  return <Calendar value={date} onChange={setDate} />;
}

export const GALLERY_DEMOS_CAL: Record<string, () => React.ReactElement> = {
  calendar: () => <CalendarDemo />,
  "mini-calendar": () => <MiniCalendar />,
  "multi-month-calendar": () => <MultiMonthCalendar monthCount={3} title="Quarter" />,
  "range-calendar": () => <RangeCalendar />,
  "week-calendar": () => <WeekCalendar />,
  "year-calendar": () => <YearCalendar />,
  "agenda-calendar": () => <AgendaCalendar />,
  "event-calendar": () => <EventCalendar />,
};
