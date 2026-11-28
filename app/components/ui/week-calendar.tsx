"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface WeekEvent {
  id: string | number;
  title: string;
  day: number; // 0..6
  startHour: number; // e.g. 9.5 for 09:30
  lengthH?: number;
  color?: "blue" | "emerald" | "amber" | "rose";
}

export interface WeekCalendarProps extends React.HTMLAttributes<HTMLDivElement> {
  events?: WeekEvent[];
  startHour?: number;
  endHour?: number;
  title?: string;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const TAP = { scale: 0.96 };

const BLOCK = "border-foreground/70 bg-card text-foreground hover:bg-muted";
const BLOCK_ON = "border-foreground bg-foreground text-background";

const DAY_LETTERS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MOBILE_DAYS = 3; // day window below sm; the full week shows from sm up

function startOfWeek(date: Date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const dow = (d.getDay() + 6) % 7; // Monday = 0
  d.setDate(d.getDate() - dow);
  return d;
}
function defaultEvents(): WeekEvent[] {
  return [
    { id: 1, title: "Sync", day: 0, startHour: 10, lengthH: 1, color: "blue" },
    { id: 2, title: "Build", day: 1, startHour: 13, lengthH: 2, color: "emerald" },
    { id: 3, title: "Call", day: 2, startHour: 9.5, lengthH: 0.5, color: "amber" },
    { id: 4, title: "QA", day: 3, startHour: 15, lengthH: 1.5, color: "rose" },
    { id: 5, title: "Ship", day: 4, startHour: 16, lengthH: 1, color: "emerald" },
  ];
}

const WeekCalendar = React.forwardRef<HTMLDivElement, WeekCalendarProps>(
  (
    {
      className,
      events = defaultEvents(),
      startHour = 8,
      endHour = 19,
      title = "Week",
      ...props
    },
    ref
  ) => {
    const reduceMotion = useReducedMotion();
    const [weekOffset, setWeekOffset] = React.useState(0);
    const [dayWindow, setDayWindow] = React.useState(() => Math.min((new Date().getDay() + 6) % 7, 7 - MOBILE_DAYS)); // first visible day index below sm
    const [selected, setSelected] = React.useState<WeekEvent["id"] | null>(null);

    const weekStart = React.useMemo(() => {
      const d = startOfWeek(new Date());
      d.setDate(d.getDate() + weekOffset * 7);
      return d;
    }, [weekOffset]);
    const todayDow = (new Date().getDay() + 6) % 7;
    const isCurrentWeek = weekOffset === 0;

    const hours: number[] = [];
    for (let h = startHour; h < endHour; h++) hours.push(h);
    const span = endHour - startHour;

    const fmtDay = (d: Date, withMonth: boolean) =>
      d.toLocaleDateString(undefined, withMonth ? { month: "short", day: "numeric" } : { day: "numeric" });

    const rangeLabel = (() => {
      const end = new Date(weekStart);
      end.setDate(end.getDate() + 6);
      const sameMonth = weekStart.getMonth() === end.getMonth();
      return `${fmtDay(weekStart, true)} - ${fmtDay(end, !sameMonth)}`;
    })();
    const windowLabel = (() => {
      const start = new Date(weekStart);
      start.setDate(start.getDate() + dayWindow);
      const end = new Date(start);
      end.setDate(end.getDate() + MOBILE_DAYS - 1);
      const sameMonth = start.getMonth() === end.getMonth();
      return `${fmtDay(start, true)} - ${fmtDay(end, !sameMonth)}`;
    })();

    // Paging adapts: chevrons move the 3-day window below sm, the whole week from sm up.
    const go = (dir: 1 | -1) => {
      const isDesktop = typeof window !== "undefined" && window.matchMedia("(min-width: 640px)").matches;
      if (isDesktop) {
        setWeekOffset((o) => o + dir);
        return;
      }
      setDayWindow((w) => {
        const next = w + dir * MOBILE_DAYS;
        if (next < 0) {
          setWeekOffset((o) => o - 1);
          return Math.min(7 - MOBILE_DAYS, 7 + next); // land on the trailing window of the previous week
        }
        if (next > 6) {
          setWeekOffset((o) => o + 1);
          return next - 7;
        }
        return next;
      });
    };
    const goToday = () => {
      setWeekOffset(0);
      setDayWindow(Math.min(todayDow, 7 - MOBILE_DAYS));
    };

    const navBtn =
      "flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring";
    const selEv = events.find((e) => e.id === selected);
    const fmtT = (h: number) => `${Math.floor(h)}:${h % 1 ? "30" : "00"}`;

    const renderGrid = (days: number[], key: string) => (
      <div key={key}>
        {/* Day header */}
        <div className="mb-1 flex">
          <div className="w-7 sm:w-9 shrink-0" />
          {days.map((dayIdx, pos) => {
            const date = new Date(weekStart);
            date.setDate(date.getDate() + dayIdx);
            const isToday = isCurrentWeek && dayIdx === todayDow;
            return (
              <div key={dayIdx} className="min-w-0 flex-1 text-center">
                <span className="block text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {DAY_LETTERS[dayIdx]}
                </span>
                <span
                  className={clsx(
                    "mx-auto mt-0.5 inline-block border-b-2 px-0.5 font-serif text-base sm:text-xl font-semibold leading-tight tabular-nums",
                    isToday ? "border-primary text-primary" : "border-transparent text-foreground"
                  )}
                >
                  {date.getDate()}
                </span>
              </div>
            );
          })}
        </div>
        {/* Grid */}
        <div className="relative flex">
          <div className="w-7 sm:w-9 shrink-0">
            {hours.map((h) => (
              <div
                key={h}
                className="h-8 sm:h-10 -mt-1.5 pr-1.5 text-right font-serif text-[9px] sm:text-[11px] italic text-muted-foreground tabular-nums"
              >
                {h > 12 ? h - 12 : h}
              </div>
            ))}
          </div>
          <div className="relative flex-1">
            {hours.map((h) => (
              <div key={h} className="h-8 sm:h-10 border-t border-border" />
            ))}
            <div className="absolute inset-0 flex">
              {days.map((dayIdx) => (
                <div
                  key={dayIdx}
                  className={clsx(
                    "flex-1 border-l border-dashed border-border first:border-0"
                  )}
                />
              ))}
            </div>
            {/* Events */}
            {events.map((ev) => {
              const pos = days.indexOf(ev.day);
              if (pos === -1) return null;
              const top = ((ev.startHour - startHour) / span) * 100;
              const height = ((ev.lengthH ?? 1) / span) * 100;
              if (ev.startHour < startHour || ev.startHour >= endHour) return null;
              const isSel = selected === ev.id;
              return (
                <motion.button
                  key={`${key}-${ev.id}`}
                  type="button"
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.18, ease: EASE_OUT, delay: reduceMotion ? 0 : 0.05 * Number(ev.id) }}
                  whileTap={reduceMotion ? undefined : TAP}
                  onClick={() => setSelected(isSel ? null : ev.id)}
                  aria-pressed={isSel}
                  style={{
                    top: `${top}%`,
                    height: `calc(${height}% - 2px)`,
                    left: `calc(${(pos / days.length) * 100}% + 2px)`,
                    width: `calc(${100 / days.length}% - 4px)`,
                  }}
                  className={clsx(
                    "absolute overflow-hidden rounded-[3px] border border-l-[3px] px-1 py-0.5 text-left outline-none transition-colors duration-150",
                    "focus-visible:ring-2 focus-visible:ring-ring",
                    isSel ? BLOCK_ON : BLOCK
                  )}
                >
                  <span className="block truncate font-serif text-[10px] sm:text-xs font-semibold leading-tight">
                    {ev.title}
                  </span>
                  {(ev.lengthH ?? 1) >= 1 && (
                    <span className="hidden sm:block text-[10px] tabular-nums opacity-70">
                      {Math.floor(ev.startHour)}:{ev.startHour % 1 ? "30" : "00"}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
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
        <div className="mb-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">{title}</p>
            <p className="mt-0.5 font-serif text-base sm:text-2xl italic leading-none tracking-tight text-foreground tabular-nums whitespace-nowrap">
              <span className="sm:hidden">{windowLabel}</span>
              <span className="hidden sm:inline">{rangeLabel}</span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
          <div className="flex items-center divide-x divide-border overflow-hidden rounded-md border border-border">
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className={navBtn}>
              <HugeiconsIcon icon={ArrowLeft01Icon} size={13} strokeWidth={2} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next" className={navBtn}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={13} strokeWidth={2} />
            </button>
          </div>
          </div>
        </div>

        {/* 3-day window below sm, full week from sm up */}
        <div className="sm:hidden">
          {renderGrid(
            Array.from({ length: MOBILE_DAYS }, (_, i) => dayWindow + i),
            "mobile"
          )}
        </div>
        <div className="hidden sm:block">
          {renderGrid([0, 1, 2, 3, 4, 5, 6], "desktop")}
        </div>
        <div className="mt-3 flex items-baseline justify-between gap-2 border-t-2 border-foreground pt-2">
        <p className="min-w-0 font-serif text-xs sm:text-sm italic text-muted-foreground">
          {selEv ? (
            <>
              <span className="not-italic font-semibold text-foreground">{selEv.title}</span>
              {`, ${DAY_LETTERS[selEv.day]} ${fmtT(selEv.startHour)} to ${fmtT(selEv.startHour + (selEv.lengthH ?? 1))}`}
            </>
          ) : (
            "Tap a block for time."
          )}
        </p>
        {(weekOffset !== 0 || dayWindow !== Math.min(todayDow, 7 - MOBILE_DAYS)) && (
          <button type="button" onClick={goToday} className="shrink-0 font-serif text-xs italic text-primary underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-ring">
            Today
          </button>
        )}
        </div>
      </div>
    );
  }
);
WeekCalendar.displayName = "WeekCalendar";

export default WeekCalendar;
