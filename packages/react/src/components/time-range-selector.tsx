"use client";
import * as React from "react";
import { cn } from "../lib/utils";
import { clamp } from "../lib/gallery-utils";
import { fmtMinutes } from "../lib/cal-utils";

export interface TimeRange {
  start: number;
  end: number;
}
export interface TimeRangeSelectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  startHour?: number;
  endHour?: number;
  hourHeight?: number;
  /** Snap size in minutes. */
  step?: number;
  value?: TimeRange | null;
  defaultValue?: TimeRange | null;
  /** Called while dragging and on keyboard changes. */
  onValueChange?: (range: TimeRange | null) => void;
  /** Called when the drag ends or Enter is pressed. */
  onCreate?: (range: TimeRange) => void;
  use24h?: boolean;
  label?: string;
}

/** Drag on an hour grid to draw a time range, like creating an event. Arrow keys move the range, Shift with arrows resizes it, Enter confirms and Escape clears. */
const TimeRangeSelector = React.forwardRef<HTMLDivElement, TimeRangeSelectorProps>(
  ({ startHour = 8, endHour = 18, hourHeight = 40, step = 15, value, defaultValue = null, onValueChange, onCreate, use24h = false, label = "Pick a time range", className, children, ...props }, ref) => {
    const [inner, setInner] = React.useState<TimeRange | null>(defaultValue);
    const cur = value !== undefined ? value : inner;
    const surface = React.useRef<HTMLDivElement | null>(null);
    const anchor = React.useRef<number | null>(null);
    const last = React.useRef<TimeRange | null>(null);
    const lo = startHour * 60; const hi = endHour * 60;
    const total = (endHour - startHour) * hourHeight;
    const set = (r: TimeRange | null) => { last.current = r; setInner(r); onValueChange?.(r); };
    const at = (clientY: number) => {
      const rect = surface.current!.getBoundingClientRect();
      const min = lo + ((clientY - rect.top) / hourHeight) * 60;
      return clamp(Math.round(min / step) * step, lo, hi);
    };
    const down = (e: React.PointerEvent) => {
      if (e.button !== undefined && e.button > 0) return;
      const m = at(e.clientY);
      anchor.current = m;
      surface.current?.setPointerCapture?.(e.pointerId);
      set({ start: m, end: Math.min(hi, m + step) });
    };
    const move = (e: React.PointerEvent) => {
      if (anchor.current === null) return;
      const m = at(e.clientY);
      const a = anchor.current;
      set(m === a ? { start: a, end: Math.min(hi, a + step) } : { start: Math.min(a, m), end: Math.max(a, m) });
    };
    const up = () => {
      if (anchor.current === null) return;
      anchor.current = null;
      if (last.current) onCreate?.(last.current);
    };
    const key = (e: React.KeyboardEvent) => {
      const dir = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
      if (dir) {
        e.preventDefault();
        const r = cur ?? { start: lo, end: lo + 60 };
        if (!cur) return set(r);
        if (e.shiftKey) set({ start: r.start, end: clamp(r.end + dir * step, r.start + step, hi) });
        else { const len = r.end - r.start; const s = clamp(r.start + dir * step, lo, hi - len); set({ start: s, end: s + len }); }
      } else if (e.key === "Enter" && cur) { e.preventDefault(); onCreate?.(cur); }
      else if (e.key === "Escape" && cur) { e.preventDefault(); set(null); }
    };
    const y = (m: number) => ((m - lo) / 60) * hourHeight;
    return (
      <div ref={ref} className={cn("flex text-xs text-muted-foreground", className)} {...props}>
        <div className="relative w-16 shrink-0 whitespace-nowrap" style={{ height: total }} aria-hidden>
          {Array.from({ length: endHour - startHour }, (_, i) => i > 0 && <span key={i} className="absolute right-2 -translate-y-1/2" style={{ top: i * hourHeight }}>{fmtMinutes((startHour + i) * 60, use24h)}</span>)}
        </div>
        <div ref={surface} role="application" aria-label={label} aria-description={cur ? `${fmtMinutes(cur.start, use24h)} to ${fmtMinutes(cur.end, use24h)}` : undefined} tabIndex={0} onPointerDown={down} onPointerMove={move} onPointerUp={up} onKeyDown={key}
          className="relative flex-1 touch-none select-none rounded-md border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" style={{ height: total, backgroundImage: "linear-gradient(to bottom, hsl(var(--goat-border)) 1px, transparent 1px)", backgroundSize: `100% ${hourHeight}px` }}>
          {children}
          {cur ? (
            <div data-selection className="pointer-events-none absolute inset-x-1 rounded border border-primary bg-primary/20 px-1.5 py-0.5 text-[11px] font-medium text-foreground" style={{ top: y(cur.start), height: Math.max(14, y(cur.end) - y(cur.start)) }}>
              {fmtMinutes(cur.start, use24h)} - {fmtMinutes(cur.end, use24h)}
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);
TimeRangeSelector.displayName = "TimeRangeSelector";
export { TimeRangeSelector };
