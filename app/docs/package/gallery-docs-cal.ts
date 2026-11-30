import type { ComponentDoc } from "./components-data";

/** Gallery migration docs entries: Calendar grids. */
export const GALLERY_DOCS_CAL: ComponentDoc[] = [
  {
    slug: "calendar",
    name: "Calendar",
    description: "Full date picker: day grid with month and year drill-down, keyboard navigation and spring transitions.",
    usage: "import { Calendar } from \"@goatui/react\";\n\nconst [date, setDate] = useState<Date | null>(null);\n\n<Calendar value={date} onChange={setDate} minDate={new Date()} />",
    propsTitle: "Calendar",
    props: [
      {"name": "value", "type": "Date | null", "default": "-", "description": "Controlled selection."},
      {"name": "defaultValue", "type": "Date", "default": "-", "description": "Uncontrolled initial selection."},
      {"name": "onChange", "type": "(date: Date) => void", "default": "-", "description": "Called with the picked day."},
      {"name": "minDate / maxDate", "type": "Date", "default": "-", "description": "Selectable window."},
      {"name": "disabledDates", "type": "Date[]", "default": "[]", "description": "Specific days to disable."},
    ],
  },
  {
    slug: "mini-calendar",
    name: "MiniCalendar",
    description: "Compact single-month date picker.",
    usage: "import { MiniCalendar } from \"@goatui/react\";\n\n<MiniCalendar defaultValue={new Date()} onChange={(d) => console.log(d)} />",
    propsTitle: "MiniCalendar",
    props: [
      {"name": "value", "type": "Date | null", "default": "-", "description": "Controlled selection."},
      {"name": "defaultValue", "type": "Date", "default": "today", "description": "Uncontrolled initial selection."},
      {"name": "onChange", "type": "(date: Date) => void", "default": "-", "description": "Called with the picked day."},
      {"name": "minDate / maxDate", "type": "Date", "default": "-", "description": "Selectable window."},
    ],
  },
  {
    slug: "multi-month-calendar",
    name: "MultiMonthCalendar",
    description: "Several month grids side by side (stacked on small screens) with one shared selection.",
    usage: "import { MultiMonthCalendar } from \"@goatui/react\";\n\n<MultiMonthCalendar monthCount={3} title=\"Quarter\" onChange={(d) => console.log(d)} />",
    propsTitle: "MultiMonthCalendar",
    props: [
      {"name": "defaultValue", "type": "Date", "default": "today", "description": "Initial selection and starting month."},
      {"name": "monthCount", "type": "number", "default": "3", "description": "How many months to show."},
      {"name": "title", "type": "string", "default": "\"Quarter\"", "description": "Header label."},
      {"name": "onChange", "type": "(date: Date) => void", "default": "-", "description": "Called with the picked day."},
    ],
  },
  {
    slug: "range-calendar",
    name: "RangeCalendar",
    description: "Two-month range picker with hover preview and a nights readout.",
    usage: "import { RangeCalendar } from \"@goatui/react\";\n\nconst [range, setRange] = useState<RangeValue>({ from: null, to: null });\n\n<RangeCalendar value={range} onChange={setRange} />",
    propsTitle: "RangeCalendar",
    props: [
      {"name": "value", "type": "RangeValue", "default": "-", "description": "Controlled range ({ from, to })."},
      {"name": "defaultValue", "type": "RangeValue", "default": "today + 4 days", "description": "Uncontrolled initial range."},
      {"name": "onChange", "type": "(range: RangeValue) => void", "default": "-", "description": "Called on each pick; the second pick closes the range."},
      {"name": "showTwoMonths", "type": "boolean", "default": "true", "description": "Show one or two month grids (second grid hides below sm)."},
      {"name": "minDate / maxDate", "type": "Date", "default": "-", "description": "Selectable window."},
    ],
  },
  {
    slug: "week-calendar",
    name: "WeekCalendar",
    description: "Week time grid with event blocks; pages a 3-day window on small screens.",
    usage: "import { WeekCalendar } from \"@goatui/react\";\n\n<WeekCalendar events={[{ id: 1, title: \"Sync\", day: 0, startHour: 10, lengthH: 1 }]} />",
    propsTitle: "WeekCalendar",
    props: [
      {"name": "events", "type": "WeekEvent[]", "default": "sample week", "description": "Blocks: id, title, day (0 = Monday), startHour, lengthH, color (tone)."},
      {"name": "startHour / endHour", "type": "number", "default": "8 / 19", "description": "Visible hour span."},
      {"name": "title", "type": "string", "default": "\"Week\"", "description": "Header label."},
    ],
  },
  {
    slug: "year-calendar",
    name: "YearCalendar",
    description: "Twelve mini month grids for a whole year.",
    usage: "import { YearCalendar } from \"@goatui/react\";\n\n<YearCalendar year={2026} onChange={(d) => console.log(d)} />",
    propsTitle: "YearCalendar",
    props: [
      {"name": "year", "type": "number", "default": "current year", "description": "Controlled year."},
      {"name": "value / defaultValue", "type": "Date | null / Date", "default": "today", "description": "Selection (controlled or uncontrolled)."},
      {"name": "onChange", "type": "(date: Date) => void", "default": "-", "description": "Called with the picked day."},
    ],
  },
  {
    slug: "event-calendar",
    name: "EventCalendar",
    description: "Month grid with event chips (dots on small screens) and a selected-day panel.",
    usage: "import { EventCalendar } from \"@goatui/react\";\n\n<EventCalendar\n  events={[{ id: 1, title: \"Release\", date: new Date(), time: \"17:00\", color: \"destructive\" }]}\n  onSelectDay={(date, events) => console.log(date, events)}\n/>",
    propsTitle: "EventCalendar",
    props: [
      {"name": "events", "type": "CalendarEvent[]", "default": "sample events", "description": "Events with a Date; color is a tone: primary, success, warning or destructive."},
      {"name": "onSelectDay", "type": "(date: Date, events: CalendarEvent[]) => void", "default": "-", "description": "Called with the picked day and its events."},
    ],
  },
];
