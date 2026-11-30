import type { ComponentDoc, PropRow } from "./components-data";

const cls: PropRow = { name: "className", type: "string", default: "-", description: "Merged last, so overrides win." };

export const CALENDAR_DOCS: ComponentDoc[] = [
  {
    slug: "month-event-grid",
    name: "MonthEventGrid",
    description: "Month grid with up to three event dots under each day. Arrow keys move between days, and days read out their event count.",
    usage: `import { MonthEventGrid } from "@goatui/react";

<MonthEventGrid month="2026-11" events={events} value={day} onValueChange={setDay} onMonthChange={setMonth} />`,
    propsTitle: "MonthEventGrid",
    props: [
      { name: "month", type: "string", default: "-", description: "Month shown, YYYY-MM." },
      { name: "onMonthChange", type: "(month: string) => void", default: "-", description: "Previous, next and arrow-key paging." },
      { name: "events", type: "MonthEvent[]", default: "[]", description: "Events with id, date, tone, title." },
      { name: "value / onValueChange", type: "string", default: "-", description: "Selected ISO date." },
      { name: "today", type: "string", default: "-", description: "Date to mark. Not read from the clock." },
      { name: "weekStart", type: "0 | 1", default: "0", description: "Sunday or Monday first." },
      { name: "maxDots", type: "number", default: "3", description: "Dots before a plus sign." },
      { name: "locale", type: "string", default: "\"en-US\"", description: "Locale for names and dates." },
      cls,
    ],
  },
  {
    slug: "week-time-grid",
    name: "WeekTimeGrid",
    description: "Seven-day hour grid. Overlapping events share the column and a now line marks the current time.",
    usage: `import { WeekTimeGrid } from "@goatui/react";

<WeekTimeGrid date="2026-11-26" weekStart={1} events={events} now={{ date: "2026-11-26", minutes: 640 }} />`,
    propsTitle: "WeekTimeGrid",
    props: [
      { name: "date", type: "string", default: "-", description: "Any date in the week." },
      { name: "events", type: "TimedEvent[]", default: "-", description: "Events with id, date, start, end (minutes), title, tone." },
      { name: "weekStart", type: "0 | 1", default: "0", description: "First day." },
      { name: "startHour / endHour", type: "number", default: "7 / 19", description: "Hours drawn." },
      { name: "hourHeight", type: "number", default: "40", description: "Px per hour." },
      { name: "now", type: "{ date: string; minutes: number }", default: "-", description: "Where to draw the now line." },
      { name: "onEventClick", type: "(event) => void", default: "-", description: "Click handler." },
      { name: "use24h", type: "boolean", default: "false", description: "24-hour labels." },
      { name: "locale", type: "string", default: "\"en-US\"", description: "Locale for names and dates." },
      cls,
    ],
  },
  {
    slug: "day-agenda-list",
    name: "DayAgendaList",
    description: "Agenda list: a heading per day, then rows with time range, title and tone bar.",
    usage: `import { DayAgendaList } from "@goatui/react";

<DayAgendaList days={[{ date: "2026-11-29", items }]} today="2026-11-29" />`,
    propsTitle: "DayAgendaList",
    props: [
      { name: "days", type: "AgendaDay[]", default: "-", description: "Days with date and items (id, title, start, end, meta, tone)." },
      { name: "onItemClick", type: "(item, date) => void", default: "-", description: "Click handler." },
      { name: "today", type: "string", default: "-", description: "Adds a Today badge." },
      { name: "emptyText", type: "string", default: "\"No events\"", description: "Shown for empty days." },
      { name: "use24h", type: "boolean", default: "false", description: "24-hour times." },
      { name: "locale", type: "string", default: "\"en-US\"", description: "Locale for names and dates." },
      cls,
    ],
  },
  {
    slug: "mini-range-calendar",
    name: "MiniRangeCalendar",
    description: "Compact month for picking a date range. Hover previews the span and a reversed pick swaps the ends.",
    usage: `import { MiniRangeCalendar } from "@goatui/react";

<MiniRangeCalendar defaultMonth="2026-11" onValueChange={setRange} />`,
    propsTitle: "MiniRangeCalendar",
    props: [
      { name: "month / defaultMonth", type: "string", default: "from range", description: "Shown month, YYYY-MM." },
      { name: "onMonthChange", type: "(month: string) => void", default: "-", description: "Month paging." },
      { name: "value / defaultValue", type: "DateRange", default: "{}", description: "Start and end ISO dates." },
      { name: "onValueChange", type: "(range: DateRange) => void", default: "-", description: "Called on each click." },
      { name: "today", type: "string", default: "-", description: "Date to mark." },
      { name: "weekStart", type: "0 | 1", default: "0", description: "First day." },
      { name: "locale", type: "string", default: "\"en-US\"", description: "Locale for names and dates." },
      cls,
    ],
  },
  {
    slug: "event-chip-stack",
    name: "EventChipStack",
    description: "Stack of event chips for one day. Extra chips fold into a +n more button that expands the list.",
    usage: `import { EventChipStack } from "@goatui/react";

<EventChipStack max={2} chips={[{ id: "a", label: "Standup" }, { id: "b", label: "Review" }, { id: "c", label: "1:1" }]} />`,
    propsTitle: "EventChipStack",
    props: [
      { name: "chips", type: "StackChip[]", default: "-", description: "Chips with id, label, tone." },
      { name: "max", type: "number", default: "3", description: "Chips before the overflow button." },
      { name: "onChipClick", type: "(chip) => void", default: "-", description: "Click handler." },
      { name: "moreText", type: "(hidden: number) => string", default: "+n more", description: "Overflow text." },
      cls,
    ],
  },
  {
    slug: "time-slot-grid",
    name: "TimeSlotGrid",
    description: "Grid of bookable time slots as a radio group. Taken slots are disabled and struck through.",
    usage: `import { TimeSlotGrid } from "@goatui/react";

<TimeSlotGrid slots={[{ id: "9", label: "9:00 AM" }, { id: "930", label: "9:30 AM", disabled: true }]} onValueChange={setSlot} />`,
    propsTitle: "TimeSlotGrid",
    props: [
      { name: "slots", type: "TimeSlot[]", default: "-", description: "Slots with id, label, disabled." },
      { name: "value / defaultValue", type: "string | null", default: "null", description: "Selected id." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on pick." },
      { name: "columns", type: "number", default: "3", description: "Grid columns." },
      { name: "label", type: "string", default: "\"Time slots\"", description: "Accessible name." },
      cls,
    ],
  },
  {
    slug: "recurrence-summary",
    name: "RecurrenceSummary",
    description: "One-line summary of a repeat rule in words, with an optional Edit button. summarizeRecurrence returns the text alone.",
    usage: `import { RecurrenceSummary } from "@goatui/react";

<RecurrenceSummary rule={{ freq: "weekly", interval: 2, byDay: [1, 3] }} onEdit={edit} />`,
    propsTitle: "RecurrenceSummary",
    props: [
      { name: "rule", type: "RecurrenceRule", default: "-", description: "freq, interval, byDay, monthDay, until, count." },
      { name: "onEdit", type: "() => void", default: "-", description: "Shows the Edit button." },
      { name: "editLabel", type: "string", default: "\"Edit\"", description: "Button text." },
      { name: "locale", type: "string", default: "\"en-US\"", description: "Locale for names and dates." },
      cls,
    ],
  },
  {
    slug: "timezone-chip",
    name: "TimezoneChip",
    description: "Small chip with a city from the zone name, UTC offset and optional local time.",
    usage: `import { TimezoneChip } from "@goatui/react";

<TimezoneChip timeZone="Asia/Kolkata" at={Date.now()} showTime />`,
    propsTitle: "TimezoneChip",
    props: [
      { name: "timeZone", type: "string", default: "-", description: "IANA name." },
      { name: "at", type: "Date | number", default: "-", description: "Moment for the offset and time. Pass one so output is stable." },
      { name: "showTime", type: "boolean", default: "false", description: "Show the local time." },
      { name: "locale", type: "string", default: "\"en-US\"", description: "Locale for names and dates." },
      cls,
    ],
  },
  {
    slug: "availability-strip",
    name: "AvailabilityStrip",
    description: "One row of cells shaded by how busy each slot is, with screen reader text per cell.",
    usage: `import { AvailabilityStrip } from "@goatui/react";

<AvailabilityStrip startHour={9} values={[0, 0.5, 1, 1, 0.2, 0]} />`,
    propsTitle: "AvailabilityStrip",
    props: [
      { name: "values", type: "number[]", default: "-", description: "Busy level per slot, 0 to 1." },
      { name: "startHour", type: "number", default: "9", description: "Hour of the first slot." },
      { name: "slotMinutes", type: "number", default: "60", description: "Minutes per slot." },
      { name: "tone", type: "GoatTone", default: "\"primary\"", description: "Colour." },
      { name: "label", type: "string", default: "\"Availability\"", description: "List name." },
      { name: "legend", type: "boolean", default: "true", description: "Show the scale text." },
      cls,
    ],
  },
  {
    slug: "all-day-event-bar",
    name: "AllDayEventBar",
    description: "Multi-day bars across a week. Overlaps take their own row and a bar cut by the week edge shows an arrow.",
    usage: `import { AllDayEventBar } from "@goatui/react";

<AllDayEventBar date="2026-11-26" events={[{ id: "a", title: "Conference", start: "2026-11-24", end: "2026-11-26" }]} />`,
    propsTitle: "AllDayEventBar",
    props: [
      { name: "date", type: "string", default: "-", description: "Any date in the week." },
      { name: "events", type: "AllDayEvent[]", default: "-", description: "Events with id, title, start, end (inclusive), tone." },
      { name: "weekStart", type: "0 | 1", default: "0", description: "First day." },
      { name: "onEventClick", type: "(event) => void", default: "-", description: "Click handler." },
      cls,
    ],
  },
  {
    slug: "calendar-view-switch",
    name: "CalendarViewSwitch",
    description: "Segmented switch for calendar views, as a radio group with arrow-key selection.",
    usage: `import { CalendarViewSwitch } from "@goatui/react";

<CalendarViewSwitch value={view} onValueChange={setView} />`,
    propsTitle: "CalendarViewSwitch",
    props: [
      { name: "options", type: "ViewOption[]", default: "Day, Week, Month, Agenda", description: "Options with id and label." },
      { name: "value / defaultValue", type: "string", default: "first", description: "Selected id." },
      { name: "onValueChange", type: "(id: string) => void", default: "-", description: "Called on change." },
      { name: "label", type: "string", default: "\"Calendar view\"", description: "Accessible name." },
      cls,
    ],
  },
  {
    slug: "time-range-selector",
    name: "TimeRangeSelector",
    description: "Drag on an hour grid to draw a time range. Snaps to steps. Arrow keys move it, Shift with arrows resizes it, Enter confirms.",
    usage: `import { TimeRangeSelector } from "@goatui/react";

<TimeRangeSelector startHour={8} endHour={18} onCreate={(range) => addEvent(range)} />`,
    propsTitle: "TimeRangeSelector",
    props: [
      { name: "startHour / endHour", type: "number", default: "8 / 18", description: "Hours drawn." },
      { name: "hourHeight", type: "number", default: "40", description: "Px per hour." },
      { name: "step", type: "number", default: "15", description: "Snap in minutes." },
      { name: "value / defaultValue", type: "TimeRange | null", default: "null", description: "Selected start and end, in minutes." },
      { name: "onValueChange", type: "(range) => void", default: "-", description: "Called while dragging and on key changes." },
      { name: "onCreate", type: "(range) => void", default: "-", description: "Called when the drag ends or Enter is pressed." },
      { name: "use24h", type: "boolean", default: "false", description: "24-hour labels." },
      { name: "children", type: "ReactNode", default: "-", description: "Existing events to draw under the selection." },
      cls,
    ],
  },
];
