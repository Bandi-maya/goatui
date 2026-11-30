"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { WEEKDAYS, addDays, dateKey, pad2, startOfDay } from "../lib/dates";

/** Stable key for one slot, e.g. "2026-12-07T09". Use it in `value` and `unavailable`. */
export function slotKey(day: Date, hour: number): string {
  return `${dateKey(day)}T${pad2(hour)}`;
}

export interface SlotGridPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Day columns. Defaults to seven days starting at `startDate`. */
  days?: readonly Date[];
  /** First day when `days` is not given. Defaults to today. */
  startDate?: Date;
  /** Hour rows, 0 to 23. */
  hours?: readonly number[];
  /** Slot keys that cannot be picked. */
  unavailable?: readonly string[];
  /** Selected slot keys. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (keys: string[]) => void;
  /** Text for the earliest chosen slot in the summary line. */
  formatSlot?: (day: Date, hour: number) => string;
}

const DEFAULT_HOURS = [9, 10, 11, 12, 13, 14, 15, 16] as const;
const ring = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A week of day columns by hour rows. Tap a slot, or press and drag to paint a range on or off. */
const SlotGridPicker = React.forwardRef<HTMLDivElement, SlotGridPickerProps>(
  ({ days, startDate, hours = DEFAULT_HOURS, unavailable = [], value, defaultValue = [], onValueChange, formatSlot, className, ...props }, ref) => {
    const cols = React.useMemo(() => days ?? Array.from({ length: 7 }, (_, i) => addDays(startDate ?? new Date(), i)), [days, startDate]);
    const [inner, setInner] = React.useState<string[]>([...defaultValue]);
    const sel = React.useMemo(() => new Set(value ?? inner), [value, inner]);
    const paint = React.useRef<boolean | null>(null);
    const blocked = React.useMemo(() => new Set(unavailable), [unavailable]);

    const commit = (set: Set<string>) => {
      const next = [...set].sort();
      if (value === undefined) setInner(next);
      onValueChange?.(next);
    };
    const apply = (key: string, on: boolean) => {
      const next = new Set(sel);
      if (on) next.add(key); else next.delete(key);
      commit(next);
    };
    React.useEffect(() => {
      const stop = () => { paint.current = null; };
      window.addEventListener("pointerup", stop);
      return () => window.removeEventListener("pointerup", stop);
    }, []);

    const earliest = [...sel].sort()[0];
    const fmt = formatSlot ?? ((d: Date, h: number) => `${d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short" })} at ${h}:00`);
    let summary = "Tap or drag across slots to select";
    if (earliest) {
      const hit = cols.flatMap((d) => hours.map((h) => ({ d, h }))).find(({ d, h }) => slotKey(d, h) === earliest);
      if (hit) summary = `Earliest: ${fmt(hit.d, hit.h)}`;
    }

    return (
      <div ref={ref} className={cn("w-fit min-w-0 max-w-full rounded-2xl border border-border bg-card p-3 text-card-foreground", className)} {...props}>
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-semibold text-foreground">Book a slot</span>
          <span className="text-muted-foreground" aria-live="polite">{sel.size} selected</span>
        </div>
        <div className="overflow-x-auto">
          <div className="grid gap-1" style={{ gridTemplateColumns: `44px repeat(${cols.length}, minmax(56px, 1fr))` }} role="group" aria-label="Available slots">
            <span />
            {cols.map((d) => (
              <span key={dateKey(d)} className="grid place-items-center py-1 text-xs text-muted-foreground"><b className="font-medium text-foreground">{WEEKDAYS[startOfDay(d).getDay()]}</b>{d.getDate()}</span>
            ))}
            {hours.map((h) => (
              <React.Fragment key={h}>
                <span className="grid place-items-center text-xs tabular-nums text-muted-foreground">{h}:00</span>
                {cols.map((d) => {
                  const key = slotKey(d, h);
                  const off = blocked.has(key);
                  const on = sel.has(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={off}
                      aria-pressed={on}
                      aria-label={`${WEEKDAYS[d.getDay()]} ${d.getDate()}, ${h}:00${off ? ", booked" : ""}`}
                      onPointerDown={(e) => {
                        if (off) return;
                        (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
                        paint.current = !on;
                        apply(key, !on);
                      }}
                      onPointerEnter={(e) => {
                        if (off || paint.current === null || (e.buttons & 1) === 0) return;
                        apply(key, paint.current);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === " " || e.key === "Enter") { e.preventDefault(); apply(key, !on); }
                      }}
                      className={cn("h-11 touch-pan-x select-none rounded-lg text-xs tabular-nums transition-colors duration-100", ring, off ? "bg-muted text-muted-foreground/40 line-through" : on ? "bg-primary text-primary-foreground" : "border border-border bg-background text-foreground [@media(hover:hover)]:hover:bg-muted")}
                    >
                      {h}:00
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
        <p className="mt-2 text-center text-sm text-muted-foreground" aria-live="polite">{summary}</p>
      </div>
    );
  }
);
SlotGridPicker.displayName = "SlotGridPicker";

export { SlotGridPicker };
