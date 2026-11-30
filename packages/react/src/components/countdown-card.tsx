"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { usePrefersReducedMotion } from "../lib/card-motion";

export interface CountdownCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  title: string;
  /** Seconds remaining at mount. */
  seconds: number;
  subtitle?: string;
  onComplete?: () => void;
}

function Cell({ value, label, animate }: { value: string; label: string; animate: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div key={value} className={cn("grid h-16 w-full min-w-14 place-items-center rounded-lg border border-border bg-secondary text-3xl font-bold tabular-nums text-secondary-foreground", animate && "animate-in fade-in zoom-in-95 duration-200")}>
        {value}
      </div>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
    </div>
  );
}

/** A flip-clock countdown. Updates once per second. */
const CountdownCard = React.forwardRef<HTMLDivElement, CountdownCardProps>(({ title, seconds, subtitle, onComplete, className, ...props }, ref) => {
  const [secs, setSecs] = React.useState(Math.max(0, seconds));
  const reduced = usePrefersReducedMotion();
  const done = React.useRef(false);
  React.useEffect(() => setSecs(Math.max(0, seconds)), [seconds]);
  React.useEffect(() => {
    const id = window.setInterval(() => setSecs((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, []);
  React.useEffect(() => {
    if (secs === 0 && !done.current) {
      done.current = true;
      onComplete?.();
    }
    if (secs > 0) done.current = false;
  }, [secs, onComplete]);
  const d = Math.floor(secs / 86400);
  const h = Math.floor((secs % 86400) / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div ref={ref} className={cn("w-full max-w-[360px] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-md", className)} {...props}>
      <span className="text-sm font-medium text-muted-foreground">{title}</span>
      <div role="timer" aria-label={`${d} days, ${h} hours, ${m} minutes, ${s} seconds`} className="mt-3 grid grid-cols-4 gap-2">
        <Cell value={pad(d)} label="days" animate={!reduced} />
        <Cell value={pad(h)} label="hrs" animate={!reduced} />
        <Cell value={pad(m)} label="min" animate={!reduced} />
        <Cell value={pad(s)} label="sec" animate={!reduced} />
      </div>
      {subtitle ? <span className="mt-3 block text-xs text-muted-foreground">{subtitle}</span> : null}
    </div>
  );
});
CountdownCard.displayName = "CountdownCard";

export { CountdownCard };
