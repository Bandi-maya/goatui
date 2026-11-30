# Integration notes: Calendar grids (worker D)

All component code is in new files except two additive edits to existing files, listed below. The docs hooks are NOT applied to existing files.

## Scope

The 8 calendar grid prims: Calendar, MiniCalendar, MultiMonthCalendar, RangeCalendar, WeekCalendar, YearCalendar, AgendaCalendar, EventCalendar. The CalendarFamily catalog file (RecurrencePicker, DurationPicker, DrilldownDatePicker, SlotGridPicker, HeatmapCalendar) was already migrated by worker E (gallery-calendars-pickers-vs-batch9.patch) and is deliberately not touched here. Date/Time input pickers belong to another worker and are disjoint.

## 0. Existing files edited (additive only, included in this patch)

- `packages/react/src/lib/icons.tsx`: appended ChevronLeftIcon, ChevronRightIcon, ClockIcon (same base() pattern as the existing icons).
- `packages/react/src/index.ts`: the block starting with `// Gallery migration: Calendar grids` appended at the END (8 export lines plus types). If another worker's patch already touched the END of index.ts, use the `-noindex` variant of this patch and paste the block by hand (Appendix below).
- `packages/react/vitest.setup.ts`: NOT edited. The IntersectionObserver stub needed by YearCalendar's whileInView is scoped to the top of tests/calendar-grids.test.tsx, so other suites keep their no-IO fallback behaviour.

## 1. New shared module (internal)

`packages/react/src/lib/calendar-grid.ts`: MONTHS/WEEKDAYS constants, startOfDay, addDays, addMonths, sameDay, monthMatrix, CalendarEventTone and the EVENT_TONE_CHIP/DOT class maps. Internal; not exported from the package index. Event accents map onto the semantic tokens (primary/success/warning/destructive) - the gallery's raw palette names (blue/emerald/amber/rose) became tone names, which is the one intentional API rename.

## 2. `app/docs/package/components-data.ts` (not applied)

    import { GALLERY_DOCS_CAL } from "./gallery-docs-cal";
    ...
    export const COMPONENT_DOCS: ComponentDoc[] = [ ...existing entries..., ...GALLERY_DOCS_CAL ];

## 3. `app/docs/package/component-demo.tsx` (not applied)

Add `import { GALLERY_DEMOS_CAL } from "./gallery-demos-cal";` and end the DEMOS object with `...GALLERY_DEMOS_CAL`.

## Slugs added (8)

calendar, mini-calendar, multi-month-calendar, range-calendar, week-calendar, year-calendar, agenda-calendar, event-calendar.

## Dependencies

No new npm dependencies. Uses the package's existing framer-motion (already used by 10+ batch-9 components). The gallery's @hugeicons imports were replaced with package icons.

## Appendix: the exact index.ts export block (for manual merge)

    // Gallery migration: Calendar grids
    export { Calendar, type CalendarProps } from "./components/calendar";
    export { MiniCalendar, type MiniCalendarProps } from "./components/mini-calendar";
    export { MultiMonthCalendar, type MultiMonthCalendarProps } from "./components/multi-month-calendar";
    export { RangeCalendar, type RangeCalendarProps, type RangeValue } from "./components/range-calendar";
    export { WeekCalendar, type WeekCalendarProps, type WeekEvent } from "./components/week-calendar";
    export { YearCalendar, type YearCalendarProps } from "./components/year-calendar";
    export { AgendaCalendar, type AgendaCalendarProps, type AgendaEvent } from "./components/agenda-calendar";
    export { EventCalendar, type EventCalendarProps, type CalendarEvent } from "./components/event-calendar";
