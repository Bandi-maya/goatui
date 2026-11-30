"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { cardShell, pillButton } from "../lib/auto-utils";

export interface ParkingTimerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onChange"> {
  /** Time left when the timer mounts, in seconds. */
  initialSeconds: number;
  /** Minutes added by the extend button. */
  extendMinutes?: number;
  onExpire?: () => void;
  onExtend?: (minutes: number) => void;
  label?: string;
}

const clock = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const p = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${p(m)}:${p(sec)}` : `${p(m)}:${p(sec)}`;
};

/** A parking countdown. The label is not read out every second. Warns in the last five minutes. */
const ParkingTimer = React.forwardRef<HTMLDivElement, ParkingTimerProps>(({ initialSeconds, extendMinutes = 15, onExpire, onExtend, label = "Parking", className, ...props }, ref) => {
  const [left, setLeft] = React.useState(initialSeconds);
  const expired = React.useRef(false);
  const cb = React.useRef(onExpire);
  cb.current = onExpire;
  React.useEffect(() => {
    if (left <= 0) {
      if (!expired.current) { expired.current = true; cb.current?.(); }
      return;
    }
    expired.current = false;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  const warn = left > 0 && left <= 300;
  return (
    <div ref={ref} className={cn(cardShell, "max-w-[260px] text-center", className)} {...props}>
      <span className="text-xs text-muted-foreground">{label}</span>
      <div role="timer" aria-live="off" aria-label={`${label}, ${left <= 0 ? "expired" : `${clock(left)} left`}`} className={cn("text-4xl font-bold tabular-nums", left <= 0 ? "text-destructive" : warn ? "text-warning" : "")}>{left <= 0 ? "Expired" : clock(left)}</div>
      <p role="status" className="min-h-4 text-xs text-warning">{warn ? "Under 5 minutes left" : ""}</p>
      <button type="button" onClick={() => { setLeft((s) => s + extendMinutes * 60); onExtend?.(extendMinutes); }} className={cn(pillButton, "mt-2 w-full bg-secondary text-secondary-foreground")}>Add {extendMinutes} min</button>
    </div>
  );
});
ParkingTimer.displayName = "ParkingTimer";

export { ParkingTimer };
