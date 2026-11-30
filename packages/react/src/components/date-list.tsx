import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { EASE_OUT, TAP } from "../lib/date-shared";

export type DateKind = "holiday" | "birthday";
export interface DateItem {
  id: string;
  title: string;
  kind: DateKind;
  /** Days from today. */
  inDays: number;
}

export interface DateListProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: DateItem[];
  title?: string;
  onToggleReminder?: (id: string, on: boolean) => void;
}

const DEFAULT_ITEMS: DateItem[] = [
  { id: "a", title: "Maya bday", kind: "birthday", inDays: 2 },
  { id: "b", title: "Solstice", kind: "holiday", inDays: 23 },
  { id: "c", title: "Christmas", kind: "holiday", inDays: 27 },
  { id: "d", title: "Arun bday", kind: "birthday", inDays: 12 },
  { id: "e", title: "New Year", kind: "holiday", inDays: 34 },
];
const FILTERS: { id: "all" | DateKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "holiday", label: "Holiday" },
  { id: "birthday", label: "Birthday" },
];

function BellIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn("size-3.5", className)} aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>;
}

/** Migration of gallery DateList (app/components/ui/date-list). Upcoming dates with kind filter and reminder toggles. */
export const DateList = React.forwardRef<HTMLDivElement, DateListProps>(function DateList(
  { className, items = DEFAULT_ITEMS, title = "Coming up", onToggleReminder, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const [filter, setFilter] = React.useState<"all" | DateKind>("all");
  const [on, setOn] = React.useState<Set<string>>(() => new Set(items[0] ? [items[0].id] : []));
  const today = React.useMemo(() => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; }, []);

  const rows = items
    .filter((i) => filter === "all" || i.kind === filter)
    .sort((a, b) => a.inDays - b.inDays)
    .map((i) => {
      const d = new Date(today);
      d.setDate(d.getDate() + i.inDays);
      return { ...i, month: d.toLocaleDateString("en-US", { month: "short" }), day: d.getDate() };
    });

  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3 sm:p-4", "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]", className)} {...props}>
      <h3 className="text-sm font-bold tracking-tight text-foreground sm:text-base">{title}</h3>
      <div role="tablist" aria-label="Filter" className="mt-2 flex gap-1">
        {FILTERS.map((f) => {
          const selF = filter === f.id;
          return (
            <motion.button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={selF}
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => setFilter(f.id)}
              className={cn(
                "whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-semibold transition-colors duration-150",
                FOCUS_RING,
                selF ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted"
              )}
            >
              {f.label}
            </motion.button>
          );
        })}
      </div>
      <ul className="mt-3 divide-y divide-border">
        {rows.map((r) => {
          const isOn = on.has(r.id);
          return (
            <motion.li
              key={r.id}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15, ease: EASE_OUT }}
              className="flex items-center gap-3 py-2"
            >
              <div className="flex w-10 shrink-0 flex-col items-center rounded-md border border-border bg-muted/40 py-1">
                <span className="text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">{r.month}</span>
                <span className="font-serif text-base leading-tight tabular-nums text-foreground">{r.day}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{r.title}</p>
                <p className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  {r.kind} · {r.inDays === 0 ? "today" : r.inDays === 1 ? "tomorrow" : `in ${r.inDays}d`}
                </p>
              </div>
              <button
                type="button"
                aria-pressed={isOn}
                aria-label={`Reminder for ${r.title}`}
                onClick={() => {
                  setOn((prev) => { const n = new Set(prev); if (n.has(r.id)) n.delete(r.id); else n.add(r.id); return n; });
                  onToggleReminder?.(r.id, !isOn);
                }}
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border transition-colors",
                  FOCUS_RING,
                  isOn ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted"
                )}
              >
                <BellIcon />
              </button>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
});
