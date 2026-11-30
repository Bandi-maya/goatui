import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { useControllable } from "../lib/select-shared";
import { ArrowLeftIcon, ArrowRightIcon, EASE_OUT, TAP, iso, startOfDay } from "../lib/date-shared";

export interface WeekStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  value?: Date | null;
  defaultValue?: Date | null;
  /** ISO dates (yyyy-mm-dd) that show an event dot. */
  marks?: string[];
  title?: string;
  onChange?: (date: Date) => void;
}

const MOBILE_DAYS = 5;

/** Migration of gallery WeekStrip (app/components/ui/week-strip). */
export const WeekStrip = React.forwardRef<HTMLDivElement, WeekStripProps>(function WeekStrip(
  { className, value, defaultValue = null, marks = [], title = "This week", onChange, ...props }, ref
) {
  const reduceMotion = useReducedMotion();
  const today = React.useMemo(() => startOfDay(new Date()), []);
  const [selected, setSelected] = useControllable<Date | null>(value, defaultValue ?? today, onChange ? (d) => { if (d) onChange(d); } : undefined);
  const [weekOffset, setWeekOffset] = React.useState(0);
  const [win, setWin] = React.useState(() => Math.min((today.getDay() + 6) % 7, 7 - MOBILE_DAYS));

  const weekStart = React.useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + weekOffset * 7);
    return d;
  }, [today, weekOffset]);
  const days = React.useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(weekStart); d.setDate(d.getDate() + i); return d; }), [weekStart]);
  const markSet = React.useMemo(() => new Set(marks), [marks]);
  const sel = selected ?? today;

  const go = (dir: 1 | -1) => {
    const next = win + dir * MOBILE_DAYS;
    if (next < 0) { setWeekOffset((o) => o - 1); setWin(7 - MOBILE_DAYS); }
    else if (next > 7 - MOBILE_DAYS) { setWeekOffset((o) => o + 1); setWin(0); }
    else setWin(next);
  };

  const renderDays = (list: Date[], key: string) => (
    <div key={key} className="flex gap-1">
      {list.map((d) => {
        const isSel = iso(d) === iso(sel);
        const isToday = iso(d) === iso(today);
        return (
          <motion.button
            key={iso(d)}
            type="button"
            whileTap={reduceMotion ? undefined : TAP}
            onClick={() => setSelected(d)}
            aria-pressed={isSel}
            className={cn(
              "flex min-w-0 flex-1 flex-col items-center rounded-none border-t-2 px-1 py-2 transition-colors duration-150",
              FOCUS_RING,
              isSel ? "border-foreground bg-foreground text-background" : isToday ? "border-primary text-foreground hover:bg-muted" : "border-border text-foreground hover:border-foreground hover:bg-muted"
            )}
          >
            <span className={cn("text-[10px] font-semibold uppercase tracking-[0.14em]", isSel ? "text-background/70" : "text-muted-foreground")}>
              {d.toLocaleDateString(undefined, { weekday: "short" })}
            </span>
            <span className={cn("font-serif text-lg leading-tight sm:text-xl", isToday && !isSel && "text-primary")}>{d.getDate()}</span>
            <span className={cn("mt-0.5 h-1 w-1 rounded-full", markSet.has(iso(d)) ? (isSel ? "bg-background" : "bg-primary") : "bg-transparent")} />
          </motion.button>
        );
      })}
    </div>
  );

  return (
    <div ref={ref} className={cn("w-full max-w-full rounded-md border border-border bg-card p-3 sm:p-4", "shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]", className)} {...props}>
      <div className="mb-3 flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
        <div className="min-w-0">
          <h3 className="font-serif text-xl leading-none tracking-tight text-foreground sm:text-2xl">{title}</h3>
          <p className="mt-1 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.05em] text-muted-foreground">
            {weekStart.toLocaleDateString(undefined, { month: "long", year: "numeric" })}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {(weekOffset !== 0 || iso(sel) !== iso(today)) && (
            <button
              type="button"
              onClick={() => { setWeekOffset(0); setWin(Math.min((today.getDay() + 6) % 7, 7 - MOBILE_DAYS)); setSelected(today); }}
              className={cn("text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground", FOCUS_RING)}
            >
              Today
            </button>
          )}
          <div className="flex overflow-hidden rounded-md border border-border">
            <button type="button" onClick={() => go(-1)} aria-label="Previous days" className={cn("flex h-7 w-7 items-center justify-center text-foreground transition-colors hover:bg-muted", FOCUS_RING)}><ArrowLeftIcon /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next days" className={cn("flex h-7 w-7 items-center justify-center border-l border-border text-foreground transition-colors hover:bg-muted", FOCUS_RING)}><ArrowRightIcon /></button>
          </div>
        </div>
      </div>
      <div className="sm:hidden">{renderDays(days.slice(win, win + MOBILE_DAYS), "m")}</div>
      <div className="hidden sm:block">{renderDays(days, "d")}</div>
      <motion.div
        key={iso(sel)}
        initial={reduceMotion ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15, ease: EASE_OUT }}
        className="mt-3 border-t border-border pt-2.5 text-center font-serif text-sm italic text-foreground sm:text-base"
      >
        <span className="block sm:inline">{sel.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}</span>
        <span className="block font-sans text-[10px] not-italic font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:inline">
          <span className="hidden sm:inline"> · </span>
          {markSet.has(iso(sel)) ? "1 event" : "Free"}
        </span>
      </motion.div>
    </div>
  );
});
