"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface WeekStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  defaultValue?: Date;
  markedDates?: string[]; // ISO yyyy-mm-dd dates that show a dot
  title?: string;
  onChange?: (date: Date) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };
const MOBILE_DAYS = 5; // days shown below sm; the full week shows from sm up

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function startOfWeek(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

const WeekStrip = React.forwardRef<HTMLDivElement, WeekStripProps>(
  ({ className, defaultValue, markedDates, title = "Schedule", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const today = React.useMemo(() => {
      const t = new Date();
      t.setHours(0, 0, 0, 0);
      return t;
    }, []);
    const [selected, setSelected] = React.useState<Date>(defaultValue ?? today);
    const [weekOffset, setWeekOffset] = React.useState(0);
    const [win, setWin] = React.useState(() => Math.min(((new Date().getDay() + 6) % 7), 7 - MOBILE_DAYS)); // window opens on the current day

    const marks = React.useMemo(() => {
      if (markedDates) return new Set(markedDates);
      const a = new Date(today);
      a.setDate(a.getDate() + 1);
      const b = new Date(today);
      b.setDate(b.getDate() + 3);
      return new Set([iso(a), iso(b)]);
    }, [markedDates, today]);

    const weekStart = React.useMemo(() => {
      const d = startOfWeek(today);
      d.setDate(d.getDate() + weekOffset * 7);
      return d;
    }, [today, weekOffset]);

    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(weekStart);
      d.setDate(d.getDate() + i);
      return d;
    });

    const go = (dir: 1 | -1) => {
      const wide = typeof window !== "undefined" && window.matchMedia("(min-width: 640px)").matches;
      if (wide) {
        setWeekOffset((o) => o + dir);
        return;
      }
      const next = win + dir * MOBILE_DAYS;
      if (next < 0) {
        setWeekOffset((o) => o - 1);
        setWin(7 - MOBILE_DAYS);
      } else if (next > 7 - MOBILE_DAYS) {
        setWeekOffset((o) => o + 1);
        setWin(0);
      } else setWin(next);
    };

    const pick = (d: Date) => {
      setSelected(d);
      onChange?.(d);
    };

    const renderDays = (list: Date[], key: string) => (
      <div key={key} className="flex gap-1">
        {list.map((d) => {
          const isSel = iso(d) === iso(selected);
          const isToday = iso(d) === iso(today);
          return (
            <motion.button
              key={iso(d)}
              type="button"
              whileTap={reduceMotion ? undefined : TAP}
              onClick={() => pick(d)}
              aria-pressed={isSel}
              className={clsx(
                "flex min-w-0 flex-1 flex-col items-center rounded-none border-t-2 px-1 py-2 outline-none transition-colors duration-150",
                "focus-visible:ring-2 focus-visible:ring-ring",
                isSel
                  ? "border-foreground bg-foreground text-background"
                  : isToday
                    ? "border-primary text-foreground hover:bg-muted"
                    : "border-border text-foreground hover:border-foreground hover:bg-muted"
              )}
            >
              <span
                className={clsx(
                  "text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.14em]",
                  isSel ? "text-background/70" : "text-muted-foreground"
                )}
              >
                {d.toLocaleDateString(undefined, { weekday: "short" })}
              </span>
              <span className={clsx("font-serif text-lg sm:text-xl leading-tight", isToday && !isSel && "text-primary")}>{d.getDate()}</span>
              <span
                className={clsx(
                  "mt-0.5 h-1 w-1 rounded-full",
                  marks.has(iso(d)) ? (isSel ? "bg-background" : "bg-primary") : "bg-transparent"
                )}
              />
            </motion.button>
          );
        })}
      </div>
    );

    const label = selected.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });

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
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 whitespace-nowrap text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.05em] text-muted-foreground">
              {weekStart.toLocaleDateString(undefined, { month: "long", year: "numeric" })}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {(weekOffset !== 0 || iso(selected) !== iso(today)) && (
              <button
                type="button"
                onClick={() => {
                  setWeekOffset(0);
                  setWin(Math.min((today.getDay() + 6) % 7, 7 - MOBILE_DAYS));
                  pick(today);
                }}
                className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground underline decoration-border underline-offset-4 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                Today
              </button>
            )}
            <div className="flex overflow-hidden rounded-md border border-border">
            {(["prev", "next"] as const).map((k) => (
              <motion.button
                key={k}
                type="button"
                whileTap={reduceMotion ? undefined : TAP}
                onClick={() => go(k === "prev" ? -1 : 1)}
                aria-label={k === "prev" ? "Previous days" : "Next days"}
                className={clsx("flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring", k === "next" && "border-l border-border")}
              >
                <HugeiconsIcon icon={k === "prev" ? ArrowLeft01Icon : ArrowRight01Icon} size={13} strokeWidth={2} />
              </motion.button>
            ))}
            </div>
          </div>
        </div>

        <div className="sm:hidden">{renderDays(days.slice(win, win + MOBILE_DAYS), "m")}</div>
        <div className="hidden sm:block">{renderDays(days, "d")}</div>

        <motion.div
          key={iso(selected)}
          initial={reduceMotion ? false : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, ease: EASE_OUT }}
          className="mt-3 border-t border-border pt-2.5 text-center font-serif text-sm sm:text-base italic text-foreground"
        >
          <span className="block sm:inline">{label}</span>
          <span className="block font-sans text-[10px] not-italic font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:inline">
            <span className="hidden sm:inline"> · </span>
            {marks.has(iso(selected)) ? "1 event" : "Free"}
          </span>
        </motion.div>
      </div>
    );
  }
);
WeekStrip.displayName = "WeekStrip";

export default WeekStrip;
