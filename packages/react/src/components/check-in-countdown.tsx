"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface CheckInCountdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  flightLine?: string;
  /** Preformatted departure, e.g. "Mon 14 Dec, 06:20". */
  departureLine?: string;
  /** When online check-in opens. */
  opensAt: Date;
  checkInHref?: string;
  onCheckIn?: () => void;
}

function left(target: Date) {
  const ms = target.getTime() - Date.now();
  if (ms <= 0) return null;
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  return h >= 24 ? `${Math.floor(h / 24)} d ${h % 24} h` : h > 0 ? `${h} h ${m} m` : `${m} m`;
}

/** Check-in countdown: ticks until online check-in opens, then swaps to a check-in action. Distinct from EventCountdown (event start hype). */
export const CheckInCountdown = React.forwardRef<HTMLDivElement, CheckInCountdownProps>(function CheckInCountdown(
  { className, flightLine, departureLine, opensAt, checkInHref, onCheckIn, ...props }, ref
) {
  const [remaining, setRemaining] = React.useState(() => left(opensAt));
  React.useEffect(() => {
    setRemaining(left(opensAt));
    const t = setInterval(() => setRemaining(left(opensAt)), 30000);
    return () => clearInterval(t);
  }, [opensAt]);
  const open = remaining === null;

  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-xl border border-border bg-card p-5 text-card-foreground", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">{flightLine}</p>
      {departureLine && <p className="text-xs tabular-nums text-muted-foreground">Departs {departureLine}</p>}
      {open ? (
        <div className="mt-3">
          <p className="text-sm font-medium text-success">Online check-in is open</p>
          {checkInHref ? (
            <a href={checkInHref} onClick={onCheckIn} className={cn("mt-3 inline-flex min-h-10 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
              Check in now
            </a>
          ) : onCheckIn && (
            <button type="button" onClick={onCheckIn} className={cn("mt-3 min-h-10 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90", FOCUS_RING)}>
              Check in now
            </button>
          )}
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">
          Check-in opens in <span className="font-bold tabular-nums text-foreground">{remaining}</span>
        </p>
      )}
    </div>
  );
});
