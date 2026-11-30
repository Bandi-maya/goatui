"use client";
import * as React from "react";
import { cn } from "../lib/utils";

export interface ViewOption {
  id: string;
  label: string;
}
export interface CalendarViewSwitchProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: ViewOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  label?: string;
}

const DEFAULT: ViewOption[] = [{ id: "day", label: "Day" }, { id: "week", label: "Week" }, { id: "month", label: "Month" }, { id: "agenda", label: "Agenda" }];

/** Segmented switch for calendar views, as a radio group with arrow-key selection. Defaults to Day, Week, Month, Agenda. */
const CalendarViewSwitch = React.forwardRef<HTMLDivElement, CalendarViewSwitchProps>(
  ({ options = DEFAULT, value, defaultValue, onValueChange, label = "Calendar view", className, ...props }, ref) => {
    const [inner, setInner] = React.useState(defaultValue ?? options[0]?.id);
    const cur = value ?? inner;
    const root = React.useRef<HTMLDivElement | null>(null);
    const pick = (id: string) => { setInner(id); onValueChange?.(id); };
    const key = (e: React.KeyboardEvent, i: number) => {
      const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      const n = options[(i + d + options.length) % options.length];
      pick(n.id);
      requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(`[data-id="${n.id}"]`)?.focus());
    };
    return (
      <div ref={(n) => { root.current = n; if (typeof ref === "function") ref(n); else if (ref) ref.current = n; }} role="radiogroup" aria-label={label} className={cn("inline-flex rounded-lg border border-border bg-muted p-0.5", className)} {...props}>
        {options.map((o, i) => (
          <button key={o.id} type="button" role="radio" data-id={o.id} aria-checked={cur === o.id} tabIndex={cur === o.id ? 0 : -1} onClick={() => pick(o.id)} onKeyDown={(e) => key(e, i)}
            className={cn("rounded-md px-3 py-1 text-sm transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", cur === o.id ? "bg-card font-medium text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
            {o.label}
          </button>
        ))}
      </div>
    );
  }
);
CalendarViewSwitch.displayName = "CalendarViewSwitch";
export { CalendarViewSwitch };
