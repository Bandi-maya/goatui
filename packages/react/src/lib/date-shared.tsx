import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "../components/check-box";

export const MONTHS_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const MONTHS_FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
export const WEEKDAYS_MIN = ["S","M","T","W","T","F","S"];
export const WEEKDAYS_SHORT = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
export const EASE_OUT: [number, number, number, number] = [0.32, 0.72, 0, 1];
export const TAP = { scale: 0.96 };

export function iso(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function startOfDay(d: Date) {
  const n = new Date(d); n.setHours(0, 0, 0, 0); return n;
}
export function formatDate(d: Date) {
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export function ArrowLeftIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn("size-3.5", className)} aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>;
}
export function ArrowRightIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn("size-3.5", className)} aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>;
}
export function CalendarIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn("size-4", className)} aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 10h18" /></svg>;
}
export function ClockIcon({ className }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={cn("size-4", className)} aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>;
}

export interface MonthGridProps {
  /** First day of the displayed month. */
  month: Date;
  onMonthChange: (month: Date) => void;
  isSelected?: (d: Date) => boolean;
  isInRange?: (d: Date) => boolean;
  isDisabled?: (d: Date) => boolean;
  onPick: (d: Date) => void;
  className?: string;
  ariaLabel?: string;
}

/** Self-contained token-styled month grid shared by the date pickers. */
export function MonthGrid({ month, onMonthChange, isSelected, isInRange, isDisabled, onPick, className, ariaLabel }: MonthGridProps) {
  const y = month.getFullYear();
  const m = month.getMonth();
  const cells = React.useMemo(() => {
    const first = new Date(y, m, 1);
    const out: (Date | null)[] = Array(first.getDay()).fill(null);
    const days = new Date(y, m + 1, 0).getDate();
    for (let d = 1; d <= days; d++) out.push(new Date(y, m, d));
    while (out.length % 7) out.push(null);
    return out;
  }, [y, m]);
  const todayIso = iso(new Date());

  return (
    <div className={cn("w-64 p-2", className)} role="group" aria-label={ariaLabel ?? `${MONTHS_FULL[m]} ${y}`}>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" aria-label="Previous month" onClick={() => onMonthChange(new Date(y, m - 1, 1))} className={cn("flex size-7 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
          <ArrowLeftIcon />
        </button>
        <span className="font-serif text-sm font-semibold tabular-nums text-foreground">{MONTHS_FULL[m]} {y}</span>
        <button type="button" aria-label="Next month" onClick={() => onMonthChange(new Date(y, m + 1, 1))} className={cn("flex size-7 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted", FOCUS_RING)}>
          <ArrowRightIcon />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0.5">
        {WEEKDAYS_MIN.map((w, i) => (
          <span key={i} className="flex h-7 items-center justify-center text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{w}</span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={`x-${i}`} />;
          const sel = isSelected?.(d) ?? false;
          const inRange = isInRange?.(d) ?? false;
          const dis = isDisabled?.(d) ?? false;
          return (
            <button
              key={iso(d)}
              type="button"
              disabled={dis}
              aria-pressed={sel}
              onClick={() => onPick(d)}
              className={cn(
                "flex h-7 w-full items-center justify-center rounded-md text-xs tabular-nums transition-colors",
                FOCUS_RING,
                sel
                  ? "bg-primary text-primary-foreground"
                  : inRange
                    ? "bg-primary/10 text-foreground"
                    : iso(d) === todayIso
                      ? "border border-primary text-foreground hover:bg-muted"
                      : "text-foreground hover:bg-muted",
                dis && "cursor-not-allowed opacity-40 hover:bg-transparent"
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
