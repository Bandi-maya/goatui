"use client";

import * as React from "react";
import { clsx } from "clsx";
import { motion, useReducedMotion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export interface PlannerEvent {
  id: string;
  title: string;
  start: number; // hours, e.g. 9.5 = 9:30
  end: number;
  place?: string;
}

export interface DayPlannerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  events?: PlannerEvent[];
  startHour?: number;
  endHour?: number;
  title?: string;
  onChange?: (date: Date) => void;
}

// Kowalski motion rules: fast ease-out, no bounce.
const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
const HOUR_H = 44; // px per hour

const DEFAULT_EVENTS: PlannerEvent[] = [
  { id: "a", title: "Standup", start: 9, end: 9.5, place: "Room 2" },
  { id: "b", title: "Design review", start: 10.5, end: 12, place: "Studio" },
  { id: "c", title: "Lunch", start: 12.5, end: 13.5 },
  { id: "d", title: "Client call", start: 14, end: 15, place: "Video" },
  { id: "e", title: "Focus time", start: 15.5, end: 17 },
];

const fmt = (h: number) => {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  const ap = hh >= 12 ? "PM" : "AM";
  const h12 = hh % 12 === 0 ? 12 : hh % 12;
  return mm ? `${h12}:${String(mm).padStart(2, "0")} ${ap}` : `${h12} ${ap}`;
};

const DayPlanner = React.forwardRef<HTMLDivElement, DayPlannerProps>(
  ({ className, events = DEFAULT_EVENTS, startHour = 8, endHour = 18, title = "Day plan", onChange, ...props }, ref) => {
    const reduceMotion = useReducedMotion();
    const [day, setDay] = React.useState(() => {
      const t = new Date();
      t.setHours(0, 0, 0, 0);
      return t;
    });
    const [active, setActive] = React.useState<string | null>(null);
    const [now, setNow] = React.useState<number | null>(null);
    React.useEffect(() => {
      const tick = () => {
        const n = new Date();
        setNow(n.getHours() + n.getMinutes() / 60);
      };
      tick();
      const t = setInterval(tick, 60000);
      return () => clearInterval(t);
    }, []);

    const isToday = day.toDateString() === new Date().toDateString();
    const hours = Array.from({ length: endHour - startHour + 1 }, (_, i) => startHour + i);
    const shift = (n: number) => {
      const d = new Date(day);
      d.setDate(d.getDate() + n);
      setDay(d);
      setActive(null);
      onChange?.(d);
    };
    const list = events;
    const sel = list.find((e) => e.id === active);
    const label = day.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    const iconBtn =
      "flex h-7 w-7 items-center justify-center text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring";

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
        <div className="flex items-end justify-between gap-2 border-b-2 border-foreground pb-2">
          <div className="min-w-0">
            <h3 className="font-serif text-xl sm:text-2xl leading-none tracking-tight text-foreground">{title}</h3>
            <p className="mt-1 font-serif text-xs sm:text-sm italic text-muted-foreground">{label}</p>
          </div>
          <div className="flex shrink-0 overflow-hidden rounded-md border border-border">
            <button type="button" aria-label="Previous day" onClick={() => shift(-1)} className={iconBtn}>
              <HugeiconsIcon icon={ArrowLeft01Icon} size={14} />
            </button>
            <button type="button" aria-label="Next day" onClick={() => shift(1)} className={clsx(iconBtn, "border-l border-border")}>
              <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
            </button>
          </div>
        </div>

        <div className="relative mt-5" style={{ height: (endHour - startHour) * HOUR_H + 8 }}>
          {hours.map((h) => (
            <div
              key={h}
              className="absolute inset-x-0 flex items-start gap-2"
              style={{ top: (h - startHour) * HOUR_H }}
              aria-hidden
            >
              <span className="w-9 shrink-0 -translate-y-1.5 font-serif text-[10px] sm:text-xs italic text-muted-foreground">
                {fmt(h)}
              </span>
              <span className="flex-1 border-t border-dashed border-border" />
            </div>
          ))}

          <div className="absolute inset-y-0 right-0 left-11">
            {list.map((e) => {
              const isSel = active === e.id;
              const h = (e.end - e.start) * HOUR_H - 3;
              return (
                <motion.button
                  key={e.id}
                  type="button"
                  onClick={() => setActive(isSel ? null : e.id)}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.15, ease: EASE_OUT }}
                  style={{ top: (e.start - startHour) * HOUR_H + 1, height: h }}
                  className={clsx(
                    "absolute inset-x-0 overflow-hidden rounded-sm border border-foreground bg-card px-2 py-0.5 text-left outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring",
                    isSel
                      ? "bg-foreground text-background"
                      : "text-foreground hover:bg-muted"
                  )}
                >
                  <span className="relative block truncate text-[11px] sm:text-xs font-semibold leading-tight">{e.title}</span>
                  {h > 30 && (
                    <span
                      className={clsx(
                        "relative block truncate text-[9px] sm:text-[10px] leading-tight",
                        isSel ? "text-background/70" : "text-muted-foreground"
                      )}
                    >
                      {fmt(e.start)}
                    </span>
                  )}
                </motion.button>
              );
            })}
            {isToday && now !== null && now >= startHour && now <= endHour && (
              <div
                className="pointer-events-none absolute inset-x-0 flex items-center"
                style={{ top: (now - startHour) * HOUR_H }}
                aria-hidden
              >
                <span className="-ml-1 h-2 w-2 rounded-full bg-foreground" />
                <span className="h-px flex-1 bg-foreground" />
              </div>
            )}
            {list.length === 0 && (
              <p className="absolute inset-x-0 top-1/3 text-center text-[11px] text-muted-foreground">Nothing planned</p>
            )}
          </div>
        </div>

        <div className="mt-3 border-t-2 border-foreground pt-2.5 text-center font-serif text-xs sm:text-sm italic text-muted-foreground">
          {sel ? (
            <>
              <span className="block font-sans text-[11px] not-italic font-semibold text-foreground sm:text-xs">{sel.title}</span>
              <span className="block">
                {fmt(sel.start)} to {fmt(sel.end)}
              </span>
              {sel.place && <span className="block">{sel.place}</span>}
            </>
          ) : (
            "Tap an event for details"
          )}
        </div>
      </div>
    );
  }
);
DayPlanner.displayName = "DayPlanner";

export { DayPlanner };
export default DayPlanner;
