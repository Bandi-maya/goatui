import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";
import { EASE_OUT, TAP } from "../lib/date-shared";

export interface TimeRange {
  from: string; // "HH:MM" 24h
  to: string;
}

export interface TimeRangePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  times?: string[];
  value?: TimeRange | null;
  defaultValue?: TimeRange | null;
  title?: string;
  onChange?: (value: TimeRange | null) => void;
}

const DEFAULT_TIMES = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
const PRESETS = [
  { label: "Morning", from: "09:00", to: "12:00" },
  { label: "Afternoon", from: "12:00", to: "17:00" },
  { label: "Evening", from: "17:00", to: "18:00" },
];

function toMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}
function durationLabel(from: string, to: string) {
  const mins = toMinutes(to) - toMinutes(from);
  if (mins <= 0) return null;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? (m > 0 ? `${h}h ${m}m` : `${h}h`) : `${m}m`;
}

/** Migration of gallery TimeRangePicker (app/components/ui/time-range-picker). */
export const TimeRangePicker = React.forwardRef<HTMLDivElement, TimeRangePickerProps>(function TimeRangePicker(
  { className, times = DEFAULT_TIMES, value, defaultValue = null, title = "Working hours", onChange, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const [range, setRange] = useControllable<TimeRange | null>(value, defaultValue, onChange);
  const [picking, setPicking] = React.useState<"from" | "to">("from");

  const duration = range?.from && range?.to ? durationLabel(range.from, range.to) : null;

  const column = (kind: "from" | "to") => (
    <div className="min-w-0 flex-1">
      <p className={cn("mb-1 text-center text-[10px] font-bold uppercase tracking-wide", picking === kind ? "text-primary" : "text-muted-foreground/70")}>
        {kind === "from" ? "From" : "To"}
      </p>
      <div className="grid grid-cols-2 gap-1">
        {times.map((t) => {
          const isSel = kind === "from" ? range?.from === t : range?.to === t;
          const inBand = !!range?.from && !!range?.to && toMinutes(t) > toMinutes(range.from) && toMinutes(t) < toMinutes(range.to);
          return (
            <motion.button
              key={`${kind}-${t}`}
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              aria-pressed={isSel}
              onClick={() => {
                if (kind === "from") {
                  setRange({ from: t, to: range && toMinutes(range.to) > toMinutes(t) ? range.to : "" });
                  setPicking("to");
                } else if (range?.from && toMinutes(t) > toMinutes(range.from)) {
                  setRange({ from: range.from, to: t });
                  setPicking("from");
                } else {
                  setRange({ from: t, to: "" });
                  setPicking("to");
                }
              }}
              className={cn(
                "rounded-md border px-1 py-1 text-[11px] font-semibold tabular-nums transition-colors duration-150",
                FOCUS_RING,
                isSel ? "border-primary bg-primary text-primary-foreground" : inBand ? "border-primary/30 bg-primary/5 text-foreground" : "border-border bg-card text-foreground hover:bg-muted"
              )}
            >
              {t}
            </motion.button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-md border border-border bg-card p-3 sm:p-4", "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]", className)} {...props}>
      <div className="mb-3 flex items-end justify-between gap-3 border-b-2 border-foreground pb-2">
        <h3 className="font-serif text-lg leading-none tracking-tight text-foreground sm:text-2xl">{title}</h3>
        {duration && <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{duration}</span>}
      </div>
      <div className="mb-3 flex flex-wrap gap-1">
        {PRESETS.map((p) => {
          const active = range?.from === p.from && range?.to === p.to;
          return (
            <button
              key={p.label}
              type="button"
              aria-pressed={active}
              onClick={() => { setRange({ from: p.from, to: p.to }); setPicking("from"); }}
              className={cn(
                "rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors duration-150",
                FOCUS_RING,
                active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted"
              )}
            >
              {p.label}
            </button>
          );
        })}
      </div>
      <div className="flex gap-3">
        {column("from")}
        {column("to")}
      </div>
    </div>
  );
});
