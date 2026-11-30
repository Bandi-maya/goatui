"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { card } from "../lib/status-kit";

export interface DoorsCountdownProps {
  /** Door time as a Date or epoch ms. */
  doors: Date | number;
  label?: string;
  /** Clock in ms; defaults to Date.now. For tests and server time. */
  now?: () => number;
  onDoorsOpen?: () => void;
  className?: string;
}

export function splitRemaining(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { days: Math.floor(s / 86400), hours: Math.floor((s % 86400) / 3600), minutes: Math.floor((s % 3600) / 60), seconds: s % 60 };
}

/** Countdown to doors. Updates each second but is read out only once a minute, so a screen reader is not flooded. */
function DoorsCountdown({ doors, label = "Doors open in", now = Date.now, onDoorsOpen, className }: DoorsCountdownProps) {
  const target = typeof doors === "number" ? doors : doors.getTime();
  const [t, setT] = React.useState(() => now());
  const fired = React.useRef(false);
  React.useEffect(() => { const id = setInterval(() => setT(now()), 1000); return () => clearInterval(id); }, [now]);
  const left = target - t;
  React.useEffect(() => { if (left <= 0 && !fired.current) { fired.current = true; onDoorsOpen?.(); } }, [left, onDoorsOpen]);
  const r = splitRemaining(left);
  const parts: [number, string][] = [[r.days, "days"], [r.hours, "hours"], [r.minutes, "minutes"], [r.seconds, "seconds"]];
  const spoken = left <= 0 ? "Doors are open" : `${label} ${r.days} days ${r.hours} hours ${r.minutes} minutes`;
  return (
    <section aria-label="Doors countdown" className={cn(card, "w-full max-w-sm text-center", className)}>
      <p className="text-sm text-muted-foreground">{left <= 0 ? "Doors are open" : label}</p>
      {left > 0 && <div aria-hidden className="mt-2 grid grid-cols-4 gap-2">{parts.map(([v, u]) => <div key={u}><p className="text-3xl font-semibold tabular-nums text-foreground">{String(v).padStart(2, "0")}</p><p className="text-xs text-muted-foreground">{u}</p></div>)}</div>}
      <p role="status" className="sr-only">{spoken}</p>
    </section>
  );
}

export { DoorsCountdown };
