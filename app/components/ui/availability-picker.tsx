"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon, Clock01Icon, Tick01Icon } from "@hugeicons/core-free-icons";

export interface AvailabilityDay {
  date: Date;
  slots: string[]; // e.g. ["09:00", "09:30"]
}

export interface AvailabilityPickerProps extends React.HTMLAttributes<HTMLDivElement> {
  days?: AvailabilityDay[];
  title?: string;
  timezoneLabel?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const MOBILE_DAYS = 5; // day window below sm; the full strip shows from sm up

function defaultDays(): AvailabilityDay[] {
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  const slotSets = [
    ["09:00", "09:30", "10:00", "11:30", "14:00", "15:30"],
    ["10:00", "11:00", "13:30", "16:00"],
    ["09:30", "12:00", "14:30", "15:00", "17:00"],
    ["09:00", "10:30", "13:00"],
    ["11:00", "11:30", "14:00", "16:30"],
    ["09:00", "09:30", "10:30", "15:00"],
    ["10:00", "13:00", "14:30", "16:00"],
  ];
  return slotSets.map((slots, i) => {
    const d = new Date(base);
    d.setDate(d.getDate() + i + 1);
    return { date: d, slots };
  });
}

const AvailabilityPicker = React.forwardRef<HTMLDivElement, AvailabilityPickerProps>(
  (
    {
      className,
      days = defaultDays(),
      title = "Book a slot",
      timezoneLabel = "IST (UTC+5:30)",
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [dayIdx, setDayIdx] = React.useState(0);
    const [slot, setSlot] = React.useState<string | null>(null);
    const [dayWindow, setDayWindow] = React.useState(0);

    const total = days.length;
    const maxWindow = Math.max(0, total - MOBILE_DAYS);
    const clampWindow = (w: number) => Math.max(0, Math.min(maxWindow, w));

    const active = days[dayIdx];
    const pickDay = (i: number) => {
      setDayIdx(i);
      setSlot(null);
    };

    const summary = (() => {
      if (!active || !slot) return null;
      const date = active.date.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });
      return `${date} at ${slot}`;
    })();

    const renderStrip = (windowStart: number, count: number, key: string) => (
      <div key={key} className="flex gap-1">
        {days.slice(windowStart, windowStart + count).map((d, pos) => {
          const i = windowStart + pos;
          const isActive = i === dayIdx;
          return (
            <motion.button
              key={i}
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => pickDay(i)}
              aria-pressed={isActive}
              className={clsx(
                "flex min-w-0 flex-1 flex-col items-center rounded-none border-t-2 px-1 py-2 outline-none transition-colors duration-150",
                "focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-foreground hover:border-foreground hover:bg-muted"
              )}
            >
              <span
                className={clsx(
                  "text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em]",
                  isActive ? "text-background/70" : "text-muted-foreground"
                )}
              >
                {d.date.toLocaleDateString(undefined, { weekday: "short" })}
              </span>
              <span className="font-serif text-lg sm:text-xl leading-tight">{d.date.getDate()}</span>
              <span
                className={clsx(
                  "whitespace-nowrap font-serif text-[9px] sm:text-[10px] italic",
                  isActive ? "text-background/70" : "text-muted-foreground"
                )}
              >
                {d.slots.length} slots
              </span>
            </motion.button>
          );
        })}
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
        <div className="mb-3 flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="whitespace-nowrap font-serif text-lg sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 flex items-center gap-1 whitespace-nowrap text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              <HugeiconsIcon icon={Clock01Icon} size={11} strokeWidth={2} />
              {timezoneLabel}
            </p>
          </div>
          {total > MOBILE_DAYS && (
            <div className="flex shrink-0 overflow-hidden rounded-md border border-border sm:hidden">
              <motion.button
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => setDayWindow((w) => clampWindow(w - 1))}
                disabled={dayWindow === 0}
                aria-label="Earlier days"
                className="flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={13} strokeWidth={2} />
              </motion.button>
              <motion.button
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => setDayWindow((w) => clampWindow(w + 1))}
                disabled={dayWindow === maxWindow}
                aria-label="Later days"
                className="flex h-7 w-7 items-center justify-center border-l border-border text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
              >
                <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={2} />
              </motion.button>
            </div>
          )}
        </div>

        {/* 5-day window below sm, full strip from sm up */}
        {total > MOBILE_DAYS && <div className="sm:hidden">{renderStrip(dayWindow, MOBILE_DAYS, "mobile")}</div>}
        <div className={clsx(total > MOBILE_DAYS && "hidden sm:block")}>{renderStrip(0, total, "desktop")}</div>

        {/* Slots */}
        <div className="mt-3 grid grid-cols-2 min-[420px]:grid-cols-3 gap-1.5">
          {active?.slots.map((t, i) => {
            const isSel = slot === t;
            return (
              <motion.button
                key={`${dayIdx}-${t}`}
                type="button"
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.15, ease: EASE_OUT, delay: reduceMotion ? 0 : i * 0.03 }}
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => setSlot(isSel ? null : t)}
                aria-pressed={isSel}
                className={clsx(
                  "flex items-center justify-center gap-1 rounded-md border px-2 py-1.5 font-serif text-sm tabular-nums outline-none transition-colors duration-150",
                  "focus-visible:ring-2 focus-visible:ring-ring",
                  isSel
                    ? "border-foreground bg-foreground text-background"
                    : "border-border text-foreground hover:border-foreground hover:bg-muted"
                )}
              >
                {isSel && <HugeiconsIcon icon={Tick01Icon} size={12} strokeWidth={2.5} />}
                {t}
              </motion.button>
            );
          })}
        </div>

        {/* Summary */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t-2 border-foreground pt-3">
          <p className={clsx("font-serif text-sm italic", summary ? "text-foreground" : "text-muted-foreground")}>
            {summary ?? "Pick a day and a time"}
          </p>
          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : TAP}
            disabled={!summary}
            className="rounded-md bg-foreground px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-background outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-30"
          >
            Confirm
          </motion.button>
        </div>
      </div>
    );
  }
);
AvailabilityPicker.displayName = "AvailabilityPicker";

export default AvailabilityPicker;
