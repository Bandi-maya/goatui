# Gallery migration notes: Media remainder + planner lists

Twenty components migrated from the gallery's ui prims into `@goatui/react`.
Same editorial card style as the earlier list batches (serif headings, dashed
dividers, card shadow token), all stateful with uncontrolled defaults and
`onChange` callbacks.

## Components
UploadProgressList, BirthdayList, BookingList, Bookmarks, Departures,
DayPlanner, DoseSchedule, ExamDays, FilterableList, GateCheck, Glossary,
GradeSheet, HoldShelf, Holidays, Ingredients, Itinerary, Ledger, Lineup,
MoonStrip, Podium.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Media remainder + planner lists`.
- Docs entries: `app/docs/package/gallery-docs-media-planner.ts`
  (`GALLERY_DOCS_MEDIA_PLANNER`) - spread into the docs data like the other
  `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-media-planner.tsx`
  (`GALLERY_DEMOS_MEDIA_PLANNER`) - keyed by slug, one per component.
- Tests: `packages/react/tests/media-planner-lists.test.tsx` (20 tests).

## Migration changes vs the gallery prims
- `clsx` replaced with the package `cn`; `@hugeicons/*` replaced with
  `src/lib/icons.tsx` (this batch adds BellIcon, ArrowLeftIcon,
  ArrowRightIcon, HeartIcon and FileIcon).
- UploadProgressList hand-ported: demo scaffolding stripped, inline hsl()
  colors mapped to `bg-destructive` / `bg-success` / `bg-primary` tokens,
  inline SVGs replaced with package icons, `role="progressbar"` added.
- `filterable-list.tsx` and `ledger.tsx` had default-only exports; named
  exports added so they can be re-exported from the package index.
- Ingredients' conditional step icons use the package MinusIcon / PlusIcon.
- No raw palette colors (rose/amber/blue/emerald) anywhere; tone tokens only.
- DayPlanner is a single-day editorial hour grid - the nearest package
  neighbor is WeekCalendar (a 7-day time grid); they are deliberately
  different components.

## Conventions followed
api-conventions.md: token-only Tailwind, forwardRef, cn() last, no any,
gallery sample data as default props, motion-reduce guards via
useReducedMotion.
