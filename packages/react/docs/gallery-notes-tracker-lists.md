# Gallery migration notes: Tracker lists

Twenty everyday tracker/list components migrated from the gallery's ui prims
into `@goatui/react`. Same editorial card style as the Calendar grids batch
(serif headings, dashed dividers, card shadow token), all stateful with
uncontrolled defaults and `onChange` callbacks.

## Components
TaskList, ChoreRota, HabitStrip, PackList, ReadingList, MealPlan, GiftList,
AisleList, ExpiryList, DueList, DeadlineList, WaitQueue, SplitBill, TripBudget,
StampCard, TallyList, VoteTally, RsvpList, Shortlist, Roster.

## Wiring for the integrator
- Exports appended at the END of `packages/react/src/index.ts` under
  `// Gallery migration: Tracker lists`.
- Docs entries: `app/docs/package/gallery-docs-tracker-lists.ts`
  (`GALLERY_DOCS_TRACKER_LISTS`) - spread into the docs data like the other
  `GALLERY_DOCS_*` collections.
- Demos: `app/docs/package/gallery-demos-tracker-lists.tsx`
  (`GALLERY_DEMOS_TRACKER_LISTS`) - keyed by slug, one per component.
- Tests: `packages/react/tests/tracker-lists.test.tsx` (20 tests).

## Migration changes vs the gallery prims
- `clsx` replaced with the package `cn`, `@hugeicons/*` replaced with
  `src/lib/icons.tsx` (added FlagIcon, CalendarIcon, PlusIcon, MinusIcon,
  ArrowUpIcon, ArrowDownIcon; CheckIcon already existed).
- TaskList priority/overdue chips: rose/amber palette classes replaced with
  the tone tokens `destructive` and `warning` (same convention the Calendar
  grids batch used for event colors). No other palette colors existed.
- Everything else (markup, classes, motion, aria roles/labels) is verbatim.

## Export block (for the integrator, END of src/index.ts)

```ts
// Gallery migration: Tracker lists
export { TaskList, type TaskListProps, type TaskItem } from "./components/task-list";
export { ChoreRota, type ChoreRotaProps, type RotaSlot } from "./components/chore-rota";
export { HabitStrip, type HabitStripProps, type Habit } from "./components/habit-strip";
export { PackList, type PackListProps, type PackDay, type PackItem } from "./components/pack-list";
export { ReadingList, type ReadingListProps, type ReadingItem } from "./components/reading-list";
export { MealPlan, type MealPlanProps, type MealDay } from "./components/meal-plan";
export { GiftList, type GiftListProps, type GiftItem } from "./components/gift-list";
export { AisleList, type AisleListProps, type Aisle, type AisleItem } from "./components/aisle-list";
export { ExpiryList, type ExpiryListProps, type ExpiryItem } from "./components/expiry-list";
export { DueList, type DueListProps, type DueItem } from "./components/due-list";
export { DeadlineList, type DeadlineListProps, type DeadlineItem } from "./components/deadline-list";
export { WaitQueue, type WaitQueueProps, type QueueEntry } from "./components/wait-queue";
export { SplitBill, type SplitBillProps, type BillShare } from "./components/split-bill";
export { TripBudget, type TripBudgetProps, type BudgetLine } from "./components/trip-budget";
export { StampCard, type StampCardProps } from "./components/stamp-card";
export { TallyList, type TallyListProps, type TallyEntry } from "./components/tally-list";
export { VoteTally, type VoteTallyProps, type VoteOption } from "./components/vote-tally";
export { RsvpList, type RsvpListProps, type Guest, type RsvpState } from "./components/rsvp-list";
export { Shortlist, type ShortlistProps } from "./components/shortlist";
export { Roster, type RosterProps, type RosterPerson, type Shift } from "./components/roster";
```
