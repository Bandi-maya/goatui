"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface TimeSlot {
  id: string;
  label: string;
  disabled?: boolean;
}
export interface TimeSlotGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  slots: TimeSlot[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string) => void;
  columns?: number;
  label?: string;
}

/** Grid of bookable time slots as a radio group. Arrow keys move and select, and taken slots are disabled and struck through. */
const TimeSlotGrid = React.forwardRef<HTMLDivElement, TimeSlotGridProps>(
  ({ slots, value, defaultValue = null, onValueChange, columns = 3, label = "Time slots", className, ...props }, ref) => {
    const [inner, setInner] = React.useState<string | null>(defaultValue);
    const cur = value !== undefined ? value : inner;
    const root = React.useRef<HTMLDivElement | null>(null);
    const pick = (id: string) => { setInner(id); onValueChange?.(id); };
    const enabled = slots.filter((s) => !s.disabled);
    const tab = enabled.find((s) => s.id === cur)?.id ?? enabled[0]?.id;
    const key = (e: React.KeyboardEvent, id: string) => {
      const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const i = enabled.findIndex((s) => s.id === id);
      const next = enabled[(i + d + enabled.length) % enabled.length];
      pick(next.id);
      requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(`[data-id="${next.id}"]`)?.focus());
    };
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} role="radiogroup" aria-label={label} className={cn("grid gap-2", className)} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }} {...props}>
        {slots.map((s) => (
          <button key={s.id} type="button" role="radio" data-id={s.id} aria-checked={cur === s.id} disabled={s.disabled} tabIndex={s.id === tab ? 0 : -1} onClick={() => pick(s.id)} onKeyDown={(e) => key(e, s.id)}
            className={cn("h-9 rounded-md border text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", cur === s.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted", s.disabled && "cursor-not-allowed text-muted-foreground line-through opacity-50 hover:bg-card")}>
            {s.label}
          </button>
        ))}
      </div>
    );
  }
);
TimeSlotGrid.displayName = "TimeSlotGrid";
export { TimeSlotGrid };
