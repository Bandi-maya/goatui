"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface TimeSlot { id: string; /** Display time, such as "9:30 AM". */ label: string; /** Hour 0 to 23, used to group by part of day. */ hour: number; taken?: boolean }

export interface DaypartSlotsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  slots: TimeSlot[];
  /** Controlled selected slot id. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string) => void;
}

const PARTS = [{ name: "Morning", test: (h: number) => h < 12 }, { name: "Afternoon", test: (h: number) => h >= 12 && h < 17 }, { name: "Evening", test: (h: number) => h >= 17 }];

/** One day's time slots grouped into Morning, Afternoon and Evening. Taken slots are struck through and skipped by arrow keys. */
const DaypartSlots = React.forwardRef<HTMLDivElement, DaypartSlotsProps>(({ slots, value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | null>(value, defaultValue, (v) => v && onValueChange?.(v));
  const free = slots.filter((s) => !s.taken);
  const onKey = (e: React.KeyboardEvent, id: string) => {
    const i = free.findIndex((s) => s.id === id); const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return; e.preventDefault(); const n = free[(i + d + free.length) % free.length]; setSel(n.id); (e.currentTarget.closest("[role=radiogroup]")?.querySelector('[data-id="' + n.id + '"]') as HTMLElement | null)?.focus();
  };
  const first = free.find((s) => s.id === sel)?.id ?? free[0]?.id;
  return (
    <div ref={ref} role="radiogroup" aria-label="Available times" className={cn("flex w-[30rem] max-w-full flex-col gap-4", className)} {...props}>
      {PARTS.map((p) => { const list = slots.filter((s) => p.test(s.hour)); if (!list.length) return null; return (
        <section key={p.name} aria-label={p.name}><h3 className="m-0 mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">{p.name}</h3>
          <div className="flex flex-wrap gap-2">{list.map((s) => (
            <button key={s.id} data-id={s.id} type="button" role="radio" aria-checked={sel === s.id} aria-disabled={s.taken || undefined} disabled={s.taken} tabIndex={s.id === first ? 0 : -1} onKeyDown={(e) => onKey(e, s.id)} onClick={() => setSel(s.id)} className={cn("inline-flex h-11 min-w-[5.5rem] items-center justify-center rounded-full border px-4 text-sm font-medium tabular-nums transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", s.taken ? "border-transparent text-muted-foreground/50 line-through" : sel === s.id ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>{s.label}</button>
          ))}</div></section>
      ); })}
    </div>
  );
});
DaypartSlots.displayName = "DaypartSlots";

export { DaypartSlots };
