import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { ArrowLeftIcon, ArrowRightIcon, EASE_OUT, TAP, iso } from "../lib/date-shared";

export interface AvailabilityDayWorker {
  date: Date;
  slots: string[]; // e.g. ["09:00", "09:30"]
}

export interface AvailabilityPickerPropsWorker extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  days?: AvailabilityDayWorker[];
  title?: string;
  timezoneLabel?: string;
  onSelect?: (date: Date, slot: string) => void;
}

const MOBILE_DAYS = 5;

function defaultDays(): AvailabilityDayWorker[] {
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

/** Migration of gallery AvailabilityPickerWorker (app/components/ui/availability-picker). Day strip with time slots. */
export const AvailabilityPickerWorker = React.forwardRef<HTMLDivElement, AvailabilityPickerPropsWorker>(function AvailabilityPickerWorker(
  { className, days = defaultDays(), title = "Book a slot", timezoneLabel = "IST", onSelect, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const [win, setWin] = React.useState(0);
  const [dayIdx, setDayIdx] = React.useState(0);
  const [slot, setSlot] = React.useState<string | null>(null);

  const cur = days[Math.min(dayIdx, days.length - 1)];

  return (
    <div ref={ref} className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4", "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]", className)} {...props}>
      <div className="mb-3 flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
        <div className="min-w-0">
          <h3 className="font-serif text-xl leading-none tracking-tight text-foreground sm:text-2xl">{title}</h3>
          <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.05em] text-muted-foreground">{timezoneLabel}</p>
        </div>
        <div className="flex shrink-0 overflow-hidden rounded-md border border-border">
          <button type="button" aria-label="Previous days" disabled={win === 0} onClick={() => setWin((w) => Math.max(0, w - MOBILE_DAYS))} className={cn("flex h-7 w-7 items-center justify-center text-foreground transition-colors hover:bg-muted disabled:opacity-40", FOCUS_RING)}><ArrowLeftIcon /></button>
          <button type="button" aria-label="Next days" disabled={win + MOBILE_DAYS >= days.length} onClick={() => setWin((w) => Math.min(days.length - MOBILE_DAYS, w + MOBILE_DAYS))} className={cn("flex h-7 w-7 items-center justify-center border-l border-border text-foreground transition-colors hover:bg-muted disabled:opacity-40", FOCUS_RING)}><ArrowRightIcon /></button>
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto">
        {days.slice(win, win + Math.max(MOBILE_DAYS, Math.min(days.length, 7))).map((d, i) => {
          const idx = win + i;
          const isSel = idx === dayIdx;
          return (
            <motion.button
              key={iso(d.date)}
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => { setDayIdx(idx); setSlot(null); }}
              aria-pressed={isSel}
              className={cn(
                "flex min-w-0 flex-1 flex-col items-center rounded-none border-t-2 px-1 py-2 transition-colors duration-150",
                FOCUS_RING,
                isSel ? "border-foreground bg-foreground text-background" : "border-border text-foreground hover:bg-muted"
              )}
            >
              <span className={cn("text-[10px] font-semibold uppercase tracking-[0.14em]", isSel ? "text-background/70" : "text-muted-foreground")}>
                {d.date.toLocaleDateString(undefined, { weekday: "short" })}
              </span>
              <span className="font-serif text-lg leading-tight tabular-nums">{d.date.getDate()}</span>
              <span className={cn("text-[9px]", isSel ? "text-background/70" : "text-muted-foreground")}>{d.slots.length} slots</span>
            </motion.button>
          );
        })}
      </div>
      {cur && (
        <motion.div
          key={iso(cur.date)}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, ease: EASE_OUT }}
          className="mt-3 grid grid-cols-3 gap-1 border-t border-border pt-3 sm:grid-cols-4"
        >
          {cur.slots.map((s) => {
            const isSel = slot === s;
            return (
              <motion.button
                key={s}
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                aria-pressed={isSel}
                onClick={() => { setSlot(s); onSelect?.(cur.date, s); }}
                className={cn(
                  "rounded-md border px-1 py-1.5 text-[11px] font-semibold tabular-nums transition-colors duration-150",
                  FOCUS_RING,
                  isSel ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"
                )}
              >
                {s}
              </motion.button>
            );
          })}
        </motion.div>
      )}
    </div>
  );
});
