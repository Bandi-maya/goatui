"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { hms } from "../lib/event-utils";

export interface DoorsOpenCountdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** When doors open, as a Date or epoch milliseconds. */
  doorsAt: Date | number;
  /** Current time. When omitted the component ticks itself once a second. */
  now?: Date | number;
}

const ms = (d: Date | number) => (typeof d === "number" ? d : d.getTime());
const pad = (n: number) => String(n).padStart(2, "0");

/** Countdown to doors opening. Written as "Doors open in 2 h 05 m"; the live region updates once a minute, not every second. */
const DoorsOpenCountdown = React.forwardRef<HTMLDivElement, DoorsOpenCountdownProps>(({ doorsAt, now, className, ...props }, ref) => {
  const [tick, setTick] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (now !== undefined) return;
    const id = setInterval(() => setTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [now]);
  const left = Math.floor((ms(doorsAt) - (now !== undefined ? ms(now) : tick)) / 1000);
  const { h, m, s } = hms(left);
  const open = left <= 0;
  const words = open ? "Doors are open" : h > 0 ? `Doors open in ${h} h ${pad(m)} m` : `Doors open in ${m} m ${pad(s)} s`;
  return (
    <div ref={ref} className={cn("w-full max-w-[320px] rounded-2xl border border-border bg-card p-4 text-card-foreground", className)} {...props}>
      <p className="text-sm text-muted-foreground">Doors</p>
      <p className="text-2xl font-semibold tabular-nums">{open ? "Open now" : `${pad(h)}:${pad(m)}:${pad(s)}`}</p>
      <p role="status" aria-live="polite" className="sr-only">{open ? words : h > 0 ? `Doors open in ${h} hours ${m} minutes` : `Doors open in ${m} minutes`}</p>
      <p aria-hidden="true" className="text-sm">{words}</p>
    </div>
  );
});
DoorsOpenCountdown.displayName = "DoorsOpenCountdown";

export { DoorsOpenCountdown };
