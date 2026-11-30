"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TimerPreset {
  name: string;
  seconds: number;
}

export interface RunningTimer {
  id: number;
  name: string;
  total: number;
  left: number;
  run: boolean;
}

const RING_R = 15.5;
const RING_C = 2 * Math.PI * RING_R;

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;
}

export interface MultiTimerCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "title"> {
  title?: string;
  presets: readonly TimerPreset[];
  defaultTimers?: readonly RunningTimer[];
  onTimersChange?: (timers: RunningTimer[]) => void;
  /** Maximum concurrent timers. Default 4. */
  maxTimers?: number;
  emptyText?: string;
}

/** Several independent countdowns started from preset chips, each pausing, resuming and clearing on its own ring. */
const MultiTimerCard = React.forwardRef<HTMLDivElement, MultiTimerCardProps>(
  ({ title = "Timers", presets, defaultTimers = [], onTimersChange, maxTimers = 4, emptyText = "No timers yet. Start one from the chips above.", className, ...props }, ref) => {
    const [timers, setTimers] = React.useState<RunningTimer[]>([...defaultTimers]);
    const nextId = React.useRef(defaultTimers.length + 1);
    const update = React.useCallback(
      (next: RunningTimer[]) => {
        setTimers(next);
        onTimersChange?.(next);
      },
      [onTimersChange]
    );
    React.useEffect(() => {
      const tick = window.setInterval(() => {
        setTimers((ts) => ts.map((x) => (x.run && x.left > 0 ? { ...x, left: x.left - 1 } : x)));
      }, 1000);
      return () => window.clearInterval(tick);
    }, []);
    const add = (name: string, secs: number) =>
      update([...timers, { id: nextId.current++, name, total: secs, left: secs, run: true }].slice(-maxTimers));
    const toggle = (id: number) => update(timers.map((x) => (x.id === id && x.left > 0 ? { ...x, run: !x.run } : x)));
    const remove = (id: number) => update(timers.filter((x) => x.id !== id));
    const running = timers.filter((t) => t.run && t.left > 0).length;
    return (
      <div ref={ref} className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-4 shadow-sm", className)} {...props}>
        <div className="flex items-center gap-2">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-primary"><path d="M5 22h14" /><path d="M5 2h14" /><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" /><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" /></svg>
          <span className="text-sm font-bold text-foreground">{title}</span>
          <span aria-live="polite" className="ml-auto text-[11px] text-muted-foreground">
            {running ? `${running} running` : timers.length ? "all paused" : "idle"}
          </span>
        </div>
        <div role="group" aria-label="Start a preset timer" className="mt-2 flex flex-wrap gap-1.5">
          {presets.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => add(p.name, p.seconds)}
              className="flex h-11 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {p.name} <em className="not-italic tabular-nums text-muted-foreground">{fmt(p.seconds)}</em>
            </button>
          ))}
        </div>
        {timers.length === 0 ? (
          <p className="py-5 text-center text-xs text-muted-foreground">{emptyText}</p>
        ) : (
          <ul className="mt-2 divide-y divide-border">
            {timers.map((t) => {
              const done = t.left <= 0;
              const frac = t.total ? Math.max(0, t.left) / t.total : 0;
              return (
                <li key={t.id} className={cn("flex items-center gap-2.5 py-2", done && "opacity-80")}>
                  <button
                    type="button"
                    onClick={() => (done ? remove(t.id) : toggle(t.id))}
                    aria-label={done ? `Clear ${t.name}` : t.run ? `Pause ${t.name}` : `Resume ${t.name}`}
                    className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <svg viewBox="0 0 36 36" aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90">
                      <circle cx="18" cy="18" r={RING_R} fill="none" strokeWidth="2.5" className="stroke-muted" />
                      <circle
                        cx="18"
                        cy="18"
                        r={RING_R}
                        fill="none"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray={RING_C}
                        strokeDashoffset={RING_C * (1 - frac)}
                        className={cn("transition-[stroke-dashoffset] duration-1000", done ? "stroke-primary" : "stroke-primary")}
                      />
                    </svg>
                    {done ? (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="relative text-primary"><path d="M20 6 9 17l-5-5" /></svg>
                    ) : t.run ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="relative text-foreground"><rect x="6" y="4" width="4" height="16" rx="1" /><rect x="14" y="4" width="4" height="16" rx="1" /></svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="relative text-foreground"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z" /></svg>
                    )}
                  </button>
                  <span className="min-w-0 flex-1">
                    <b className="block truncate text-xs font-semibold text-foreground">{t.name}</b>
                    <i className="text-[10px] not-italic text-muted-foreground">{done ? "Done" : t.run ? "Running" : "Paused"}</i>
                  </span>
                  <span className="shrink-0 text-sm font-bold tabular-nums text-foreground">{fmt(t.left)}</span>
                  {!done && (
                    <button
                      type="button"
                      onClick={() => remove(t.id)}
                      aria-label={`Remove ${t.name}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h18" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }
);
MultiTimerCard.displayName = "MultiTimerCard";

export { MultiTimerCard };
