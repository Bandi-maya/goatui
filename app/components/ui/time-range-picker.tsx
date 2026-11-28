"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Clock01Icon, ArrowDown01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface TimeRange {
  from: string; // "HH:MM" 24h
  to: string;
}

export interface TimeRangePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  times?: string[];
  defaultValue?: TimeRange | null;
  title?: string;
  onChange?: (value: TimeRange | null) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const DEFAULT_TIMES = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

const PRESETS: { label: string; from: string; to: string }[] = [
  { label: "Morning", from: "09:00", to: "12:00" },
  { label: "Afternoon", from: "12:00", to: "17:00" },
  { label: "Evening", from: "17:00", to: "18:00" },
];

function toMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
function durationLabel(from: string, to: string) {
  const mins = toMinutes(to) - toMinutes(from);
  if (mins <= 0) return null;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? (m > 0 ? `${h}h ${m}m` : `${h}h`) : `${m}m`;
}

const TimeRangePicker = React.forwardRef<HTMLDivElement, TimeRangePickerProps>(
  (
    {
      className,
      times = DEFAULT_TIMES,
      defaultValue = null,
      title = "Working hours",
      onChange,
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [range, setRange] = React.useState<TimeRange | null>(defaultValue);
    const [picking, setPicking] = React.useState<"from" | "to">("from");

    const commit = (next: TimeRange | null) => {
      setRange(next);
      onChange?.(next);
    };

    const duration = range?.from && range?.to ? durationLabel(range.from, range.to) : null;
    const presetActive = (p: (typeof PRESETS)[number]) =>
      range?.from === p.from && range?.to === p.to;

    const renderColumn = (kind: "from" | "to") => (
      <div className="min-w-0 flex-1">
        <p
          className={clsx(
            "mb-1 text-center text-[9px] sm:text-[10px] font-bold uppercase tracking-wide",
            picking === kind ? "text-primary" : "text-muted-foreground/70"
          )}
        >
          {kind === "from" ? "From" : "To"}
        </p>
        <div className="grid grid-cols-2 gap-1">
          {times.map((t) => {
            const isSel = kind === "from" ? range?.from === t : range?.to === t;
            const inBand =
              range?.from &&
              range?.to &&
              toMinutes(t) > toMinutes(range.from) &&
              toMinutes(t) < toMinutes(range.to);
            return (
              <motion.button
                key={`${kind}-${t}`}
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => {
                  setPicking(kind);
                  if (kind === "from") {
                    commit({ from: t, to: range && toMinutes(range.to) > toMinutes(t) ? range.to : "" });
                    setPicking("to");
                  } else {
                    if (range?.from && toMinutes(t) > toMinutes(range.from)) {
                      commit({ from: range.from, to: t });
                      setPicking("from");
                    } else {
                      commit({ from: t, to: "" });
                      setPicking("to");
                    }
                  }
                }}
                aria-pressed={!!isSel}
                className={clsx(
                  "rounded-md border px-1 py-1 text-[10px] sm:text-[11px] font-semibold tabular-nums outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  isSel
                    ? "border-primary bg-primary text-primary-foreground"
                    : inBand
                      ? "border-primary/30 bg-primary/5 text-foreground"
                      : "border-border bg-card text-foreground hover:bg-muted"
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
      <div
        ref={ref}
        className={clsx(
          "w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4",
          "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="mb-2.5 sm:mb-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5">
          <h3 className="flex items-center gap-1.5 text-sm sm:text-base font-bold tracking-tight text-foreground">
            <HugeiconsIcon icon={Clock01Icon} size={14} strokeWidth={2} className="text-muted-foreground" />
            {title}
          </h3>
          <div className="flex flex-wrap items-center gap-1">
            {PRESETS.map((p) => (
              <motion.button
                key={p.label}
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => commit({ from: p.from, to: p.to })}
                aria-pressed={presetActive(p)}
                className={clsx(
                  "rounded-full border px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  presetActive(p)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {p.label}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          {renderColumn("from")}
          <span className="mt-5 hidden shrink-0 text-muted-foreground/50 sm:block" aria-hidden>
            <HugeiconsIcon icon={ArrowRight01Icon} size={12} strokeWidth={2} />
          </span>
          <span className="flex justify-center text-muted-foreground/50 sm:hidden" aria-hidden>
            <HugeiconsIcon icon={ArrowDown01Icon} size={12} strokeWidth={2} />
          </span>
          {renderColumn("to")}
        </div>

        <div
          className={clsx(
            "mt-3 rounded-md border px-2.5 py-2 text-center text-[11px] sm:text-xs font-semibold tabular-nums transition-colors duration-150",
            duration ? "border-primary/40 bg-primary/5 text-foreground" : "border-dashed border-border text-muted-foreground"
          )}
        >
          {duration ? `${range!.from} - ${range!.to} · ${duration}` : range?.from ? `${range.from} - pick an end time` : "Pick a start time"}
        </div>
      </div>
    );
  }
);
TimeRangePicker.displayName = "TimeRangePicker";

export default TimeRangePicker;
